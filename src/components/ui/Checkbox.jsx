import { useEffect, useRef } from 'react'
import { cx } from '../../utils/cx'

/**
 * Checkbox — a real <input type="checkbox">, restyled.
 *
 * The input keeps all its native behaviour (keyboard, screen readers, form
 * semantics) and is made invisible with `appearance-none`; the box itself is
 * that input's own border/background, and the tick sits on top as a sibling
 * revealed by Tailwind's `peer-checked:` variant. The static canvas faked this
 * with a decorative <span>; here the thing you click is the real control.
 *
 * `indeterminate` is a DOM property, not an HTML attribute, so React can't set
 * it in JSX — it has to go through a ref. That's the one odd line below.
 */
export default function Checkbox({ label, indeterminate = false, disabled, className, ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate
  }, [indeterminate])

  return (
    <label
      className={cx(
        'flex items-center gap-3 font-sans text-ui-base text-ink',
        disabled ? 'cursor-not-allowed text-ink-secondary' : 'cursor-pointer',
        className
      )}
    >
      <span className="relative inline-flex h-[1.125rem] w-[1.125rem] flex-none items-center justify-center">
        <input
          ref={ref}
          type="checkbox"
          disabled={disabled}
          className={cx(
            'peer absolute inset-0 h-full w-full appearance-none rounded-sm',
            'border-md border-border-strong bg-surface',
            'checked:border-accent checked:bg-accent',
            'indeterminate:border-accent indeterminate:bg-accent',
            'disabled:cursor-not-allowed disabled:border-border disabled:bg-ink-tint'
          )}
          {...props}
        />
        {/* Tick and dash: hidden until the peer input says otherwise. */}
        <span
          aria-hidden="true"
          className="pointer-events-none relative hidden text-[0.7rem] leading-none text-accent-fill-text peer-checked:block"
        >
          ✓
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none relative hidden h-px w-[0.6rem] bg-accent-fill-text peer-indeterminate:block"
        />
      </span>
      <span>{label}</span>
    </label>
  )
}
