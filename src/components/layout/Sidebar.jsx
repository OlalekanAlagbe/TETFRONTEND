import { NavLink } from 'react-router-dom'
import { cx } from '../../utils/cx'

/**
 * Sidebar — left-hand navigation for the "desk job" surfaces: authoring,
 * editorial, moderation, admin. Those users are on a laptop with a task list,
 * not reading on a phone, which is why they get a persistent nav and the public
 * surface doesn't.
 *
 * `items` is `[{ label, to, count }]`. `count` is the queue length badge —
 * "Review queue 12" — which is the whole reason these screens exist.
 */
export default function Sidebar({ title, items, className }) {
  return (
    <nav
      aria-label={title}
      className={cx('w-full shrink-0 border-border lg:w-[15rem] lg:border-r lg:pr-5', className)}
    >
      {title && (
        <h2 className="mb-3 font-sans text-ui-xs font-semibold uppercase tracking-badge text-ink-secondary">
          {title}
        </h2>
      )}
      <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
        {items.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cx(
                  'flex items-center justify-between gap-3 whitespace-nowrap rounded-sm px-3 py-2',
                  'font-sans text-ui-base no-underline',
                  isActive
                    ? 'bg-accent-tint font-semibold text-accent'
                    : 'text-ink hover:bg-ink-tint'
                )
              }
            >
              <span>{item.label}</span>
              {item.count != null && (
                <span className="font-sans text-ui-xs font-semibold text-ink-secondary">
                  {item.count}
                </span>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
