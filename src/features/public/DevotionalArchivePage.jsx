import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageShell from '../../components/layout/PageShell'
import Button from '../../components/ui/Button'
import Notice from '../../components/ui/Notice'
import EmptyState from '../../components/layout/EmptyState'
import { devotionals } from '../../data/devotionals'
import { TODAY, toDateKey } from '../../data/appDate'
import { cx } from '../../utils/cx'

/**
 * Devotional archive, browsed by month (SCR-PUB-05).
 *
 * States, all driven by the fixture data rather than by flags: a month with
 * devotionals, a month with gaps (August 2026 is missing the 6th, 9th and
 * 14th), an empty month (step back to January), and a future month, which is
 * blocked because nothing has been published yet.
 */
export default function DevotionalArchivePage() {
  const [month, setMonth] = useState(() => new Date(TODAY.getFullYear(), TODAY.getMonth(), 1))

  const monthLabel = month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
  const isFutureMonth = month > new Date(TODAY.getFullYear(), TODAY.getMonth(), 1)

  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const days = Array.from({ length: daysInMonth }, (_, index) => {
    const dayNumber = index + 1
    const key = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}-${String(dayNumber).padStart(2, '0')}`
    return {
      dayNumber,
      key,
      devotional: devotionals.find((item) => item.date === key),
      isFuture: key > toDateKey(TODAY),
    }
  })

  const publishedCount = days.filter((day) => day.devotional).length
  const gapCount = days.filter((day) => !day.devotional && !day.isFuture).length

  function shiftMonth(offset) {
    setMonth(new Date(month.getFullYear(), month.getMonth() + offset, 1))
  }

  return (
    <PageShell title="Devotional archive" width="page">
      <div className="mb-5 flex items-center justify-between gap-4">
        <Button variant="secondary" size="sm" onClick={() => shiftMonth(-1)}>
          ← Previous month
        </Button>
        <h2 className="font-serif text-h3 text-ink lg:text-h3-lg">{monthLabel}</h2>
        <Button variant="secondary" size="sm" onClick={() => shiftMonth(1)}>
          Next month →
        </Button>
      </div>

      {isFutureMonth ? (
        <Notice tone="info" title="Future dates aren't available yet">
          Devotionals for this month haven't been published. Check back closer to the date.
        </Notice>
      ) : publishedCount === 0 ? (
        <EmptyState
          title="No devotionals this month"
          action={
            <Button onClick={() => setMonth(new Date(TODAY.getFullYear(), TODAY.getMonth(), 1))}>
              Go to this month
            </Button>
          }
        >
          GreatGod hadn't started publishing daily devotionals in {monthLabel}.
        </EmptyState>
      ) : (
        <>
          {gapCount > 0 && (
            <p className="mb-4 font-serif text-caption italic text-ink-secondary">
              {gapCount} {gapCount === 1 ? 'day' : 'days'} without a scheduled devotional
            </p>
          )}

          <ul className="grid grid-cols-7 gap-2">
            {days.map((day) => (
              <li key={day.key}>
                {day.devotional ? (
                  <Link
                    to={`/devotionals/${day.key}`}
                    title={day.devotional.title}
                    className="flex h-7 items-center justify-center rounded-sm border border-border-strong bg-surface font-sans text-ui-sm text-ink no-underline hover:border-accent hover:bg-accent-tint hover:text-accent"
                  >
                    {day.dayNumber}
                  </Link>
                ) : (
                  <span
                    className={cx(
                      'flex h-7 items-center justify-center rounded-sm font-sans text-ui-sm',
                      'border border-dashed border-border text-border-strong'
                    )}
                    title={day.isFuture ? 'Not yet published' : 'No devotional scheduled'}
                  >
                    {day.dayNumber}
                  </span>
                )}
              </li>
            ))}
          </ul>

          <ul className="mt-6 border-t border-border">
            {days
              .filter((day) => day.devotional)
              .map((day) => (
                <li key={day.key} className="border-b border-border">
                  <Link
                    to={`/devotionals/${day.key}`}
                    className="flex items-baseline gap-4 py-3 no-underline hover:bg-ink-tint"
                  >
                    <span className="w-6 flex-none font-sans text-ui-sm text-ink-secondary">
                      {day.dayNumber}
                    </span>
                    <span className="font-serif text-h4 text-ink">{day.devotional.title}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </>
      )}
    </PageShell>
  )
}
