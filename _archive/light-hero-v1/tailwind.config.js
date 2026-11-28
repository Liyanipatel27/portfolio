/** @type {import('tailwindcss').Config} */
// Palette is sampled from the portrait: stone steps, ink shirt, dusty-rose
// flowers, sage railing. Every text pair is checked for WCAG AA (see README).
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      paper: { DEFAULT: '#EFE9E1', deep: '#E4DBCF' },
      ink: { DEFAULT: '#1B1816', soft: '#5B544E' },
      rose: { DEFAULT: '#8A4652', soft: '#D8B4B4' },
      sage: '#56634F',
      stone: { DEFAULT: '#C9BFB3', muted: '#8F877F' },
    },
    fontFamily: {
      display: ['"Fraunces Variable"', 'Georgia', 'serif'],
      sans: ['"Inter Tight Variable"', 'system-ui', 'sans-serif'],
    },
    extend: {
      fontSize: {
        eyebrow: ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.14em' }],
        name: ['clamp(4.5rem, 23vw, 9rem)', { lineHeight: '0.86', letterSpacing: '-0.035em' }],
        'name-lg': ['clamp(9rem, 14.5vw, 14.5rem)', { lineHeight: '0.84', letterSpacing: '-0.04em' }],
      },
      maxWidth: { page: '88rem' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
