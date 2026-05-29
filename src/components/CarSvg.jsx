/**
 * Top-down SVG car illustration.
 * Designed to be dropped onto the road rail as the journey marker.
 *
 * ALL colors come from CSS custom properties defined in src/config/theme.js.
 * Change them there to re-skin the car for both light and dark modes.
 *
 * Props
 * - size:  pixel size of the longest edge (height). Width = size * 0.55.
 * - color: car body color override. Defaults to the theme accent (var(--color-accent)).
 */
export default function CarSvg({ size = 64, color = 'var(--color-accent)', className = '' }) {
  const w = Math.round(size * 0.55);

  // Centralized so every fill below stays consistent with the theme.
  const tire = 'var(--color-car-tire)';
  const rim = 'var(--color-car-rim)';
  const glass1 = 'var(--color-car-glass-1)';
  const glass2 = 'var(--color-car-glass-2)';
  const headlight = 'var(--color-car-headlight)';
  const taillight = 'var(--color-car-taillight)';

  return (
    <svg
      viewBox="0 0 110 200"
      width={w}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="carBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0.85" />
          <stop offset="50%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="carGlass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={glass1} />
          <stop offset="100%" stopColor={glass2} />
        </linearGradient>
        <radialGradient id="carShadow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="var(--color-road-dark)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="var(--color-road-dark)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="55" cy="186" rx="42" ry="8" fill="url(#carShadow)" />

      {/* Wheels (drawn first so body sits on top) */}
      <rect x="2"  y="38"  width="16" height="28" rx="4" fill={tire} />
      <rect x="92" y="38"  width="16" height="28" rx="4" fill={tire} />
      <rect x="2"  y="130" width="16" height="28" rx="4" fill={tire} />
      <rect x="92" y="130" width="16" height="28" rx="4" fill={tire} />

      {/* Wheel rims */}
      <rect x="5"  y="42"  width="10" height="20" rx="2" fill={rim} />
      <rect x="95" y="42"  width="10" height="20" rx="2" fill={rim} />
      <rect x="5"  y="134" width="10" height="20" rx="2" fill={rim} />
      <rect x="95" y="134" width="10" height="20" rx="2" fill={rim} />

      {/* Car body */}
      <rect
        x="10"
        y="12"
        width="90"
        height="170"
        rx="22"
        fill="url(#carBody)"
        stroke="var(--color-road-dark)"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />

      {/* Hood seam (front) */}
      <path
        d="M22 28 H88"
        stroke="var(--color-road-dark)"
        strokeOpacity="0.3"
        strokeWidth="1.2"
        fill="none"
      />

      {/* Windshield (front) */}
      <path
        d="M22 36 Q55 28 88 36 L82 62 H28 Z"
        fill="url(#carGlass)"
        stroke="var(--color-text-inverse)"
        strokeOpacity="0.5"
        strokeWidth="0.8"
      />

      {/* Roof / cabin */}
      <rect
        x="22"
        y="64"
        width="66"
        height="60"
        rx="8"
        fill="var(--color-road-dark)"
        fillOpacity="0.18"
      />

      {/* Rear window */}
      <path
        d="M28 126 H82 L88 152 Q55 158 22 152 Z"
        fill="url(#carGlass)"
        stroke="var(--color-text-inverse)"
        strokeOpacity="0.5"
        strokeWidth="0.8"
      />

      {/* Trunk seam (back) */}
      <path
        d="M22 168 H88"
        stroke="var(--color-road-dark)"
        strokeOpacity="0.3"
        strokeWidth="1.2"
        fill="none"
      />

      {/* Center roof line */}
      <line
        x1="55"
        y1="64"
        x2="55"
        y2="124"
        stroke="var(--color-text-inverse)"
        strokeOpacity="0.25"
        strokeWidth="1.2"
      />

      {/* Headlights (front, top of svg) */}
      <rect x="18" y="14" width="14" height="6" rx="2" fill={headlight} />
      <rect x="78" y="14" width="14" height="6" rx="2" fill={headlight} />

      {/* Taillights (back, bottom of svg) */}
      <rect x="18" y="176" width="14" height="5" rx="2" fill={taillight} />
      <rect x="78" y="176" width="14" height="5" rx="2" fill={taillight} />

      {/* Side mirrors */}
      <rect
        x="6"
        y="48"
        width="6"
        height="8"
        rx="2"
        fill={color}
        stroke="var(--color-road-dark)"
        strokeOpacity="0.4"
        strokeWidth="0.8"
      />
      <rect
        x="98"
        y="48"
        width="6"
        height="8"
        rx="2"
        fill={color}
        stroke="var(--color-road-dark)"
        strokeOpacity="0.4"
        strokeWidth="0.8"
      />
    </svg>
  );
}
