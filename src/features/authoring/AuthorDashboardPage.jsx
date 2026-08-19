import { Link, useNavigate, useParams } from 'react-router-dom'
import EmptyState from '../../components/layout/EmptyState'
import ErrorState from '../../components/layout/ErrorState'
import Button from '../../components/ui/Button'
import StatusPill, { statusLabels } from '../../components/ui/StatusPill'
import Table, { Th, Td, Tr } from '../../components/ui/Table'
import Notice from '../../components/ui/Notice'
import { useAuth } from '../../context/AuthContext'
import { useWorkflow } from '../../context/WorkflowContext'
import { relativeTime, formatDate } from '../../data/appDate'
import { statusOrder } from '../../data/submissions'

/**
 * Contributor dashboard (SCR-WRT-01) — drafts, in review, changes requested,
 * scheduled, published, and the empty state.
 *
 * "Changes requested" sorts to the top of the unfiltered list regardless of
 * date, because it's the only status where someone is waiting on the author.
 * A dashboard sorted purely by recency buries the one row that needs action.
 */
export default function AuthorDashboardPage() {
  const { status } = useParams()
  const { user } = useAuth()
  const { submissionsBy, createDraft } = useWorkflow()
  const navigate = useNavigate()

  // /write/:status is a real URL people can type. An unknown one is a wrong
  // address, not a filter that matches nothing — and without this check the
  // page crashed looking up a label for a status that doesn't exist.
  if (status && !statusOrder.includes(status)) {
    return (
      <ErrorState
        code={404}
        title="No such status"
        message={`"${status}" isn't one of the editorial statuses. Try Drafts, In review, or Published.`}
        action={<Button to="/write">Back to your work</Button>}
      />
    )
  }

  const mine = submissionsBy(user.authorSlug)
  const visible = (status ? mine.filter((item) => item.status === status) : mine).sort(
    (a, b) =>
      statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status) ||
      b.updatedAt.localeCompare(a.updatedAt)
  )

  const needsAttention = mine.filter((item) => item.status === 'changes')

  function startNewDraft() {
    const draft = createDraft(user.authorSlug)
    navigate(`/write/edit/${draft.id}`)
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-h2 text-ink lg:text-h2-lg">
            {status ? statusLabels[status] : 'Your work'}
          </h1>
          <p className="mt-1 font-serif text-caption italic text-ink-secondary">
            Writing as {user.name}
          </p>
        </div>
        <Button onClick={startNewDraft}>Start a new draft</Button>
      </div>

      {!status && needsAttention.length > 0 && (
        <Notice
          tone="warning"
          title={`${needsAttention.length} piece${needsAttention.length === 1 ? '' : 's'} waiting on you`}
          className="mb-5"
        >
          An editor has asked for changes. Nothing moves until you resubmit.
        </Notice>
      )}

      {visible.length === 0 ? (
        <EmptyState
          title={status ? `Nothing ${statusLabels[status].toLowerCase()}` : 'Nothing written yet'}
          action={
            status ? (
              <Button to="/write">Show all work</Button>
            ) : (
              <Button onClick={startNewDraft}>Start your first draft</Button>
            )
          }
        >
          {status
            ? 'Pieces will appear here when they reach this stage.'
            : 'Everything you write lives here — drafts, submissions, and published work.'}
        </EmptyState>
      ) : (
        <Table>
          <thead>
            <Tr>
              <Th>Title</Th>
              <Th>Type</Th>
              <Th>Updated</Th>
              <Th>Status</Th>
            </Tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <Tr key={item.id} hoverable>
                <Td>
                  <Link
                    to={`/write/edit/${item.id}`}
                    className="font-sans text-ui-base font-semibold text-ink no-underline hover:underline"
                  >
                    {item.title || 'Untitled draft'}
                  </Link>
                  {item.dek && (
                    <span className="mt-1 block font-serif text-caption italic text-ink-secondary">
                      {item.dek}
                    </span>
                  )}
                  {item.scheduledFor && (
                    <span className="mt-1 block font-sans text-ui-xs text-accent">
                      Publishes {formatDate(item.scheduledFor)}
                    </span>
                  )}
                </Td>
                <Td>{item.type}</Td>
                <Td>{relativeTime(item.updatedAt)}</Td>
                <Td>
                  <StatusPill status={item.status} />
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  )
}
