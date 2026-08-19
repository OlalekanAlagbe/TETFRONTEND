import { cx } from '../../utils/cx'

/**
 * Pagination — previous / numbered pages / next.
 *
 * Purely controlled: it renders the page you tell it to and calls back when a
 * page is chosen. Whoever owns the list owns the page number.
 *
 * For long lists it collapses the middle into an ellipsis so the control never
 * outgrows a phone screen.
 */
export default function Pagination({ page, pageCount, onChange, className }) {
  if (pageCount <= 1) return null

  const pages = visiblePages(page, pageCount)

  return (
    <nav aria-label="Pagination" className={cx('flex items-center gap-2 font-sans text-ui-sm font-semibold', className)}>
      <PageButton disabled={page === 1} onClick={() => onChange(page - 1)} label="Previous page">
        ‹
      </PageButton>

      {pages.map((entry, index) =>
        entry === 'gap' ? (
          <span key={`gap-${index}`} className="px-1 text-ink-secondary" aria-hidden="true">
            …
          </span>
        ) : (
          <PageButton
            key={entry}
            current={entry === page}
            onClick={() => onChange(entry)}
            label={`Page ${entry}`}
          >
            {entry}
          </PageButton>
        )
      )}

      <PageButton disabled={page === pageCount} onClick={() => onChange(page + 1)} label="Next page">
        ›
      </PageButton>
    </nav>
  )
}

function PageButton({ current = false, disabled = false, onClick, label, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-current={current ? 'page' : undefined}
      className={cx(
        'inline-flex h-6 min-w-6 items-center justify-center rounded-sm px-2',
        current
          ? 'bg-accent text-accent-fill-text'
          : disabled
            ? 'cursor-not-allowed text-border-strong'
            : 'text-ink hover:bg-ink-tint'
      )}
    >
      {children}
    </button>
  )
}

/** [1, 2, 3, 'gap', 12] — first, last, and a window around the current page. */
function visiblePages(page, pageCount) {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1)

  const pages = new Set([1, pageCount, page, page - 1, page + 1])
  const sorted = [...pages].filter((n) => n >= 1 && n <= pageCount).sort((a, b) => a - b)

  const result = []
  sorted.forEach((n, index) => {
    if (index > 0 && n - sorted[index - 1] > 1) result.push('gap')
    result.push(n)
  })
  return result
}
