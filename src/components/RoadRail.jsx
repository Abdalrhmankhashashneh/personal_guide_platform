import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import CarSvg from './CarSvg';
import { TYPE_COLOR, TYPE_ICON } from '../data/itineraryPresentation';

/**
 * Sticky vertical road rail.
 *
 * Props
 * - stops: flat array of stops in order. Each item: { id, type, day }.
 * - activeIndex: index of the currently active stop (driven by IntersectionObserver in parent).
 * - onDotClick: (stopId) => void  -- scroll the parent to the matching stop panel.
 */
export default function RoadRail({ stops, activeIndex, onDotClick }) {
  const trackRef = useRef(null);
  const dotRefs = useRef([]);
  const [trackHeight, setTrackHeight] = useState(0);
  const [dotYs, setDotYs] = useState([]); // y positions of each dot center within the track

  // Measure dot positions on mount and resize.
  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const trackTop = track.getBoundingClientRect().top;
      setTrackHeight(track.clientHeight);
      const ys = dotRefs.current.map((el) => {
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        return r.top + r.height / 2 - trackTop;
      });
      setDotYs(ys);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [stops.length]);

  // The car target y = the active dot's center.
  const targetY = dotYs[activeIndex] ?? 0;
  const carYSpring = useSpring(0, { stiffness: 80, damping: 18, mass: 0.6 });
  const initializedRef = useRef(false);

  // Drive the spring whenever the target changes.
  useEffect(() => {
    if (!initializedRef.current && targetY > 0) {
      // First positioning: snap instantly so the car appears parked.
      carYSpring.jump(targetY);
      initializedRef.current = true;
    } else {
      carYSpring.set(targetY);
    }
  }, [targetY, carYSpring]);

  // The road "traveled" overlay fills from 0 to the car's Y.
  const travelHeight = useTransform(carYSpring, (v) => `${Math.max(0, v)}px`);
  const dashSegments =
    dotYs.length === stops.length
      ? dotYs
          .slice(0, -1)
          .map((y, i) => {
            const startGap = i === activeIndex ? 20 : 14;
            const endGap = i + 1 === activeIndex ? 20 : 14;
            return {
              top: y + startGap,
              height: Math.max(4, dotYs[i + 1] - y - startGap - endGap),
            };
          })
      : [];

  return (
    <div
      ref={trackRef}
      className="relative h-full w-[88px] select-none"
      role="navigation"
      aria-label="Journey road"
    >
      {/* Road asphalt */}
      <div
        className="absolute inset-y-0 left-1/2 w-[48px] -translate-x-1/2 rounded-[28px]"
        style={{ background: 'var(--color-road)' }}
      />
      {/* Side white lines — colored from the theme so they adapt for dark mode. */}
      <div
        className="absolute inset-y-3 left-1/2 -translate-x-[26px] w-[3px] rounded-full"
        style={{ background: 'var(--color-road-edge)' }}
      />
      <div
        className="absolute inset-y-3 left-1/2 translate-x-[23px] w-[3px] rounded-full"
        style={{ background: 'var(--color-road-edge)' }}
      />
      {/* Dashed center line, segmented so markers sit in clean gaps. */}
      {dashSegments.map((segment, i) => (
        <div
          key={i}
          className="absolute left-1/2 w-[3px] -translate-x-1/2 road-stripes"
          style={{ top: segment.top, height: segment.height }}
        />
      ))}
      {/* Traveled overlay (subtle highlight) */}
      <motion.div
        className="absolute top-0 left-1/2 w-[48px] -translate-x-1/2 origin-top rounded-[28px] mix-blend-screen pointer-events-none"
        style={{
          height: travelHeight,
          background:
            'linear-gradient(to bottom, color-mix(in oklab, var(--color-primary) 45%, transparent), transparent)',
        }}
      />

      {/* Start flag */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
        <div className="grid h-7 w-7 place-items-center rounded-full bg-success text-text-inverse shadow-card ring-4 ring-surface/40">
          <i className="pi pi-flag-fill text-[10px]" />
        </div>
      </div>
      {/* End pin */}
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-10">
        <div className="grid h-7 w-7 place-items-center rounded-full bg-danger text-text-inverse shadow-card ring-4 ring-surface/40">
          <i className="pi pi-map-marker text-[10px]" />
        </div>
      </div>

      {/* Dots distributed evenly along the track */}
      <ul className="relative z-10 flex h-full flex-col justify-around py-6">
        {stops.map((stop, i) => {
          const isActive = i === activeIndex;
          const isPast = i < activeIndex;
          const color = TYPE_COLOR[stop.type];
          return (
            <li
              key={stop.id}
              className="relative flex items-center justify-center"
              ref={(el) => (dotRefs.current[i] = el)}
            >
              {/* Pulse halo for active dot */}
              {isActive && (
                <motion.span
                  aria-hidden="true"
                  className="absolute h-10 w-10 rounded-full"
                  style={{ background: color, opacity: 0.35 }}
                  animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                />
              )}
              <button
                type="button"
                onClick={() => onDotClick?.(stop.id)}
                title={`Day ${stop.day} · stop ${i + 1}`}
                className={[
                  'relative grid place-items-center rounded-full shadow-card transition-all duration-300',
                  isActive ? 'h-9 w-9 ring-4 ring-surface/40' : 'h-6 w-6',
                  isPast ? 'opacity-90' : !isActive ? 'opacity-60' : '',
                ].join(' ')}
                style={{ background: color, color: 'var(--color-text-inverse)' }}
              >
                <i
                  className={`${TYPE_ICON[stop.type]} ${
                    isActive ? 'text-sm' : 'text-[10px]'
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ul>

      {/* The car — absolutely positioned and animated to the active dot's y.
          Centered horizontally so it works in both LTR and RTL. */}
      {trackHeight > 0 && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 z-20"
          style={{
            top: carYSpring,
            x: '-50%',
            y: '-50%',
            filter: 'drop-shadow(0 6px 10px var(--color-overlay-soft))',
          }}
        >
          <CarSvg size={56} />
        </motion.div>
      )}
    </div>
  );
}
