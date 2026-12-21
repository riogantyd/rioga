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
        sans: ['var(--font-inter)', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-inter)', 'sans-serif'],
        mono: ['"Geist Mono"', '"SF Mono"', 'Menlo', 'Consolas', 'monospace'],
      },
      fontSize: {
        display: ['var(--fs-display)', { lineHeight: '1.0', letterSpacing: '-0.03em', fontWeight: '700' }],
        h1: ['var(--fs-h1)', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '700' }],
        h2: ['var(--fs-h2)', { lineHeight: '1.08', letterSpacing: '-0.03em', fontWeight: '700' }],
        h3: ['24px', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
        h4: ['18px', { lineHeight: '1.40', fontWeight: '600' }],
        lead: ['20px', { lineHeight: '1.55' }],
        prose: ['var(--fs-prose)', { lineHeight: '1.70' }],
        md: ['16px', { lineHeight: '1.60' }],
        sm: ['14px', { lineHeight: '1.55' }],
        caption: ['14px', { lineHeight: '1.45' }],
        label: ['12px', { lineHeight: '1.40', letterSpacing: '0.6px', fontWeight: '600' }],
        stat: ['var(--fs-stat)', { lineHeight: '1', letterSpacing: '-0.05em', fontWeight: '700' }],
        button: ['15px', { lineHeight: '1.30', fontWeight: '500' }],
        meta: ['13px', { lineHeight: '1.40' }],
      },
      // Direction A is square-cornered; only pills (rounded-full) stay round.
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
