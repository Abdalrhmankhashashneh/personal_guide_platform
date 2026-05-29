// Single config file driving CSS variables for both light & dark modes.
// To re-skin the entire system, change values here only.

// ─────────────────────────────────────────────────────────────────────────────
// Project palette (the only brand colors allowed across the whole system).
// White and a warm near-black are used only for fonts / pure neutrals.
//
//   #DDE8E8  Blue Horizon   — pale blue-gray
//   #E0B9B1  Rose Colored   — dusty rose
//   #B86A5F  Reddish        — terracotta
//   #8A5E77  Grape Harvest  — muted plum-purple
//   #6A4A5F  Mature Grape   — deep plum
// ─────────────────────────────────────────────────────────────────────────────

const palette = {
  blueHorizon: '#DDE8E8',
  rose: '#E0B9B1',
  reddish: '#B86A5F',
  grapeHarvest: '#8A5E77',
  matureGrape: '#6A4A5F',
};

// Warm near-black (palette-consistent: derived from Mature Grape) used for
// body text and deep neutrals where pure black would feel cold.
const nearBlack = '#1a1014';
const white = '#ffffff';

export const themeConfig = {
  light: {
    // Surfaces & text
    '--color-bg': palette.blueHorizon,
    '--color-surface': white,
    '--color-surface-2': palette.rose,
    '--color-border': 'rgba(106, 74, 95, 0.18)', // Mature Grape @ 18%
    '--color-text': nearBlack,
    '--color-text-inverse': white,
    '--color-muted': palette.grapeHarvest,

    // Brand
    '--color-primary': palette.reddish,
    '--color-primary-soft': palette.rose,
    '--color-accent': palette.grapeHarvest,
    '--color-accent-soft': palette.rose,

    // Status (mapped to palette — no greens/yellows exist in the agreed colors)
    '--color-success': palette.grapeHarvest,
    '--color-warning': palette.reddish,
    '--color-danger': palette.reddish,

    // Road sign tokens — kept constant across light/dark for brand recognition
    '--color-sign-start': palette.grapeHarvest,
    '--color-sign-end': palette.reddish,
    '--color-sign-journey': palette.matureGrape,

    // Road + car
    '--color-road': palette.blueHorizon,
    '--color-road-dark': nearBlack,
    '--color-road-line': palette.reddish,
    '--color-road-edge': white,
    '--color-car-tire': nearBlack,
    '--color-car-rim': palette.matureGrape,
    '--color-car-glass-1': palette.blueHorizon,
    '--color-car-glass-2': palette.grapeHarvest,
    '--color-car-headlight': white,
    '--color-car-taillight': palette.reddish,

    // Item type colors. Only 5 brand colors for 6 types — some reuse the same
    // tone (icons + labels keep them distinguishable).
    '--color-type-place': palette.grapeHarvest,
    '--color-type-hotel': palette.matureGrape,
    '--color-type-restaurant': palette.reddish,
    '--color-type-transport': palette.matureGrape,
    '--color-type-activity': palette.reddish,
    '--color-type-note': palette.grapeHarvest,

    // Image overlays — warm near-black tint, palette-consistent
    '--color-overlay-strong': 'rgba(26, 16, 20, 0.55)',
    '--color-overlay-soft': 'rgba(26, 16, 20, 0.4)',

    '--shadow-card': '0 10px 30px -12px rgba(106, 74, 95, 0.35)',
  },
  dark: {
    // Dark mode uses Mature Grape as the brand base, darkened for surfaces.
    '--color-bg': '#1a1014',           // deep plum-tinted near-black
    '--color-surface': '#2a1d24',      // slightly raised plum surface
    '--color-surface-2': '#3a2832',    // higher elevation
    '--color-border': 'rgba(224, 185, 177, 0.22)', // Rose @ 22%
    '--color-text': white,
    '--color-text-inverse': white,     // stays white for saturated brand surfaces
    '--color-muted': palette.rose,

    // Brand — flip primary/accent so the lighter palette tones lead on dark
    '--color-primary': palette.rose,
    '--color-primary-soft': '#4a2a2f',
    '--color-accent': palette.reddish,
    '--color-accent-soft': '#3a2520',

    '--color-success': palette.rose,
    '--color-warning': palette.reddish,
    '--color-danger': palette.reddish,

    // Sign tokens stay constant (brand recognition across themes)
    '--color-sign-start': palette.grapeHarvest,
    '--color-sign-end': palette.reddish,
    '--color-sign-journey': palette.matureGrape,

    '--color-road': palette.blueHorizon,
    '--color-road-dark': '#0a0608',
    '--color-road-line': palette.reddish,
    '--color-road-edge': palette.matureGrape,
    '--color-car-tire': '#000000',
    '--color-car-rim': palette.matureGrape,
    '--color-car-glass-1': palette.blueHorizon,
    '--color-car-glass-2': palette.grapeHarvest,
    '--color-car-headlight': white,
    '--color-car-taillight': palette.reddish,

    '--color-type-place': palette.grapeHarvest,
    '--color-type-hotel': palette.matureGrape,
    '--color-type-restaurant': palette.reddish,
    '--color-type-transport': palette.matureGrape,
    '--color-type-activity': palette.reddish,
    '--color-type-note': palette.rose,

    '--color-overlay-strong': 'rgba(0, 0, 0, 0.7)',
    '--color-overlay-soft': 'rgba(0, 0, 0, 0.5)',

    '--shadow-card': '0 12px 40px -10px rgba(0, 0, 0, 0.6)',
  },
};

export const applyTheme = (mode) => {
  const vars = themeConfig[mode] || themeConfig.light;
  const root = document.documentElement;
  Object.entries(vars).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
  root.dataset.theme = mode;
};
