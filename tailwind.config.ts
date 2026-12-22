import type { Config } from 'tailwindcss';

// Every value comes from the CSS variables in app/globals.css, which mirror DESIGN.md.
const c = (name: string) => `var(--color-${name})`;

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: Object.fromEntries(
        [
          'primary', 'on-primary', 'accent', 'accent-text', 'accent-soft',
          'canvas', 'surface', 'surface-soft', 'hairline', 'hairline-soft',
          'ink', 'charcoal', 'slate', 'steel', 'stone', 'error',
        ].map((n) => [n, c(n)]),
      ),
      fontFamily: {
        sans: ['var(--font-body)', '-apple-system', '"Segoe UI"', 'Helvetica', 'sans-serif'],
        display: ['var(--font-display)', '"Arial Black"', 'sans-serif'],
        mono: ['"Geist Mono"', '"SF Mono"', 'Menlo', 'Consolas', 'monospace'],
      },
      fontSize: {
        display: ['var(--fs-display)', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '400' }],
        h1: ['var(--fs-h1)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '400' }],
        h2: ['var(--fs-h2)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '400' }],
        h3: ['var(--fs-h3)', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '400' }],
        h4: ['16px', { lineHeight: '1.4', fontWeight: '700' }],
        lead: ['var(--fs-lead)', { lineHeight: '1.55' }],
        prose: ['var(--fs-prose)', { lineHeight: '1.7' }],
        md: ['16px', { lineHeight: '1.6' }],
        sm: ['14px', { lineHeight: '1.6' }],
        caption: ['14px', { lineHeight: '1.5' }],
        label: ['12px', { lineHeight: '1.4', letterSpacing: '0.1em', fontWeight: '700' }],
        stat: ['var(--fs-stat)', { lineHeight: '1', letterSpacing: '-0.03em', fontWeight: '400' }],
        button: ['14px', { lineHeight: '1.3', letterSpacing: '0.06em', fontWeight: '700' }],
        meta: ['13px', { lineHeight: '1.4' }],
      },
      borderRadius: { xs: '0', sm: '0', md: '0', lg: '0' },
      spacing: {
        xxs: '4px', xs: '8px', sm: '12px', md: '16px', lg: '20px', xl: '24px', xxl: '32px', xxxl: '40px',
        'section-sm': '48px', section: '64px', 'section-lg': '96px',
      },
      maxWidth: { page: '1120px', prose: '720px' },
      boxShadow: { figure: 'rgba(0, 0, 0, 0.08) 0px 12px 32px -8px' },
    },
  },
  plugins: [],
};
export default config;
