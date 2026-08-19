import { Link } from 'react-router-dom'
import EmptyState from '../../components/layout/EmptyState'
import Avatar from '../../components/ui/Avatar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useAuth } from '../../context/AuthContext'
import { useReader } from '../../context/ReaderContext'
import { getPlan } from '../../data/readingPlans'
import { relativeTime } from '../../data/appDate'
import { roleLabels } from '../../data/users'

/**
 * Account overview (SCR-ACC-01) — idle and "no activity yet".
 *
 * The activity feed is assembled from the three things the reader actually
 * does: bookmarking, reading, and completing plan days. There's no separate
 * activity log to keep in sync, so the feed can't disagree with the rest of
 * the account.
 */
export default function AccountOverviewPage() {
  const { user } = useAuth()
  const { bookmarks, history, enrolments } = useReader()

  const activity = buildActivity({ bookmarks, history, enrolments }).slice(0, 6)

  return (
    <div>
      <header className="mb-6 flex items-center gap-4">
        <Avatar name={user.name} size="lg" />
        <div>
          <h1 className="font-serif text-h2 text-ink lg:text-h2-lg">{user.name}</h1>
          <p className="font-serif text-caption italic text-ink-secondary">
            {roleLabels[user.role]} · {user.email}
          </p>
        </div>
      </header>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Bookmarks" value={bookmarks.length} to="/account/bookmarks" />
        <StatCard label="Items read" value={history.length} to="/account/history" />
        <StatCard label="Active plans" value={enrolments.filter((e) => e.status === 'active').length} to="/account/plans" />
      </div>

      <h2 className="mb-3 font-sans text-ui-md text-ink">Recent activity</h2>

      {activity.length === 0 ? (
        <EmptyState title="No activity yet" action={<Button to="/articles">Browse articles</Button>}>
          Bookmark an article or start a reading plan to see your activity here.
        </EmptyState>
      ) : (
        <ul className="border-t border-border">
          {activity.map((entry) => (
            <li key={entry.key} className="border-b border-border py-3">
              <Link to={entry.to} className="block no-underline hover:underline">
                <span className="font-sans text-ui-base text-ink">{entry.label}</span>
              </Link>
              <span className="font-serif text-caption italic text-ink-secondary">
                {relativeTime(entry.at)}
              </span>
            </li>
          ))}
        </ul>
      )}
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

/** Merge the three sources into one time-ordered feed. */
function buildActivity({ bookmarks, history, enrolments }) {
  const entries = [
    ...bookmarks.map((bookmark) => ({
      key: `bookmark-${bookmark.path}`,
      label: `Bookmarked "${bookmark.title}"`,
      at: bookmark.savedAt,
      to: bookmark.path,
    })),
    ...history.map((item) => ({
      key: `read-${item.path}`,
      label: `Read "${item.title}"`,
      at: item.readAt,
      to: item.path,
    })),
    ...enrolments.map((enrolment) => {
      const plan = getPlan(enrolment.planSlug)
      const lastDay = enrolment.completedDays.at(-1)
      return {
        key: `plan-${enrolment.planSlug}`,
        label: lastDay
          ? `Completed Day ${lastDay} of ${plan?.title}`
          : `Enrolled in ${plan?.title}`,
        at: `${enrolment.enrolledAt}T08:00:00`,
        to: `/account/plans/${enrolment.planSlug}`,
      }
    }),
  ]

  return entries.sort((a, b) => b.at.localeCompare(a.at))
}
