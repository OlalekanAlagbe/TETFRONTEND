import { cx } from '../../utils/cx'

/**
 * Radio — same construction as Checkbox (real input, styled with
 * `appearance-none`, marker revealed by `peer-checked:`), round instead of
 * square, and no indeterminate state.
 *
 * Radios only make sense in a group, so always pass the same `name` to every
 * option in the set — that's what makes the browser handle arrow-key
 * navigation and single-selection for you.
 */
export default function Radio({ label, disabled, className, ...props }) {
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
          type="radio"
          disabled={disabled}
          className={cx(
            'peer absolute inset-0 h-full w-full appearance-none rounded-full',
            'border-md border-border-strong bg-surface',
            'checked:border-accent checked:bg-accent',
            'disabled:cursor-not-allowed disabled:border-border disabled:bg-ink-tint'
          )}
          {...props}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none relative hidden h-2 w-2 rounded-full bg-accent-fill-text peer-checked:block"
        />
      </span>
      <span>{label}</span>
    </label>
  )
}
