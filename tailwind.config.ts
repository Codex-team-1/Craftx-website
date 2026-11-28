import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette (Design System v1.0)
        ink: {
          950: '#0F1729',
          800: '#1B2640',
          600: '#475069',
          400: '#8A93A8',
          200: '#D5D9E3',
          100: '#ECEEF4',
          50: '#F6F7FA',
        },
        brand: {
          xblue: '#3F6BFA',
          600: '#2A4FD6',
          800: '#1E3A9E',
          100: '#DCE4FF',
          50: '#EEF2FF',
        },
        // Semantic theme tokens backed by CSS variables
        bg: 'rgb(var(--cx-bg) / <alpha-value>)',
        'bg-subtle': 'rgb(var(--cx-bg-subtle) / <alpha-value>)',
        surface: 'rgb(var(--cx-surface) / <alpha-value>)',
        'surface-muted': 'rgb(var(--cx-surface-muted) / <alpha-value>)',
        border: 'rgb(var(--cx-border) / <alpha-value>)',
        fg: 'rgb(var(--cx-fg) / <alpha-value>)',
        'fg-muted': 'rgb(var(--cx-fg-muted) / <alpha-value>)',
        'fg-subtle': 'rgb(var(--cx-fg-subtle) / <alpha-value>)',
        accent: {
          DEFAULT: 'rgb(var(--cx-accent) / <alpha-value>)',
          hover: 'rgb(var(--cx-accent-hover) / <alpha-value>)',
          text: 'rgb(var(--cx-accent-text) / <alpha-value>)',
          soft: 'rgb(var(--cx-accent-soft) / <alpha-value>)',
          'soft-border': 'rgb(var(--cx-accent-soft-border) / <alpha-value>)',
          fg: '#FFFFFF',
        },
        xblue: 'rgb(var(--cx-xblue) / <alpha-value>)',
        inverse: {
          bg: 'rgb(var(--cx-inverse-bg) / <alpha-value>)',
          fg: 'rgb(var(--cx-inverse-fg) / <alpha-value>)',
        },
        success: {
          DEFAULT: 'rgb(var(--cx-success) / <alpha-value>)',
          soft: 'rgb(var(--cx-success-soft) / <alpha-value>)',
        },
        warning: {
          DEFAULT: 'rgb(var(--cx-warning) / <alpha-value>)',
          soft: 'rgb(var(--cx-warning-soft) / <alpha-value>)',
        },
        danger: {
          DEFAULT: 'rgb(var(--cx-danger) / <alpha-value>)',
          soft: 'rgb(var(--cx-danger-soft) / <alpha-value>)',
        },
      },
      fontFamily: {
        heading: ['"Space Grotesk"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        arabic: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        display: ['3.5rem', { lineHeight: '3.75rem', fontWeight: '700', letterSpacing: '-0.02em' }],
        h1: ['2.5rem', { lineHeight: '2.75rem', fontWeight: '700', letterSpacing: '-0.02em' }],
        h2: ['1.75rem', { lineHeight: '2.125rem', fontWeight: '700', letterSpacing: '-0.015em' }],
        h3: ['1.25rem', { lineHeight: '1.75rem', fontWeight: '700' }],
        body: ['1rem', { lineHeight: '1.625rem', fontWeight: '400' }],
        small: ['0.875rem', { lineHeight: '1.375rem', fontWeight: '400' }],
        caption: ['0.75rem', { lineHeight: '1.125rem', fontWeight: '500' }],
      },
      maxWidth: {
        container: '1200px',
      },
      borderRadius: {
        control: '12px',
        card: '16px',
        cut: '4px',
      },
      boxShadow: {
        raised: 'var(--cx-shadow-raised)',
        'focus-ring': '0 0 0 2px rgb(var(--cx-bg)), 0 0 0 5px rgba(63, 107, 250, 0.4)',
      },
      transitionDuration: {
        fast: '150ms',
        base: '240ms',
        slow: '360ms',
      },
      transitionTimingFunction: {
        craft: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 240ms cubic-bezier(0.22, 1, 0.36, 1)',
        'accordion-up': 'accordion-up 240ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
