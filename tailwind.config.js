/** @type {import('tailwindcss').Config} */
// Dark cinematic palette from the brief. Text pairs are checked for WCAG AA
// (see README, "Accessibility").
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      black: '#000000',
      white: '#FFFFFF',
      bg: { DEFAULT: '#030303', 2: '#080808' },
      card: '#111111',
      text: { DEFAULT: '#F5F5F5', muted: '#A0A0A0' },
      metal: { hi: '#FFFFFF', lo: '#68717C' },
      particle: { DEFAULT: '#DDE7F5', blue: '#9DB7D8' },
    },
    fontFamily: {
      display: ['"Sora Variable"', 'system-ui', 'sans-serif'],
      sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
      serif: ['"Fraunces Variable"', 'Georgia', 'serif'],
    },
    extend: {
      fontSize: {
        label: ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.22em' }],
      },
      maxWidth: { page: '90rem' },
      spacing: { nav: '4.5rem' },
    },
  },
  plugins: [],
};
