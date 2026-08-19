import { Link } from 'react-router-dom'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Notice from '../../components/ui/Notice'
import StatusPill from '../../components/ui/StatusPill'
import EmptyState from '../../components/layout/EmptyState'
import { useAuth } from '../../context/AuthContext'
import { useWorkflow } from '../../context/WorkflowContext'
import { authorName } from '../../data/authors'
import { devotionals } from '../../data/devotionals'
import { TODAY, toDateKey, relativeTime, formatDate } from '../../data/appDate'
import { daysWaiting, isOverdue } from './editorialRules'

/**
 * Editorial dashboard (SCR-EDT-01) — outstanding actions, queue depth, and the
 * system-health warnings that matter to a publishing schedule.
 *
 * The devotional-runway warning is the one worth having. A daily devotional
 * with nothing scheduled past Thursday is a problem you want to hear about on
 * Monday, not on Thursday — so the dashboard counts consecutive days of
 * scheduled devotionals ahead of today and complains under fourteen (FR-DEV-009).
 */
export default function EditorialDashboardPage() {
  const { user } = useAuth()
  const { byStatus, items } = useWorkflow()

  const inReview = byStatus('review')
  const overdue = inReview.filter(isOverdue)
  const scheduled = byStatus('scheduled')
  const assignedToMe = inReview.filter((item) => item.assignedTo === user.authorSlug)
  const unassigned = inReview.filter((item) => !item.assignedTo)

  const runway = devotionalRunway()

  return (
    <div>
      <h1 className="font-serif text-h2 text-ink lg:text-h2-lg">Editorial dashboard</h1>
      <p className="mt-1 font-serif text-caption italic text-ink-secondary">
        {formatDate(toDateKey(TODAY))} · signed in as {user.name}
      </p>

      {overdue.length > 0 && (
        <Notice
          tone="warning"
          title={`${overdue.length} submission${overdue.length === 1 ? '' : 's'} past the review commitment`}
          className="mt-5"
          action={
            <Button size="sm" to="/editorial/queue">
              Open the queue
            </Button>
          }
        >
          Contributors are told to expect a decision within three working days.
        </Notice>
      )}

      {runway < 14 && (
        <Notice tone="warning" title="Devotional calendar is running low" className="mt-4">
          Only {runway} day{runway === 1 ? '' : 's'} of devotionals are scheduled ahead. The daily
          slot goes empty on {formatDate(runwayEndDate())} unless more are published.
        </Notice>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Awaiting review" value={inReview.length} to="/editorial/queue" />
        <StatCard label="Assigned to you" value={assignedToMe.length} to="/editorial/queue" />
        <StatCard label="Scheduled" value={scheduled.length} to="/editorial/calendar" />
      </div>

      <section className="mt-8">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-sans text-ui-md text-ink">Oldest in the queue</h2>
          <Link to="/editorial/queue" className="font-sans text-ui-sm text-accent hover:underline">
            All {inReview.length}
          </Link>
        </div>

        {inReview.length === 0 ? (
          <EmptyState title="Nothing waiting for review" action={<Button to="/editorial/content">Browse all content</Button>}>
            New submissions will appear here as contributors send them.
          </EmptyState>
        ) : (
          <ul className="border-t border-border">
            {[...inReview]
              .sort((a, b) => a.submittedAt.localeCompare(b.submittedAt))
              .slice(0, 4)
              .map((item) => (
                <li key={item.id} className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border py-3">
                  <Link
                    to={`/editorial/review/${item.id}`}
                    className="min-w-0 flex-1 font-sans text-ui-base font-semibold text-ink no-underline hover:underline"
                  >
                    {item.title}
                  </Link>
                  <span className="font-serif text-caption italic text-ink-secondary">
                    {authorName(item.author)} · {relativeTime(item.submittedAt)}
                  </span>
                  {isOverdue(item) && (
                    <span className="font-sans text-ui-xs font-semibold text-warning">
                      {daysWaiting(item)} days waiting
                    </span>
                  )}
                </li>
              ))}
          </ul>
        )}
      </section>

      {unassigned.length > 0 && (
        <p className="mt-4 font-sans text-ui-sm text-ink-secondary">
          {unassigned.length} of these {unassigned.length === 1 ? 'has' : 'have'} no reviewer yet.
        </p>
      )}

      <section className="mt-8">
        <h2 className="mb-3 font-sans text-ui-md text-ink">Publishing next</h2>
        {scheduled.length === 0 ? (
          <p className="font-serif text-caption italic text-ink-secondary">
            Nothing scheduled. Approved pieces publish immediately unless you give them a date.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {scheduled.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center gap-3">
                <StatusPill status="scheduled" />
                <Link
                  to={`/editorial/review/${item.id}`}
                  className="font-sans text-ui-base text-ink no-underline hover:underline"
                >
                  {item.title}
                </Link>
                <span className="font-serif text-caption italic text-ink-secondary">
                  {formatDate(item.scheduledFor)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

function StatCard({ label, value, to }) {
  return (
    <Card to={to}>
      <p className="font-serif text-h2 text-ink">{value}</p>
      <p className="mt-1 font-sans text-ui-sm text-ink-secondary">{label}</p>
    </Card>
  )
}

/** Consecutive days from today that have a devotional scheduled. */
function devotionalRunway() {
  let days = 0
  const cursor = new Date(TODAY)
  while (devotionals.some((entry) => entry.date === toDateKey(cursor))) {
    days += 1
    cursor.setDate(cursor.getDate() + 1)
  }
  return days
}

function runwayEndDate() {
  const end = new Date(TODAY)
  end.setDate(end.getDate() + devotionalRunway())
  return toDateKey(end)
}
