const typographyPlugin = require('@tailwindcss/typography')

const typographyStyles = require('./typography')

// Theme colors are CSS variables (src/styles/tailwind.css) holding a light and
// a dark value, so `text-body` needs no matching `dark:` class.
const themeColor = (name) => `rgb(var(--color-${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'selector',
  plugins: [typographyPlugin],
  theme: {
    fontFamily: {
      serif: ['var(--font-source-serif)', 'Georgia', 'serif'],
      sans: [
        'var(--font-jetbrains-mono)',
        'ui-monospace',
        'SFMono-Regular',
        'Menlo',
        'Monaco',
        'Consolas',
        'monospace',
      ],
      mono: [
        'var(--font-jetbrains-mono)',
        'ui-monospace',
        'SFMono-Regular',
        'Menlo',
        'Monaco',
        'Consolas',
        'monospace',
      ],
    },
    fontSize: {
      '2xs': ['0.75rem', { lineHeight: '1.25rem' }],
      xs: ['0.8125rem', { lineHeight: '1.5rem' }],
      sm: ['0.875rem', { lineHeight: '1.5rem' }],
      base: ['1rem', { lineHeight: '1.75rem' }],
      lg: ['1.125rem', { lineHeight: '1.75rem' }],
      xl: ['1.25rem', { lineHeight: '2rem' }],
      '2xl': ['1.5rem', { lineHeight: '2rem' }],
      '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
      '4xl': ['2rem', { lineHeight: '2.5rem' }],
      '5xl': ['3rem', { lineHeight: '3.5rem' }],
      '6xl': ['3.75rem', { lineHeight: '1' }],
      '7xl': ['4.5rem', { lineHeight: '1' }],
      '8xl': ['6rem', { lineHeight: '1' }],
      '9xl': ['8rem', { lineHeight: '1' }],
    },
    typography: typographyStyles,
    extend: {
      screens: {
        // Wide enough for the 1056px page frame and its corner markers.
        frame: '1100px',
      },
      colors: {
        heading: themeColor('heading'),
        body: themeColor('body'),
        muted: themeColor('muted'),
        rule: themeColor('rule'),
        marker: themeColor('marker'),
        accent: themeColor('accent'),
        'on-accent': themeColor('on-accent'),
        paper: '#F9F8F6',
        ink: '#111110',
        highlight: '#FFE600',
      },
    },
  },
}
