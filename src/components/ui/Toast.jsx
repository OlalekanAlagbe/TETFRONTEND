import { cx } from '../../utils/cx'

/**
 * Toast — a transient confirmation or failure message.
 *
 * Presentational only: it renders where you put it and closes when you tell it
 * to. There's no ToastProvider yet because nothing needs one yet — the first
 * module that has to fire a toast from two places will be the moment to add it.
 *
 * The tone is carried by the left rule AND by an icon AND by the title text,
 * so a reader who can't distinguish the colours still gets the message.
 */

const tones = {
  success: { rule: 'border-l-success', icon: '✓' },
  error: { rule: 'border-l-danger', icon: '⚠' },
  warning: { rule: 'border-l-warning', icon: '△' },
  info: { rule: 'border-l-accent', icon: 'ⓘ' },
}

export default function Toast({ tone = 'info', title, children, onClose, className }) {
  const config = tones[tone]

  return (
    <div
      // 'status' announces politely; an error interrupts, which is what an
      // assertive live region is for.
      role={tone === 'error' ? 'alert' : 'status'}
      className={cx(
        'flex max-w-toast items-start gap-3 rounded-md border border-border border-l-lg bg-surface',
        'px-5 py-4 font-sans text-ui-base text-ink shadow-2',
        config.rule,
        className
      )}
    >
      <span aria-hidden="true" className="flex-none">
        {config.icon}
      </span>
      <div className="flex-1">
        {title && <strong className="block font-semibold">{title}</strong>}
        <span className="text-ink-secondary">{children}</span>
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss"
          className="flex-none text-ink-secondary hover:text-ink"
        >
          ✕
        </button>
      )}
    </div>
  )
}
