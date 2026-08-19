import { Link } from 'react-router-dom'
import { cx } from '../../utils/cx'

/**
 * Card — a bordered surface. No shadow by default: in this system cards sit
 * flush with a border because shadows read as "app chrome" and borders read as
 * "a page". Elevation is reserved for things genuinely floating (modals, toasts).
 *
 * Props:
 *   to        makes the whole card a link, and turns on the hover affordance
 *   selected  the accent outline used for a chosen option (e.g. a giving amount)
 */
export default function Card({ to, selected = false, className, children, ...props }) {
  const classes = cx(
    'block rounded-md border bg-surface p-5 no-underline',
    selected ? 'border-md border-accent' : 'border-border',
    to && 'hover:border-border-strong hover:shadow-1',
    className
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}
