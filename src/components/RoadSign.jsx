import { motion } from 'framer-motion';

/**
 * Highway-style road sign with a wooden post.
 *
 * All colors come from the theme (var(--color-*)) so it auto-skins for
 * light / dark modes.
 *
 * Variants
 * - "start"    : green sign (uses --color-success)        — Day N · Start
 * - "end"      : red sign   (uses --color-danger)         — Day N · End
 * - "journey"  : blue sign  (uses --color-primary)        — Journey banners
 *
 * Props
 * - variant     : start | end | journey
 * - eyebrow     : small uppercase line above the title    (e.g. "Day 1 · Start")
 * - title       : main bold line                          (e.g. day title)
 * - subtitle    : optional muted line                     (e.g. day subtitle)
 * - icon        : PrimeIcons class                        (e.g. "pi pi-flag-fill")
 * - size        : "lg" (journey) or "md" (per-day)
 */
export default function RoadSign({
  variant = 'start',
  eyebrow,
  title,
  subtitle = '',
  icon,
  size = 'md',
}) {
  const palette =
    variant === 'end'
      ? { bg: 'var(--color-sign-end)', accent: 'var(--color-sign-end)' }
      : variant === 'journey'
        ? { bg: 'var(--color-sign-journey)', accent: 'var(--color-sign-journey)' }
        : { bg: 'var(--color-sign-start)', accent: 'var(--color-sign-start)' };

  const defaultIcon =
    icon ||
    (variant === 'end'
      ? 'pi pi-stop-circle'
      : variant === 'journey'
        ? 'pi pi-compass'
        : 'pi pi-flag-fill');

  const isLarge = size === 'lg';

  return (
    <motion.div
      initial={{ opacity: 0, y: -16, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
      className="relative flex w-full items-stretch"
    >
      {/* Wooden post (left side, attaches the sign to the road area).
          On mobile it's shorter so it doesn't dominate the layout. */}
      <div
        aria-hidden="true"
        className="relative me-3 flex flex-col items-center md:me-5"
      >
        {/* Top bolt */}
        <span
          className="z-10 block h-3 w-3 rounded-full shadow-soft"
          style={{
            background: 'var(--color-car-rim)',
            boxShadow: 'inset 0 -1px 2px var(--color-road-dark)',
          }}
        />
        {/* The post itself */}
        <span
          className="block w-2 grow rounded-sm md:w-2.5"
          style={{
            background:
              'linear-gradient(to right, var(--color-road-dark), var(--color-car-rim) 50%, var(--color-road-dark))',
          }}
        />
        {/* Bottom bolt */}
        <span
          className="z-10 block h-3 w-3 rounded-full shadow-soft"
          style={{
            background: 'var(--color-car-rim)',
            boxShadow: 'inset 0 -1px 2px var(--color-road-dark)',
          }}
        />
      </div>

      {/* The sign plate (interstate-exit look: solid color + inner white border) */}
      <div
        className={[
          'relative flex flex-1 items-center gap-3 rounded-xl shadow-card overflow-hidden',
          isLarge ? 'px-5 py-4 md:px-7 md:py-5' : 'px-4 py-3 md:px-5 md:py-3.5',
        ].join(' ')}
        style={{
          background: palette.bg,
          color: 'var(--color-text-inverse)',
        }}
      >
        {/* Inner white border — the signature highway-sign frame */}
        <div
          aria-hidden="true"
          className={[
            'pointer-events-none absolute rounded-lg border-2',
            isLarge ? 'inset-2' : 'inset-1.5',
          ].join(' ')}
          style={{ borderColor: 'var(--color-text-inverse)', opacity: 0.55 }}
        />

        {/* Subtle reflective highlight strip at the top */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/3"
          style={{
            background:
              'linear-gradient(to bottom, rgba(255,255,255,0.18), transparent)',
          }}
        />

        {/* Icon medallion */}
        <div
          className={[
            'relative z-10 grid shrink-0 place-items-center rounded-full',
            isLarge ? 'h-12 w-12' : 'h-9 w-9',
          ].join(' ')}
          style={{
            background: 'var(--color-text-inverse)',
            color: palette.accent,
          }}
        >
          <i className={`${defaultIcon} ${isLarge ? 'text-xl' : 'text-base'}`} />
        </div>

        {/* Text block */}
        <div className="relative z-10 min-w-0 flex-1">
          {eyebrow && (
            <div
              className={[
                'truncate font-semibold uppercase tracking-[0.18em] opacity-90',
                isLarge ? 'text-xs' : 'text-[10px]',
              ].join(' ')}
            >
              {eyebrow}
            </div>
          )}
          {title && (
            <div
              className={[
                'truncate font-extrabold leading-tight',
                isLarge ? 'text-lg md:text-2xl' : 'text-sm md:text-base',
              ].join(' ')}
            >
              {title}
            </div>
          )}
          {subtitle && (
            <div
              className={[
                'truncate opacity-90',
                isLarge ? 'text-sm' : 'text-[11px]',
              ].join(' ')}
            >
              {subtitle}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
