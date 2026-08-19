import { cx } from '../../utils/cx'
import Breadcrumb from '../ui/Breadcrumb'

/**
 * PageShell — the standard page frame: optional breadcrumb, optional title row
 * with actions, then the page's own content.
 *
 * `width` picks the measure:
 *   'reading' — 40rem, the ~65–70 character column for anything you read
 *   'page'    — a normal content width for lists and dashboards
 *   'wide'    — full width, for tables and queues
 *
 * TopBar/Sidebar are NOT rendered here. Route layouts own those, because the
 * public surface and the desk-job surfaces frame their pages differently.
 */

const widths = {
  reading: 'max-w-reading',
  page: 'max-w-[64rem]',
  wide: 'max-w-[90rem]',
}

export default function PageShell({
  title,
  lede,
  breadcrumb,
  actions,
  width = 'page',
  className,
  children,
}) {
  return (
    <main className={cx('mx-auto w-full px-4 py-6 lg:px-6 lg:py-8', widths[width], className)}>
      {breadcrumb && <Breadcrumb items={breadcrumb} className="mb-4" />}

      {(title || actions) && (
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            {title && <h1 className="font-serif text-h1 text-ink lg:text-h1-lg">{title}</h1>}
            {lede && (
              <p className="mt-3 font-serif text-lede text-ink-secondary lg:text-lede-lg">{lede}</p>
            )}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
        </div>
      )}

      {children}
    </main>
  )
}
