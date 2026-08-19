import { cx } from '../../utils/cx'

/**
 * EmptyState — nothing here yet, and here's what to do about it.
 *
 * The `action` is not optional in spirit: an empty state that only says "no
 * results" leaves the reader stuck. Every use of this should offer a way out —
 * clear the filters, browse the archive, write the first draft.
 */
export default function EmptyState({ title, children, action, className }) {
  return (
    <div
      className={cx(
        'flex flex-col items-center rounded-md border border-border bg-surface px-5 py-8 text-center',
        className
      )}
    >
      <h2 className="font-serif text-h3 text-ink lg:text-h3-lg">{title}</h2>
      {children && (
        <p className="mt-3 max-w-reading font-sans text-ui-base text-ink-secondary">{children}</p>
      )}
      {action && <div className="mt-5 flex flex-wrap justify-center gap-3">{action}</div>}
    </div>
  )
}
