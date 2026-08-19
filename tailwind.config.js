/**
 * Tailwind theme, built from design-reference/tokens.css.
 *
 * Two rules govern this file:
 *
 * 1. Every value here points at a CSS custom property, not a hex code. The
 *    variables themselves live in src/styles/index.css and are redefined once
 *    under [data-theme="dark"] — which is exactly how the design system says
 *    theming works ("no component needs theme-specific markup"). So `bg-paper`
 *    is correct in both themes and you almost never need a `dark:` class.
 *    The `dark:` variant is still wired up below for the rare case where a
 *    component needs a genuinely different treatment, not just a different color.
 *
 * 2. Names match the token names. `--color-ink-secondary` -> `text-ink-secondary`,
 *    `--text-h1` -> `text-h1`, `--space-5` -> `p-5`. If you can find it in
 *    tokens.css, you can guess the Tailwind class.
 *
 * Because colors are `var(...)` strings, Tailwind's opacity shorthand
 * (`bg-accent/50`) does NOT work. Use a token that already exists instead —
 * the palette has tints for exactly this purpose (`bg-accent-tint`).
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],

  // The design system switches themes with <html data-theme="dark">, so point
  // Tailwind's `dark:` variant at that attribute instead of its default `.dark` class.
  darkMode: ['selector', '[data-theme="dark"]'],

  theme: {
    // --- Color: the 7 named roles + tints, all theme-aware ------------------
    colors: {
      transparent: 'transparent',
      current: 'currentColor',

      paper: 'var(--color-paper)',
      surface: 'var(--color-surface)',

      ink: {
        DEFAULT: 'var(--color-ink)',
        secondary: 'var(--color-ink-secondary)',
        tint: 'var(--color-ink-tint)',
      },
      accent: {
        DEFAULT: 'var(--color-accent)',
        tint: 'var(--color-accent-tint)',
        'fill-text': 'var(--color-accent-fill-text)',
      },
      // The signature color. Scripture references only — nothing else.
      rubric: {
        DEFAULT: 'var(--color-rubric)',
        tint: 'var(--color-rubric-tint)',
        'fill-text': 'var(--color-rubric-fill-text)',
      },
      success: {
        DEFAULT: 'var(--color-success)',
        tint: 'var(--color-success-tint)',
      },
      warning: {
        DEFAULT: 'var(--color-warning)',
        tint: 'var(--color-warning-tint)',
      },
      danger: {
        DEFAULT: 'var(--color-danger)',
        tint: 'var(--color-danger-tint)',
        'fill-text': 'var(--color-danger-fill-text)',
      },
      border: {
        DEFAULT: 'var(--color-border)',
        strong: 'var(--color-border-strong)',
      },
      // Modal backdrop. Fixed rgba in both themes, per tokens.css.
      scrim: 'var(--color-scrim)',
    },

    // --- Type ---------------------------------------------------------------
    fontFamily: {
      // The one rule that governs the system: content a reader reads is serif,
      // interface a reader operates is sans. See DESIGN-SYSTEM.md §2.
      serif: 'var(--font-serif)',
      sans: 'var(--font-sans)',
    },

    // [size, { lineHeight, fontWeight }] — the weights and line heights from the
    // scale tables are baked in so `text-h2` gives you the whole style, not just a size.
    // Desktop step-ups (h1/h2/h3/body/quote get larger at >=1024px) are handled by
    // the `lg:text-*` variants at their desktop values, listed alongside each token.
    fontSize: {
      h1: ['var(--text-h1)', { lineHeight: 'var(--text-h1-lh)', fontWeight: '700' }],
      h2: ['var(--text-h2)', { lineHeight: 'var(--text-h2-lh)', fontWeight: '700' }],
      h3: ['var(--text-h3)', { lineHeight: 'var(--text-h3-lh)', fontWeight: '700' }],
      h4: ['var(--text-h4)', { lineHeight: 'var(--text-h4-lh)', fontWeight: '700' }],
      lede: ['var(--text-lede)', { lineHeight: 'var(--text-lede-lh)', fontWeight: '400' }],
      body: ['var(--text-body)', { lineHeight: 'var(--text-body-lh)', fontWeight: '400' }],
      quote: ['var(--text-quote)', { lineHeight: 'var(--text-quote-lh)', fontWeight: '400' }],
      caption: ['var(--text-caption)', { lineHeight: 'var(--text-caption-lh)', fontWeight: '400' }],

      // Desktop sizes, applied with `lg:` — the values from the DESIGN-SYSTEM.md scale table.
      'h1-lg': ['2.75rem', { lineHeight: '1.15', fontWeight: '700' }],
      'h2-lg': ['2rem', { lineHeight: '1.25', fontWeight: '700' }],
      'h3-lg': ['1.5rem', { lineHeight: '1.3', fontWeight: '700' }],
      'lede-lg': ['1.375rem', { lineHeight: '1.55', fontWeight: '400' }],
      'body-lg': ['1.125rem', { lineHeight: '1.7', fontWeight: '400' }],
      'quote-lg': ['1.75rem', { lineHeight: '1.4', fontWeight: '400' }],

      'ui-xs': ['var(--text-ui-xs)', { lineHeight: '1.4', fontWeight: '500' }],
      'ui-sm': ['var(--text-ui-sm)', { lineHeight: '1.45', fontWeight: '500' }],
      'ui-base': ['var(--text-ui-base)', { lineHeight: '1.5', fontWeight: '400' }],
      'ui-md': ['var(--text-ui-md)', { lineHeight: '1.5', fontWeight: '600' }],
      'ui-lg': ['var(--text-ui-lg)', { lineHeight: '1.4', fontWeight: '600' }],
    },

    // --- Spacing ------------------------------------------------------------
    // This REPLACES Tailwind's default scale rather than extending it. The token
    // scale diverges from Tailwind's at step 5 (24px vs 20px), so keeping both
    // would mean two competing rhythms across 160 screens. Here, p-5 is always
    // --space-5. Note this also applies to width/height/gap: `w-9` is 4rem, not 2.25rem.
    spacing: {
      0: '0',
      px: '1px',
      1: 'var(--space-1)', // 4px
      2: 'var(--space-2)', // 8px
      3: 'var(--space-3)', // 12px
      4: 'var(--space-4)', // 16px
      5: 'var(--space-5)', // 24px
      6: 'var(--space-6)', // 32px
      7: 'var(--space-7)', // 40px
      8: 'var(--space-8)', // 48px
      9: 'var(--space-9)', // 64px
      10: 'var(--space-10)', // 80px
      11: 'var(--space-11)', // 96px
    },

    // --- Radii, borders, elevation -----------------------------------------
    borderRadius: {
      none: '0',
      sm: 'var(--radius-sm)', // 2px — inputs, badges
      md: 'var(--radius-md)', // 4px — cards, buttons
      lg: 'var(--radius-lg)', // 8px — modals, sheets
      full: 'var(--radius-full)', // pills, avatars
    },

    borderWidth: {
      0: '0',
      DEFAULT: 'var(--border-width-sm)', // 1px
      sm: 'var(--border-width-sm)',
      md: 'var(--border-width-md)', // 1.5px — emphasis, active card
      lg: 'var(--border-width-lg)', // 2px — focus outline
    },

    outlineWidth: {
      0: '0',
      DEFAULT: 'var(--border-width-lg)',
      lg: 'var(--border-width-lg)',
    },

    boxShadow: {
      // Cards sit flush with a border, not a shadow. Elevation is only for things
      // genuinely floating above the page. See DESIGN-SYSTEM.md §3.
      none: 'var(--elevation-0)',
      1: 'var(--elevation-1)', // dropdowns
      2: 'var(--elevation-2)', // modal, toast
      3: 'var(--elevation-3)', // rare — top-level overlays
    },

    extend: {
      maxWidth: {
        // ~65–70 characters of Georgia at 17–18px. Applied to the body-copy
        // container, never to the page frame, so it survives 200% zoom.
        reading: 'var(--measure-reading)',
        field: '24rem', // the .field max-width from tokens.css
        modal: '28rem',
        toast: '24rem',
      },
      letterSpacing: {
        rubric: '0.04em', // the Scripture-reference mark
        badge: '0.03em',
      },
    },
  },

  plugins: [],
}
