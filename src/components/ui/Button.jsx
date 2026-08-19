import { Link } from 'react-router-dom'
import { cx } from '../../utils/cx'

/**
 * Button — the four variants and seven states from components.html.
 *
 * Hover, focus and pressed are CSS states (`hover:`, `focus-visible:`,
 * `active:`) rather than props, because in a real app the browser owns them.
 * The static canvases had to fake them with `.is-hover` classes; we don't.
 *
 * Props:
 *   variant  'primary' | 'secondary' | 'tertiary' | 'destructive'
 *   size     'md' | 'sm'
 *   loading  shows a spinner and blocks clicks
 *   error    the "action failed, try again" state
 *   to       renders a react-router <Link> instead of a <button>
 */

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md ' +
  'border font-sans font-semibold no-underline transition-colors ' +
  'disabled:cursor-not-allowed'

const sizes = {
  md: 'px-5 py-3 text-ui-base',
  sm: 'px-4 py-2 text-ui-sm',
}

const variants = {
  primary:
    'border-transparent bg-accent text-accent-fill-text hover:brightness-110 active:brightness-90',
  secondary:
    'border-border-strong bg-transparent text-accent hover:bg-accent-tint active:bg-accent-tint active:brightness-95',
  tertiary: 'border-transparent bg-transparent text-accent hover:bg-ink-tint',
  destructive:
    'border-transparent bg-danger text-danger-fill-text hover:brightness-110 active:brightness-90',
}

// Disabled and error override the variant's own colors entirely.
const disabledLook = 'border-transparent bg-ink-tint text-ink-secondary opacity-70'
const errorLook = 'border-danger bg-danger-tint text-danger'

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  error = false,
  disabled = false,
  to,
  className,
  children,
  ...props
}) {
  // Tertiary buttons sit tighter horizontally so they line up with body text.
  const sizeClasses = variant === 'tertiary' ? cx(sizes[size], 'px-2') : sizes[size]

  const classes = cx(
    base,
    sizeClasses,
    disabled ? disabledLook : error ? errorLook : variants[variant],
    className
  )

  const content = (
    <>
      {loading && <Spinner />}
      {children}
    </>
  )

  // A button that navigates is a link, not a button — same look, right semantics.
  if (to && !disabled && !loading) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  return (
    <button
      type="button"
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {content}
    </button>
  )
}

/** Inline spinner. `currentColor` means it works on every variant unchanged. */
function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="h-[1em] w-[1em] animate-spin rounded-full border-lg border-current border-t-transparent"
    />
  )
}
