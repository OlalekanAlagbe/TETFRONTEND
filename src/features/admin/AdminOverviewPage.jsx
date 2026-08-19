import { Link } from 'react-router-dom'
import Card from '../../components/ui/Card'
import Notice from '../../components/ui/Notice'
import Badge from '../../components/ui/Badge'
import { useAdmin } from '../../context/AdminContext'
import { useWorkflow } from '../../context/WorkflowContext'
import { useComments } from '../../context/CommentsContext'
import { roleLabels } from '../../data/users'
import { relativeTime } from '../../data/appDate'
import { buildAuditLog } from './auditLog'

/**
 * Admin overview (SCR-ADM-01) — health indicators and what's happening.
 *
 * The "health" numbers here are the ones an administrator can act on: work
 * piling up in a queue, accounts that can't get in, features switched off.
 * Server uptime and error rates would be real indicators too, but a
 * frontend-only prototype has nothing honest to say about them, so they're
 * absent rather than invented.
 */
export default function AdminOverviewPage() {
  const { users, flags, maintenance, adminLog, adminCount } = useAdmin()
  const { items, byStatus } = useWorkflow()
  const { queue, reports, bans } = useComments()

  const log = buildAuditLog({
    submissions: items,
    comments: [],
    bans,
    adminLog,
  }).slice(0, 6)

  const disabledFlags = flags.filter((flag) => !flag.enabled)
  const openReports = reports.filter((report) => report.status === 'open')

  return (
    <div>
      <h1 className="font-serif text-h2 text-ink lg:text-h2-lg">Administration</h1>
      <p className="mt-1 font-serif text-caption italic text-ink-secondary">
        {users.length} accounts · {adminCount} administrator{adminCount === 1 ? '' : 's'}
      </p>

      {maintenance && (
        <Notice tone="warning" title="Maintenance mode is ON" className="mt-5">
          Readers see a holding page. Administrators can still browse the site normally.
        </Notice>
      )}

      {adminCount === 1 && (
        <Notice tone="warning" title="Only one administrator" className="mt-4">
          If this account is lost, nobody can administer the site. Promote a second administrator.
        </Notice>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Awaiting review" value={byStatus('review').length} to="/editorial/queue" />
        <StatCard label="Comments in queue" value={queue().length} to="/moderation" />
        <StatCard label="Open reports" value={openReports.length} to="/moderation/reports" />
        <StatCard label="Suspended accounts" value={bans.length} to="/moderation/bans" />
      </div>

      {disabledFlags.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 font-sans text-ui-md text-ink">Features currently off</h2>
          <ul className="flex flex-wrap gap-2">
            {disabledFlags.map((flag) => (
              <li key={flag.id}>
                <Badge tone="warning">{flag.label}</Badge>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-8">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-sans text-ui-md text-ink">Recent activity</h2>
          <Link to="/admin/audit" className="font-sans text-ui-sm text-accent hover:underline">
            Full audit log
          </Link>
        </div>
        <ul className="border-t border-border">
          {log.map((entry, index) => (
            <li key={`${entry.at}-${index}`} className="border-b border-border py-3">
              <p className="font-sans text-ui-base text-ink">
                {entry.action} — {entry.target}
              </p>
              <p className="font-serif text-caption italic text-ink-secondary">
                {relativeTime(entry.at)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 font-sans text-ui-md text-ink">Accounts by role</h2>
        <ul className="flex flex-wrap gap-3">
          {Object.entries(roleLabels).map(([role, label]) => (
            <li key={role} className="rounded-md border border-border bg-surface px-4 py-3">
              <span className="block font-serif text-h4 text-ink">
                {users.filter((user) => user.role === role).length}
              </span>
              <span className="font-sans text-ui-sm text-ink-secondary">{label}</span>
            </li>
          ))}
        </ul>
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
