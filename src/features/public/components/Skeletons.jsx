/**
 * Loading placeholders (GS-01).
 *
 * They mirror the shape of what's coming — a list skeleton looks like rows, an
 * article skeleton looks like a headline over paragraphs — so the page doesn't
 * jump when the content arrives.
 *
 * aria-hidden plus a visually-hidden "Loading" line: a screen reader gets one
 * clear announcement instead of a dozen meaningless empty boxes.
 */

export function ListSkeleton({ rows = 4 }) {
  return (
    <div>
      <span className="sr-only" role="status">
        Loading
      </span>
      <div aria-hidden="true">
        {Array.from({ length: rows }).map((_, index) => (
          <div key={index} className="flex gap-4 border-b border-border py-4">
            <span className="skeleton h-8 w-8 flex-none" />
            <span className="flex-1">
              <span className="skeleton mb-2 block h-3 w-[30%]" />
              <span className="skeleton mb-2 block h-3 w-[85%]" />
              <span className="skeleton block h-3 w-[55%]" />
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ArticleSkeleton() {
  return (
    <div>
      <span className="sr-only" role="status">
        Loading
      </span>
      <div aria-hidden="true" className="max-w-reading">
        <span className="skeleton mb-4 block h-6 w-[60%]" />
        {['100%', '100%', '90%', '70%', '100%', '85%'].map((width, index) => (
          <span key={index} className="skeleton mb-2 block h-3" style={{ width }} />
        ))}
      </div>
    </div>
  )
}
