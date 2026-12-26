// Colors that flip with the theme on their own; see src/styles/tailwind.css.
const themeColor = (name, alpha = 1) => `rgb(var(--color-${name}) / ${alpha})`

module.exports = function typographyStyles({ theme }) {
  return {
    invert: {
      css: {
        '--tw-prose-body': 'var(--tw-prose-invert-body)',
        '--tw-prose-headings': 'var(--tw-prose-invert-headings)',
        '--tw-prose-links': 'var(--tw-prose-invert-links)',
        '--tw-prose-links-hover': 'var(--tw-prose-invert-links-hover)',
        '--tw-prose-underline': 'var(--tw-prose-invert-underline)',
        '--tw-prose-underline-hover': 'var(--tw-prose-invert-underline-hover)',
        '--tw-prose-bold': 'var(--tw-prose-invert-bold)',
        '--tw-prose-counters': 'var(--tw-prose-invert-counters)',
        '--tw-prose-bullets': 'var(--tw-prose-invert-bullets)',
        '--tw-prose-hr': 'var(--tw-prose-invert-hr)',
        '--tw-prose-quote-borders': 'var(--tw-prose-invert-quote-borders)',
        '--tw-prose-captions': 'var(--tw-prose-invert-captions)',
        '--tw-prose-code': 'var(--tw-prose-invert-code)',
        '--tw-prose-code-bg': 'var(--tw-prose-invert-code-bg)',
        '--tw-prose-pre-code': 'var(--tw-prose-invert-pre-code)',
        '--tw-prose-pre-bg': 'var(--tw-prose-invert-pre-bg)',
        '--tw-prose-pre-border': 'var(--tw-prose-invert-pre-border)',
        '--tw-prose-th-borders': 'var(--tw-prose-invert-th-borders)',
        '--tw-prose-td-borders': 'var(--tw-prose-invert-td-borders)',
      },
    },
    DEFAULT: {
      css: {
        '--tw-prose-body': themeColor('body'),
        '--tw-prose-headings': themeColor('heading'),
        '--tw-prose-links': themeColor('accent'),
        '--tw-prose-links-hover': themeColor('on-accent'),
        '--tw-prose-underline': themeColor('accent', 0.4),
        '--tw-prose-underline-hover': themeColor('accent'),
        '--tw-prose-bold': themeColor('heading'),
        '--tw-prose-counters': themeColor('muted'),
        '--tw-prose-bullets': themeColor('muted'),
        '--tw-prose-hr': themeColor('rule'),
        '--tw-prose-quote-borders': themeColor('accent'),
        '--tw-prose-captions': themeColor('muted'),
        '--tw-prose-code': themeColor('heading'),
        '--tw-prose-code-bg': theme('colors.zinc.300 / 0.2'),
        '--tw-prose-pre-code': theme('colors.zinc.100'),
        '--tw-prose-pre-bg': theme('colors.zinc.900'),
        '--tw-prose-pre-border': themeColor('rule'),
        '--tw-prose-th-borders': themeColor('rule'),
        '--tw-prose-td-borders': themeColor('rule'),

        '--tw-prose-invert-body': themeColor('body'),
        '--tw-prose-invert-headings': themeColor('heading'),
        '--tw-prose-invert-links': themeColor('accent'),
        '--tw-prose-invert-links-hover': themeColor('on-accent'),
        '--tw-prose-invert-underline': themeColor('accent', 0.4),
        '--tw-prose-invert-underline-hover': themeColor('accent'),
        '--tw-prose-invert-bold': themeColor('heading'),
        '--tw-prose-invert-counters': themeColor('muted'),
        '--tw-prose-invert-bullets': themeColor('muted'),
        '--tw-prose-invert-hr': themeColor('rule'),
        '--tw-prose-invert-quote-borders': themeColor('accent'),
        '--tw-prose-invert-captions': themeColor('muted'),
        '--tw-prose-invert-code': themeColor('heading'),
        '--tw-prose-invert-code-bg': theme('colors.zinc.200 / 0.05'),
        '--tw-prose-invert-pre-code': theme('colors.zinc.100'),
        '--tw-prose-invert-pre-bg': 'rgb(0 0 0 / 0.4)',
        '--tw-prose-invert-pre-border': themeColor('rule'),
        '--tw-prose-invert-th-borders': themeColor('rule'),
        '--tw-prose-invert-td-borders': themeColor('rule'),

        // Base
        color: 'var(--tw-prose-body)',
        lineHeight: theme('lineHeight.7'),
        '> *': {
          marginTop: theme('spacing.10'),
          marginBottom: theme('spacing.10'),
        },
        p: {
          marginTop: theme('spacing.7'),
          marginBottom: theme('spacing.7'),
        },

        // Headings
        'h2, h3': {
          color: 'var(--tw-prose-headings)',
          fontFamily: theme('fontFamily.serif').join(', '),
          fontWeight: theme('fontWeight.normal'),
          letterSpacing: '-0.015em',
        },
        h2: {
          fontSize: '1.75rem',
          lineHeight: theme('lineHeight.9'),
          marginTop: theme('spacing.20'),
          marginBottom: theme('spacing.4'),
        },
        h3: {
          fontSize: '1.375rem',
          lineHeight: theme('lineHeight.8'),
          marginTop: theme('spacing.16'),
          marginBottom: theme('spacing.4'),
        },
        ':is(h2, h3) + *': {
          marginTop: 0,
        },

        // Images
        img: {
          borderRadius: theme('borderRadius.none'),
          border: '1px solid var(--tw-prose-hr)',
        },

        // Inline elements
        a: {
          color: 'var(--tw-prose-links)',
          fontWeight: theme('fontWeight.normal'),
          textDecoration: 'underline',
          textUnderlineOffset: '3px',
          textDecorationColor: 'var(--tw-prose-underline)',
          transitionProperty: 'background-color, color, text-decoration-color',
          transitionDuration: theme('transitionDuration.150'),
          transitionTimingFunction: theme('transitionTimingFunction.in-out'),
        },
        'a:hover': {
          color: 'var(--tw-prose-links-hover)',
          backgroundColor: 'var(--tw-prose-links)',
          textDecoration: 'none',
        },
        strong: {
          color: 'var(--tw-prose-bold)',
          fontWeight: theme('fontWeight.semibold'),
        },
        code: {
          display: 'inline-block',
          color: 'var(--tw-prose-code)',
          fontSize: theme('fontSize.sm')[0],
          fontWeight: theme('fontWeight.semibold'),
          backgroundColor: 'var(--tw-prose-code-bg)',
          border: '1px solid var(--tw-prose-hr)',
          borderRadius: theme('borderRadius.none'),
          paddingLeft: theme('spacing.1'),
          paddingRight: theme('spacing.1'),
        },
        'a code': {
          color: 'inherit',
        },
        ':is(h2, h3) code': {
          fontWeight: theme('fontWeight.medium'),
        },

        // Quotes
        blockquote: {
          paddingLeft: theme('spacing.6'),
          borderLeftWidth: theme('borderWidth.2'),
          borderLeftColor: 'var(--tw-prose-quote-borders)',
          color: 'var(--tw-prose-headings)',
          fontFamily: theme('fontFamily.serif').join(', '),
          fontSize: '1.1875rem',
          fontStyle: 'italic',
        },

        // Figures
        figcaption: {
          color: 'var(--tw-prose-captions)',
          fontSize: theme('fontSize.sm')[0],
          lineHeight: theme('lineHeight.6'),
          marginTop: theme('spacing.3'),
        },
        'figcaption > p': {
          margin: 0,
        },

        // Lists
        ul: {
          listStyleType: 'disc',
        },
        ol: {
          listStyleType: 'decimal',
        },
        'ul, ol': {
          paddingLeft: theme('spacing.6'),
        },
        li: {
          marginTop: theme('spacing.6'),
          marginBottom: theme('spacing.6'),
          paddingLeft: theme('spacing[3.5]'),
        },
        'li::marker': {
          fontSize: theme('fontSize.sm')[0],
          fontWeight: theme('fontWeight.semibold'),
        },
        'ol > li::marker': {
          color: 'var(--tw-prose-counters)',
        },
        'ul > li::marker': {
          color: 'var(--tw-prose-bullets)',
        },
        'li :is(ol, ul)': {
          marginTop: theme('spacing.4'),
          marginBottom: theme('spacing.4'),
        },
        'li :is(li, p)': {
          marginTop: theme('spacing.3'),
          marginBottom: theme('spacing.3'),
        },

        // Code blocks
        pre: {
          color: 'var(--tw-prose-pre-code)',
          fontSize: theme('fontSize.sm')[0],
          fontWeight: theme('fontWeight.medium'),
          backgroundColor: 'var(--tw-prose-pre-bg)',
          borderRadius: theme('borderRadius.none'),
          padding: theme('spacing.8'),
          overflowX: 'auto',
          border: '1px solid',
          borderColor: 'var(--tw-prose-pre-border)',
        },
        'pre code': {
          display: 'inline',
          color: 'inherit',
          fontSize: 'inherit',
          fontWeight: 'inherit',
          backgroundColor: 'transparent',
          border: 0,
          borderRadius: 0,
          padding: 0,
        },

        // Horizontal rules
        hr: {
          marginTop: theme('spacing.20'),
          marginBottom: theme('spacing.20'),
          borderTopWidth: '1px',
          borderColor: 'var(--tw-prose-hr)',
          '@screen lg': {
            marginLeft: `calc(${theme('spacing.12')} * -1)`,
            marginRight: `calc(${theme('spacing.12')} * -1)`,
          },
        },

        // Tables
        table: {
          width: '100%',
          tableLayout: 'auto',
          textAlign: 'left',
          fontSize: theme('fontSize.sm')[0],
        },
        thead: {
          borderBottomWidth: '1px',
          borderBottomColor: 'var(--tw-prose-th-borders)',
        },
        'thead th': {
          color: 'var(--tw-prose-headings)',
          fontWeight: theme('fontWeight.semibold'),
          verticalAlign: 'bottom',
          paddingBottom: theme('spacing.2'),
        },
        'thead th:not(:first-child)': {
          paddingLeft: theme('spacing.2'),
        },
        'thead th:not(:last-child)': {
          paddingRight: theme('spacing.2'),
        },
        'tbody tr': {
          borderBottomWidth: '1px',
          borderBottomColor: 'var(--tw-prose-td-borders)',
        },
        'tbody tr:last-child': {
          borderBottomWidth: 0,
        },
        'tbody td': {
          verticalAlign: 'baseline',
        },
        tfoot: {
          borderTopWidth: '1px',
          borderTopColor: 'var(--tw-prose-th-borders)',
        },
        'tfoot td': {
          verticalAlign: 'top',
        },
        ':is(tbody, tfoot) td': {
          paddingTop: theme('spacing.2'),
          paddingBottom: theme('spacing.2'),
        },
        ':is(tbody, tfoot) td:not(:first-child)': {
          paddingLeft: theme('spacing.2'),
        },
        ':is(tbody, tfoot) td:not(:last-child)': {
          paddingRight: theme('spacing.2'),
        },
      },
    },
    // Long-form reading: serif paragraphs and lists. Code, tables, captions and
    // diagrams stay monospace. Comments use plain `prose`.
    article: {
      css: {
        'p, li': {
          fontFamily: theme('fontFamily.serif').join(', '),
          fontSize: '1.125rem',
          lineHeight: '1.875rem',
        },
        p: {
          marginTop: theme('spacing.6'),
          marginBottom: theme('spacing.6'),
        },
        li: {
          marginTop: theme('spacing.3'),
          marginBottom: theme('spacing.3'),
        },
        h2: {
          marginTop: theme('spacing.16'),
        },
        h3: {
          marginTop: theme('spacing.12'),
        },
        ':is(h2, h3) + *': {
          marginTop: 0,
        },
        'blockquote p': {
          fontSize: '1.1875rem',
        },
        'figcaption p': {
          margin: 0,
          fontFamily: 'inherit',
          fontSize: 'inherit',
          lineHeight: 'inherit',
        },
      },
    },
  }
}
