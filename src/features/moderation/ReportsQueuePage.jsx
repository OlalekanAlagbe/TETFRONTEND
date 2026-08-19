import { useState } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../../components/layout/EmptyState'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Tabs from '../../components/ui/Tabs'
import Table, { Th, Td, Tr } from '../../components/ui/Table'
import { useComments } from '../../context/CommentsContext'
import { relativeTime } from '../../data/appDate'

/**
 * User reports queue (SCR-MOD-03) — open, resolved, dismissed.
 *
 * Dismissed is a first-class outcome with its own tab, not a hidden state.
 * Most reports are disagreements rather than violations, and a queue that only
 * tracks the ones it acted on gives a false picture of what readers are
 * reporting.
 */

const TABS = [
  { id: 'open', label: 'Open' },
  { id: 'resolved', label: 'Resolved' },
  { id: 'dismissed', label: 'Dismissed' },
]

export default function ReportsQueuePage() {
  const { reports, getComment, closeReport, rejectComment } = useComments()
  const [tab, setTab] = useState('open')

  const visible = reports.filter((report) => report.status === tab)

  return (
    <div>
      <h1 className="mb-1 font-serif text-h2 text-ink lg:text-h2-lg">Reader reports</h1>
      <p className="mb-5 font-serif text-caption italic text-ink-secondary">
        {reports.filter((report) => report.status === 'open').length} open
      </p>

      <Tabs items={TABS} active={tab} onChange={setTab} className="mb-5" />

      {visible.length === 0 ? (
        <EmptyState
          title={tab === 'open' ? 'No open reports' : `Nothing ${tab}`}
          action={<Button to="/moderation">Back to the queue</Button>}
        >
          {tab === 'open'
            ? 'Reports raised by readers will appear here.'
            : 'Reports you close will be listed here for the record.'}
        </EmptyState>
      ) : (
        <Table>
          <thead>
            <Tr>
              <Th>Reported comment</Th>
              <Th>Reported by</Th>
              <Th>{tab === 'open' ? 'Action' : 'Outcome'}</Th>
            </Tr>
          </thead>
          <tbody>
            {visible.map((report) => {
              const comment = getComment(report.commentId)
              return (
                <Tr key={report.id}>
                  <Td>
                    {comment ? (
                      <Link
                        to={`/moderation/comment/${comment.id}`}
                        className="font-sans text-ui-base text-ink no-underline hover:underline"
                      >
                        "{comment.body.slice(0, 56)}…"
                      </Link>
                    ) : (
                      <span className="text-ink-secondary">Comment deleted</span>
                    )}
                    <span className="mt-1 block font-serif text-caption italic text-ink-secondary">
                      {[...new Set(report.reasons)].join(', ')} · {relativeTime(report.reportedAt)}
                    </span>
                  </Td>
                  <Td>
                    {report.reporterCount} reader{report.reporterCount === 1 ? '' : 's'}
                  </Td>
                  <Td>
                    {report.status === 'open' ? (
                      <div className="flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => {
                            if (comment) rejectComment(comment.id, { reason: 'Harassment', by: 'ngozi-umeh' })
                            closeReport(report.id, { status: 'resolved', outcome: 'Comment removed' })
                          }}
                        >
                          Remove comment
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() =>
                            closeReport(report.id, {
                              status: 'dismissed',
                              outcome: 'Within guidelines',
                            })
                          }
                        >
                          Dismiss
                        </Button>
                      </div>
                    ) : (
                      <Badge tone={report.status === 'resolved' ? 'danger' : 'neutral'}>
                        {report.outcome}
                      </Badge>
                    )}
                  </Td>
                </Tr>
              )
            })}
          </tbody>
        </Table>
      )}
    </div>
  )
}
