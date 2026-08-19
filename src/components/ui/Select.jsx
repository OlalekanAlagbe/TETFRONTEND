import { useId } from 'react'
import { cx } from '../../utils/cx'

/**
 * Select — a labelled native <select>.
 *
 * Native on purpose: on the mid-range Android devices this platform is built
 * for, the OS picker is faster, more accessible, and cheaper than any custom
 * dropdown we could write. The design system's "open" state is the OS picker.
 *
 * Options are `[{ value, label }]`, or plain strings for the simple case.
 */
export default function Select({ label, hint, error, options = [], className, id, ...props }) {
  const generatedId = useId()
  const fieldId = id || generatedId
  const errorId = `${fieldId}-error`

  return (
    <div className={cx('flex max-w-field flex-col gap-2', className)}>
      <label htmlFor={fieldId} className="font-sans text-ui-sm font-semibold text-ink">
        {label}
      </label>

      {hint && <p className="font-sans text-ui-sm font-normal text-ink-secondary">{hint}</p>}

      <select
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cx(
          'rounded-sm border bg-surface px-4 py-3 font-sans text-ui-base text-ink',
          'focus-visible:border-accent',
          'disabled:cursor-not-allowed disabled:bg-ink-tint disabled:text-ink-secondary',
          error ? 'border-md border-danger' : 'border-border-strong'
        )}
        {...props}
      >
        {options.map((option) => {
          const value = typeof option === 'string' ? option : option.value
          const optionLabel = typeof option === 'string' ? option : option.label
          return (
            <option key={value} value={value}>
              {optionLabel}
            </option>
          )
        })}
      </select>

      {error && (
        <p id={errorId} className="flex items-start gap-2 font-sans text-ui-sm text-danger">
          <span aria-hidden="true">⚠</span>
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}
