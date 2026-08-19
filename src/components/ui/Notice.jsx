import { cx } from '../../utils/cx'

/**
 * Notice — an inline banner explaining the state of the page you're on
 * ("You're offline", "This article is archived", "No devotional scheduled today").
 *
 * Different from Toast: a toast reports the result of something you just did
 * and goes away; a notice describes a condition and stays until it isn't true.
 * These appear on most screens in the canvases, which is why it's in the shared
 * library rather than inside one feature folder.
 */

const tones = {
  info: { frame: 'border-accent bg-accent-tint', icon: 'ⓘ' },
  warning: { frame: 'border-warning bg-warning-tint', icon: '▲' },
  danger: { frame: 'border-danger bg-danger-tint', icon: '⚠' },
}

export default function Notice({ tone = 'info', title, children, action, className }) {
  const config = tones[tone]

  return (
    <div
      className={cx(
        'flex gap-3 rounded-md border p-4 text-left',
        config.frame,
        className
      )}
    >
      <span aria-hidden="true" className="flex-none">
        {config.icon}
      </span>
      <div className="flex-1">
        {title && (
          <strong className="block font-sans text-ui-base font-semibold text-ink">{title}</strong>
        )}
        {children && <p className="font-sans text-ui-sm font-normal text-ink">{children}</p>}
        {action && <div className="mt-3">{action}</div>}
      </div>
    </div>
  )
}
