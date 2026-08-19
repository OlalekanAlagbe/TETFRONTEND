import { cx } from '../../utils/cx'

/**
 * Tabs — an in-page switcher (Drafts / In review / Published / Archived).
 *
 * Controlled by the caller: `items` is `[{ id, label, disabled }]`, `active` is
 * an id, and `onChange` gets the new id. The tab panel is whatever the caller
 * renders underneath — this component only owns the strip.
 *
 * These are buttons, not links. Use react-router <NavLink> instead when the
 * choice should change the URL and be shareable.
 */
export default function Tabs({ items, active, onChange, className }) {
  return (
    <div className={cx('flex gap-5 overflow-x-auto border-b border-border', className)} role="tablist">
      {items.map((item) => {
        const isActive = item.id === active
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            disabled={item.disabled}
            onClick={() => onChange(item.id)}
            className={cx(
              'whitespace-nowrap border-b-lg px-1 py-3 font-sans text-ui-base font-semibold',
              // -1px pulls the active underline over the container's own border
              '-mb-px',
              isActive
                ? 'border-accent text-ink'
                : item.disabled
                  ? 'cursor-not-allowed border-transparent text-border-strong'
                  : 'border-transparent text-ink-secondary hover:text-ink'
            )}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
