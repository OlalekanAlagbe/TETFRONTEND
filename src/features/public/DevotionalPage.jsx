import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageShell from '../../components/layout/PageShell'
import Button from '../../components/ui/Button'
import Notice from '../../components/ui/Notice'
import ScriptureRef, { ScriptureBlock } from '../../components/ui/ScriptureRef'
import BookmarkButton from './components/BookmarkButton'
import { ArticleSkeleton } from './components/Skeletons'
import { useMockFetch } from '../../hooks/useMockFetch'
import { useRecordRead } from '../../hooks/useRecordRead'
import { getDevotionalByDate, devotionalsByDate } from '../../data/devotionals'
import { allContent } from '../../data/library'
import { authorName } from '../../data/authors'
import { TODAY, toDateKey, formatDateWithWeekday } from '../../data/appDate'

/**
 * Daily devotional (SCR-PUB-04).
 *
 * One page serves both "today" (/devotionals/today) and any archive date
 * (/devotionals/2026-08-12), because they're the same screen with a different
 * date — the design treats them that way too.
 *
 * States: idle, nothing scheduled for that date, marked read, not marked read.
 */
export default function DevotionalPage() {
  const { date } = useParams()
  const dateKey = !date || date === 'today' ? toDateKey(TODAY) : date

  const { data: devotional, loading } = useMockFetch(
    () => getDevotionalByDate(dateKey),
    [dateKey]
  )

  const [markedRead, setMarkedRead] = useState(false)

  const libraryItem = devotional
    ? allContent().find((item) => item.path === `/devotionals/${devotional.date}`)
    : null

  useRecordRead(libraryItem)

  const isFuture = dateKey > toDateKey(TODAY)
  const neighbours = adjacentDevotionals(dateKey)

  if (loading) {
    return (
      <PageShell width="reading">
        <ArticleSkeleton />
      </PageShell>
    )
  }

  return (
    <PageShell
      width="reading"
      breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Devotionals', to: '/devotionals' },
        { label: formatDateWithWeekday(dateKey) },
      ]}
    >
      {!devotional ? (
        <Notice
          tone="info"
          title={isFuture ? "Future dates aren't available yet" : 'Nothing scheduled for this day'}
          action={
            <Button to="/devotionals" variant="secondary" size="sm">
              Browse the archive
            </Button>
          }
        >
          {isFuture
            ? "Devotionals for this date haven't been published. Check back closer to the day."
            : 'The editorial team publishes devotionals in batches — browse the archive while you wait.'}
        </Notice>
      ) : (
        <article>
          <p className="font-sans text-ui-sm text-ink-secondary">
            {formatDateWithWeekday(devotional.date)}
          </p>
          <h1 className="mt-2 font-serif text-h1 text-ink lg:text-h1-lg">{devotional.title}</h1>
          <p className="mt-2 font-serif text-caption italic text-ink-secondary">
            {authorName(devotional.author)} · {devotional.readingTime} min read
          </p>

          <div className="mt-4">
            <ScriptureRef
              reference={devotional.reference}
              translation={devotional.translation}
            />
          </div>

          <ScriptureBlock>"{devotional.passage}"</ScriptureBlock>

          <div className="prose-reading">
            <p>{devotional.reflection}</p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {markedRead ? (
              <p className="font-sans text-ui-base font-semibold text-success">Marked as read ✓</p>
            ) : (
              <Button onClick={() => setMarkedRead(true)}>Mark as read</Button>
            )}
            {libraryItem && <BookmarkButton item={libraryItem} />}
          </div>
        </article>
      )}

      <nav className="mt-8 flex justify-between border-t border-border pt-5 font-sans text-ui-sm">
        {neighbours.previous ? (
          <Link to={`/devotionals/${neighbours.previous.date}`} className="text-accent hover:underline">
            ← {neighbours.previous.title}
          </Link>
        ) : (
          <span className="text-ink-secondary">Start of the archive</span>
        )}
        {neighbours.next ? (
          <Link to={`/devotionals/${neighbours.next.date}`} className="text-accent hover:underline">
            {neighbours.next.title} →
          </Link>
        ) : (
          <span className="text-ink-secondary">Most recent</span>
        )}
      </nav>
    </PageShell>
  )
}

/** The devotionals either side of this date, skipping the gaps. */
function adjacentDevotionals(dateKey) {
  const ordered = devotionalsByDate() // newest first
  return {
    next: [...ordered].reverse().find((item) => item.date > dateKey),
    previous: ordered.find((item) => item.date < dateKey),
  }
}
