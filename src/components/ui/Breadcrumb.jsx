import { Link } from 'react-router-dom'
import { cx } from '../../utils/cx'

/**
 * Breadcrumb — where you are in the hierarchy.
 *
 * `items` is `[{ label, to }]`. The last item is the current page: it renders
 * as text, not a link, and carries aria-current so assistive tech agrees.
 */
export default function Breadcrumb({ items, className }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cx('flex flex-wrap items-center gap-2 font-sans text-ui-sm text-ink-secondary', className)}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        return (
          <span key={item.label} className="flex items-center gap-2">
            {isLast || !item.to ? (
              <span aria-current={isLast ? 'page' : undefined} className="font-semibold text-ink">
                {item.label}
              </span>
            ) : (
              <Link to={item.to} className="text-accent no-underline hover:underline">
                {item.label}
              </Link>
            )}
            {!isLast && <span aria-hidden="true">/</span>}
          </span>
        )
      })}
    </nav>
  )
}
