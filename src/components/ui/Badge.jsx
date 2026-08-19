import { cx } from '../../utils/cx'

/**
 * Badge — a small uppercase label for a category or attribute
 * ("Devotional", "Featured", "New").
 *
 * Not to be confused with StatusPill: a badge describes what something IS,
 * a pill describes where something is in the editorial workflow.
 */

const tones = {
  neutral: 'bg-ink-tint text-ink-secondary',
  accent: 'bg-accent-tint text-accent',
  success: 'bg-success-tint text-success',
  warning: 'bg-warning-tint text-warning',
  danger: 'bg-danger-tint text-danger',
}

export default function Badge({ tone = 'neutral', className, children }) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full px-3 py-1',
        'font-sans text-ui-xs font-semibold uppercase tracking-badge',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  )
}
