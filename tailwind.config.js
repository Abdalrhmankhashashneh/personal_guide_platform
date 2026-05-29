/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // map Tailwind utility names to CSS variables (theme aware)
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        'surface-2': 'var(--color-surface-2)',
        border: 'var(--color-border)',
        text: 'var(--color-text)',
        'text-inverse': 'var(--color-text-inverse)',
        muted: 'var(--color-muted)',
        primary: 'var(--color-primary)',
        'primary-soft': 'var(--color-primary-soft)',
        accent: 'var(--color-accent)',
        'accent-soft': 'var(--color-accent-soft)',
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        danger: 'var(--color-danger)',
        road: 'var(--color-road)',
        'road-dark': 'var(--color-road-dark)',
        'road-line': 'var(--color-road-line)',
        type: {
          place: 'var(--color-type-place)',
          hotel: 'var(--color-type-hotel)',
          restaurant: 'var(--color-type-restaurant)',
          transport: 'var(--color-type-transport)',
          activity: 'var(--color-type-activity)',
          note: 'var(--color-type-note)',
        },
        sign: {
          start: 'var(--color-sign-start)',
          end: 'var(--color-sign-end)',
          journey: 'var(--color-sign-journey)',
        },
        overlay: {
          strong: 'var(--color-overlay-strong)',
          soft: 'var(--color-overlay-soft)',
        },
      },
      boxShadow: {
        soft: '0 6px 24px -8px rgba(15, 23, 42, 0.18)',
        card: '0 10px 30px -12px rgba(15, 23, 42, 0.25)',
      },
      fontFamily: {
        sans: ['Inter', 'Tajawal', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
