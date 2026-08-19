import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Notice from '../../components/ui/Notice'
import { useWorkflow } from '../../context/WorkflowContext'
import { devotionals } from '../../data/devotionals'
import { TODAY, toDateKey, formatDate } from '../../data/appDate'
import { cx } from '../../utils/cx'

/**
 * Editorial calendar (SCR-EDT-08) — month view, with the gap warnings that make
 * it worth looking at.
 *
 * Two things share the grid: scheduled articles and daily devotionals. They're
 * different problems — a day with no article is normal, a day with no
 * devotional is a hole in a daily commitment — so only the devotional gaps are
 * flagged, and only from today forward. Complaining about last Tuesday helps
 * nobody.
 */
export default function EditorialCalendarPage() {
  const { byStatus } = useWorkflow()
  const [month, setMonth] = useState(() => new Date(TODAY.getFullYear(), TODAY.getMonth(), 1))

  const scheduled = byStatus('scheduled')
  const monthLabel = month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })

  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  // Monday-first grid: JS getDay() is Sunday-first, so shift by one.
  const leadingBlanks = (new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7

  const days = Array.from({ length: daysInMonth }, (_, index) => {
    const dayNumber = index + 1
    const key = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}-${String(dayNumber).padStart(2, '0')}`
    return {
      dayNumber,
      key,
      isToday: key === toDateKey(TODAY),
      isFuture: key >= toDateKey(TODAY),
      devotional: devotionals.find((entry) => entry.date === key),
      articles: scheduled.filter((item) => item.scheduledFor === key),
    }
  })

  const futureGaps = days.filter((day) => day.isFuture && !day.devotional)

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-h2 text-ink lg:text-h2-lg">Editorial calendar</h1>
        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
          >
            ←
          </Button>
          <span className="font-sans text-ui-md text-ink">{monthLabel}</span>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
          >
            →
          </Button>
        </div>
      </div>

      {futureGaps.length > 0 && (
        <Notice
          tone="warning"
          title={`${futureGaps.length} day${futureGaps.length === 1 ? '' : 's'} without a devotional`}
          className="mb-5"
        >
          Days from today onward with nothing in the daily slot:{' '}
          {futureGaps
            .slice(0, 6)
            .map((day) => day.dayNumber)
            .join(', ')}
          {futureGaps.length > 6 && ` and ${futureGaps.length - 6} more`}.
        </Notice>
      )}

      <div className="mb-2 grid grid-cols-7 gap-2">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label) => (
          <div key={label} className="font-sans text-ui-xs uppercase tracking-badge text-ink-secondary">
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: leadingBlanks }).map((_, index) => (
          <div key={`blank-${index}`} />
        ))}

        {days.map((day) => (
          <div
            key={day.key}
            className={cx(
              'min-h-[5rem] rounded-sm border p-2',
              day.isToday ? 'border-md border-accent' : 'border-border',
              day.isFuture && !day.devotional && 'bg-warning-tint'
            )}
          >
            <p className="font-sans text-ui-xs font-semibold text-ink-secondary">{day.dayNumber}</p>

            {day.devotional && (
              <p className="mt-1 font-sans text-ui-xs text-ink" title={day.devotional.title}>
                <Link
                  to={`/devotionals/${day.key}`}
                  className="text-ink no-underline hover:underline"
                >
                  {day.devotional.title}
                </Link>
              </p>
            )}

            {day.articles.map((article) => (
              <p key={article.id} className="mt-1">
                <Link
                  to={`/editorial/review/${article.id}`}
                  className="font-sans text-ui-xs text-accent no-underline hover:underline"
                >
                  {article.title}
                </Link>
              </p>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-4 font-sans text-ui-sm text-ink-secondary">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-3 rounded-sm bg-warning-tint" />
          No devotional scheduled
        </span>
        <span className="flex items-center gap-2">
          <Badge tone="accent">Blue</Badge> scheduled article
        </span>
        <span>Today is {formatDate(toDateKey(TODAY))}</span>
      </div>
    </div>
  )
}
