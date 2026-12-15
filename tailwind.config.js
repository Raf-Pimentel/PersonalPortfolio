/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.ts'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0a0a', // background
        paper: '#ededeb', // main text
        dim: '#8c8c88', // secondary text
        faint: '#4a4a48', // tertiary text
        rule: '#232323', // lines
        card: '#121212',
        accent: '#FFD100', // the one color: yellow
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
      letterSpacing: { tightest: '-0.045em' },
    },
  },
  plugins: [],
}
