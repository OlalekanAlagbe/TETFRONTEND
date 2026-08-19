import { useId } from 'react'
import { cx } from '../../utils/cx'

/**
 * Input — a complete labelled text field: label, optional hint, the control,
 * and an error message.
 *
 * The error is always TEXT, never a red border on its own. That is a design
 * system rule (colour is never the only carrier of meaning), so the component
 * makes it impossible to get wrong: pass `error` and you get both.
 *
 * Props:
 *   label   visible label text (required — a field without one is a bug)
 *   hint    helper text under the label
 *   error   string; presence of it puts the field in the invalid state
 *   valid   green outline for a field that has been checked and passed
 *   as      'input' (default) | 'textarea'
 */
export default function Input({
  label,
  hint,
  error,
  valid = false,
  as = 'input',
  className,
  id,
  ...props
}) {
  const generatedId = useId()
  const fieldId = id || generatedId
  const hintId = `${fieldId}-hint`
  const errorId = `${fieldId}-error`
  const Control = as

  return (
    <div className={cx('flex max-w-field flex-col gap-2', className)}>
      <label htmlFor={fieldId} className="font-sans text-ui-sm font-semibold text-ink">
        {label}
      </label>

      {hint && (
        <p id={hintId} className="font-sans text-ui-sm font-normal text-ink-secondary">
          {hint}
        </p>
      )}

      <Control
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={cx(hint && hintId, error && errorId) || undefined}
        className={cx(
          'rounded-sm border bg-surface px-4 py-3 font-sans text-ui-base text-ink',
          'placeholder:text-ink-secondary',
          'focus-visible:border-accent',
          'disabled:cursor-not-allowed disabled:bg-ink-tint disabled:text-ink-secondary',
          error ? 'border-md border-danger' : valid ? 'border-success' : 'border-border-strong',
          as === 'textarea' && 'min-h-[8rem] resize-y'
        )}
        {...props}
      />

      {error && (
        <p id={errorId} className="flex items-start gap-2 font-sans text-ui-sm font-normal text-danger">
          <span aria-hidden="true" className="flex-none">
            ⚠
          </span>
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}
