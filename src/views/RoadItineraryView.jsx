import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { TYPE_ICON, TYPE_COLOR } from '../data/itineraryPresentation';
import DayNavigator from '../components/DayNavigator';
import RoadRail from '../components/RoadRail';
import CarSvg from '../components/CarSvg';
import RoadSign from '../components/RoadSign';

/**
 * RoadItineraryView — signature feature (revamp).
 *
 * Layout
 * ------
 *   Desktop (md+):
 *     [ sticky RoadRail (left) | scrolling StopPanel column (right) ]
 *   Mobile:
 *     [ sticky horizontal MiniRail on top | stacked StopPanels below ]
 *
 * Each stop is a large, image-rich panel. The active stop is detected with
 * IntersectionObserver and drives:
 *   - the SVG car snapping to that stop's dot,
 *   - the dot pulsing + enlarging,
 *   - the mini-rail (mobile) scrolling its active dot into view.
 */
export default function RoadItineraryView({ itinerary }) {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRefs = useRef([]); // map from index -> DOM element

  const days = itinerary.days ?? [];
  const stops = useMemo(() => itinerary.allStops ?? [], [itinerary]);

  // Smooth-scroll helper used by both rails.
  const scrollToStop = (stopId) => {
    const el = document.getElementById(`stop-${stopId}`);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 140;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  // Track which stop panel is currently in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry whose center is closest to the viewport middle.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .map((e) => ({
            idx: Number(e.target.dataset.idx),
            ratio: e.intersectionRatio,
          }));
        if (visible.length) {
          visible.sort((a, b) => b.ratio - a.ratio);
          setActiveIndex(visible[0].idx);
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    panelRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [stops.length]);

  return (
    <div className="road-sky">
      <DayNavigator days={days} idPrefix="road-day" />

      {/* Mobile: sticky horizontal mini-rail */}
      <MiniRail
        stops={stops}
        activeIndex={activeIndex}
        onDotClick={scrollToStop}
      />

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 md:px-8">
        {/* Intro header */}
        <header className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
            <i className="pi pi-compass" />
            {t('itinerary.modes.road')}
          </div>
          <h1 className="mt-4 text-3xl font-bold md:text-4xl">{itinerary.title}</h1>
          <p className="mt-2 text-muted">{itinerary.subtitle}</p>
          <div className="mt-4 inline-flex items-center gap-2 text-xs text-muted">
            <i className="pi pi-arrow-down animate-bounce" />
            {t('itinerary.labels.scrollToExplore')}
          </div>
        </header>

        {/* Two-column journey: sticky rail (md+) + scrolling panels */}
        <div className="grid gap-6 md:grid-cols-[100px_1fr] md:gap-10">
          {/* Sticky rail (desktop only) */}
          <aside className="hidden md:block">
            <div className="sticky top-32 h-[calc(100vh-10rem)]">
              <RoadRail
                stops={stops}
                activeIndex={activeIndex}
                onDotClick={scrollToStop}
              />
            </div>
          </aside>

          {/* Right column: day sections with big stop panels, framed by road signs */}
          <div className="min-w-0 space-y-12">
            {/* Journey-start big banner */}
            <RoadSign
              variant="journey"
              size="lg"
              eyebrow={t('itinerary.sign.journeyStart')}
              title={itinerary.title}
              subtitle={itinerary.subtitle}
              icon="pi pi-compass"
            />

            {days.length === 0 && (
              <div className="rounded-2xl border border-border bg-surface p-6 text-center text-muted shadow-card">
                This itinerary does not have day-by-day stops yet.
              </div>
            )}

            {days.map((day, di) => (
              <DaySection
                key={day.day}
                day={day}
                t={t}
                stops={stops}
                activeIndex={activeIndex}
                panelRefs={panelRefs}
                isLastDay={di === days.length - 1}
              />
            ))}

            {/* Journey-end big banner */}
            <RoadSign
              variant="journey"
              size="lg"
              eyebrow={t('itinerary.sign.journeyEnd')}
              title={t('app.name')}
              subtitle={t('app.tagline')}
              icon="pi pi-check-circle"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * DaySection — renders the day header and its stops as full StopPanels.
 * ────────────────────────────────────────────────────────────────────────── */
function DaySection({ day, t, stops, activeIndex, panelRefs, isLastDay }) {
  return (
    <section id={`road-day-${day.day}`} className="scroll-mt-40">
      {/* Green start-of-day road sign */}
      <div className="mb-8">
        <RoadSign
          variant="start"
          eyebrow={t('itinerary.sign.dayStart', { day: day.day })}
          title={day.title}
          subtitle={day.subtitle}
          icon="pi pi-flag-fill"
        />
      </div>

      <div className="space-y-8">
        {day.stops.map((stop) => {
          const idx = stops.findIndex((s) => s.id === stop.id);
          return (
            <StopPanel
              key={stop.id}
              stop={stop}
              t={t}
              idx={idx}
              isActive={idx === activeIndex}
              registerRef={(el) => (panelRefs.current[idx] = el)}
            />
          );
        })}
      </div>

      {/* Red end-of-day road sign. Hidden for the last day because the
          big 'Journey Complete' banner already serves that purpose. */}
      {!isLastDay && (
        <div className="mt-10">
          <RoadSign
            variant="end"
            eyebrow={t('itinerary.sign.dayEnd', { day: day.day })}
            title={day.title}
            icon="pi pi-stop-circle"
          />
        </div>
      )}
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * StopPanel — the big detail card with image + text.
 * ────────────────────────────────────────────────────────────────────────── */
function StopPanel({ stop, t, idx, isActive, registerRef }) {
  const color = TYPE_COLOR[stop.type];
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.article
      id={`stop-${stop.id}`}
      data-idx={idx}
      ref={registerRef}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
      className={[
        'group relative grid scroll-mt-40 overflow-hidden rounded-3xl border bg-surface shadow-card transition',
        'md:grid-cols-2',
        isActive
          ? 'border-transparent ring-2 ring-offset-2 ring-offset-bg'
          : 'border-border',
      ].join(' ')}
      style={isActive ? { '--tw-ring-color': color } : undefined}
    >
      {/* IMAGE side */}
      <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[320px]">
        {/* Gradient placeholder (visible while loading or if image fails) */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${color} 0%, color-mix(in oklab, ${color} 30%, var(--color-road-dark)) 100%)`,
          }}
        />
        {!imgFailed && (
          <img
            src={stop.image}
            alt=""
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        {/* Bottom darkening for text legibility — uses the theme overlay tokens. */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, var(--color-overlay-strong), transparent 55%)',
          }}
        />
        {/* Fallback giant icon */}
        {imgFailed && (
          <div
            className="absolute inset-0 grid place-items-center"
            style={{ color: 'var(--color-text-inverse)', opacity: 0.85 }}
          >
            <i className={`${TYPE_ICON[stop.type]} text-7xl`} />
          </div>
        )}
        {/* Floating type badge (top-start) */}
        <div
          className="absolute top-3 start-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur"
          style={{
            background: 'var(--color-overlay-soft)',
            color: 'var(--color-text-inverse)',
          }}
        >
          <i className={`${TYPE_ICON[stop.type]} text-[11px]`} />
          {t(`itinerary.types.${stop.type}`)}
        </div>
        {/* Floating time pill (bottom-start) */}
        <div className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-full bg-surface/95 px-2.5 py-1 font-mono text-xs text-text shadow-soft">
          <i className="pi pi-clock text-[11px]" />
          {stop.time}
        </div>
        {/* Stop counter (bottom-end) */}
        <div
          className="absolute bottom-3 end-3 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur"
          style={{
            background: 'var(--color-overlay-soft)',
            color: 'var(--color-text-inverse)',
          }}
        >
          #{idx + 1}
        </div>
      </div>

      {/* TEXT side */}
      <div className="relative flex flex-col p-6 md:p-8">
        {/* Color accent bar */}
        <span
          aria-hidden="true"
          className="absolute inset-y-6 start-0 w-1 rounded-full"
          style={{ background: color }}
        />
        <div className="ps-3">
          <h3 className="text-xl font-bold leading-snug md:text-2xl">
            {stop.title}
          </h3>
          <div className="mt-1.5 flex items-center gap-1.5 text-sm text-muted">
            <i className="pi pi-map-marker text-xs" style={{ color }} />
            <span>{stop.location}</span>
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-text">
            {stop.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                stop.location
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-2 px-3.5 py-2 text-sm font-medium transition hover:bg-primary-soft hover:text-primary"
            >
              <i className="pi pi-external-link text-xs" />
              {t('actions.openInMaps')}
            </a>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-2 px-3.5 py-2 text-sm font-medium transition hover:bg-primary-soft hover:text-primary"
            >
              <i className="pi pi-pencil text-xs" />
              {t('actions.addNote')}
            </button>
          </div>
        </div>

        {/* Active-indicator: small "you are here" car badge in the corner */}
        {isActive && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute top-4 end-4 inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-[11px] font-semibold"
            style={{
              background: 'var(--color-accent-soft)',
              color: 'var(--color-accent)',
            }}
          >
            <CarSvg size={16} color="currentColor" />
            <span>{t('itinerary.modes.road')}</span>
          </motion.div>
        )}
      </div>
    </motion.article>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * MiniRail — mobile-only sticky horizontal dot strip.
 * ────────────────────────────────────────────────────────────────────────── */
function MiniRail({ stops, activeIndex, onDotClick }) {
  const railRef = useRef(null);

  // Keep the active dot scrolled into view inside the rail.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const el = rail.querySelector(`[data-idx="${activeIndex}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [activeIndex]);

  return (
    <div className="sticky top-[7.5rem] z-10 border-y border-border bg-surface/85 backdrop-blur md:hidden">
      <div className="relative">
        {/* Mini road background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-1/2 h-1.5 -translate-y-1/2 rounded-full"
          style={{ background: 'var(--color-road)' }}
        />
        <div
          ref={railRef}
          className="relative flex items-center gap-3 overflow-x-auto px-3 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {stops.map((stop, i) => {
            const isActive = i === activeIndex;
            const color = TYPE_COLOR[stop.type];
            return (
              <button
                key={stop.id}
                data-idx={i}
                onClick={() => onDotClick(stop.id)}
                title={`Day ${stop.day} · stop ${i + 1}`}
                className={[
                  'relative grid shrink-0 place-items-center rounded-full shadow-card transition-all',
                  isActive ? 'h-8 w-8 ring-2 ring-surface' : 'h-5 w-5 opacity-70',
                ].join(' ')}
                style={{ background: color, color: 'var(--color-text-inverse)' }}
              >
                <i
                  className={`${TYPE_ICON[stop.type]} ${
                    isActive ? 'text-xs' : 'text-[9px]'
                  }`}
                />
                {isActive && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full"
                    style={{ background: color, opacity: 0.4 }}
                    animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
