import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ErrorState from '../../components/layout/ErrorState'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Notice from '../../components/ui/Notice'
import Radio from '../../components/ui/Radio'
import { useAuth } from '../../context/AuthContext'
import { useComments } from '../../context/CommentsContext'
import { getArticle } from '../../data/articles'
import { REJECTION_REASONS } from '../../data/comments'
import { relativeTime } from '../../data/appDate'
import { heldLabel, hoursWaiting, isOverdue } from './moderationRules'

/**
 * Comment detail and action (SCR-MOD-02) — approve, reject with a reason, edit,
 * escalate.
 *
 * Rejection requires a reason and approval doesn't, for the same reason it
 * works that way in editorial review: the reason exists so the person on the
 * other end knows what to change.
 *
 * Editing someone else's words is the most invasive thing on this screen, so
 * it's behind a deliberate toggle, records who did it, and the change is shown
 * on the public thread as edited — a moderator quietly rewriting a comment and
 * leaving it attributed is the worst version of this feature.
 */
export default function CommentDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { getComment, approveComment, rejectComment, editComment, reportsFor, banFor } =
    useComments()

  const comment = getComment(id)

  const [action, setAction] = useState(null) // 'approve' | 'reject' | 'edit'
  const [reason, setReason] = useState(REJECTION_REASONS[0])
  const [editedBody, setEditedBody] = useState(comment?.body ?? '')
  const [busy, setBusy] = useState(false)

  if (!comment) return <ErrorState code={404} title="No such comment" />

  const article = getArticle(comment.contentSlug)
  const reports = reportsFor(comment.id)
  const reportCount = reports.reduce((total, report) => total + report.reporterCount, 0)
  const held = heldLabel(comment, reportCount)
  const existingBan = banFor(comment.handle)

  function run(fn, destination = '/moderation') {
    setBusy(true)
    setTimeout(() => {
      fn()
      setBusy(false)
      navigate(destination)
    }, 500)
  }

  return (
    <div>
      <Link to="/moderation" className="font-sans text-ui-sm text-accent no-underline hover:underline">
        ← Moderation queue
      </Link>

      <div className="mt-3 grid gap-8 lg:grid-cols-[1fr_18rem]">
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Badge tone={held.tone}>{held.label}</Badge>
            {isOverdue(comment) && (
              <Badge tone="warning">SLA breached · {hoursWaiting(comment)}h waiting</Badge>
            )}
          </div>

          <div className="flex gap-3">
            <Avatar name={comment.author} size="md" />
            <div className="min-w-0 flex-1">
              <p className="font-sans text-ui-base font-semibold text-ink">{comment.author}</p>
              <p className="font-serif text-caption italic text-ink-secondary">
                {relativeTime(comment.postedAt)}
                {article && (
                  <>
                    {' · on '}
                    <Link to={`/articles/${article.slug}`} className="text-accent hover:underline">
                      {article.title}
                    </Link>
                  </>
                )}
              </p>
            </div>
          </div>

          <blockquote className="mt-4 border-l-lg border-border-strong pl-4 font-serif text-body text-ink lg:text-body-lg">
            {comment.body}
          </blockquote>

          {comment.editedBy && (
            <p className="mt-2 font-sans text-ui-sm text-warning">
              Edited by a moderator {relativeTime(comment.editedAt)}.
            </p>
          )}

          {existingBan && (
            <Notice tone="warning" title="This person is already suspended" className="mt-5">
              {existingBan.reason}
            </Notice>
          )}

          {reports.length > 0 && (
            <section className="mt-6 rounded-md border border-border bg-surface p-4">
              <h2 className="mb-2 font-sans text-ui-md text-ink">
                Reader reports ({reportCount})
              </h2>
              <ul className="flex flex-col gap-2">
                {reports.map((report) => (
                  <li key={report.id} className="font-sans text-ui-sm text-ink-secondary">
                    {report.reporterCount} reader{report.reporterCount === 1 ? '' : 's'} ·{' '}
                    {[...new Set(report.reasons)].join(', ')} · {report.status}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside>
          <section className="rounded-md border border-border bg-surface p-4">
            <h2 className="mb-3 font-sans text-ui-md text-ink">Action</h2>

            <div className="flex flex-col gap-3">
              <Radio
                name="action"
                label="Approve — publish it"
                checked={action === 'approve'}
                onChange={() => setAction('approve')}
              />
              <Radio
                name="action"
                label="Reject — remove it"
                checked={action === 'reject'}
                onChange={() => setAction('reject')}
              />
              <Radio
                name="action"
                label="Edit, then approve"
                checked={action === 'edit'}
                onChange={() => setAction('edit')}
              />
            </div>

            {action === 'reject' && (
              <fieldset className="mt-4">
                <legend className="mb-2 font-sans text-ui-sm font-semibold text-ink">
                  Reason (required)
                </legend>
                <div className="flex flex-col gap-2">
                  {REJECTION_REASONS.map((option) => (
                    <Radio
                      key={option}
                      name="reject-reason"
                      label={option}
                      checked={reason === option}
                      onChange={() => setReason(option)}
                    />
                  ))}
                </div>
              </fieldset>
            )}

            {action === 'edit' && (
              <Input
                as="textarea"
                label="Comment text"
                hint="The thread will show that a moderator edited this."
                value={editedBody}
                onChange={(event) => setEditedBody(event.target.value)}
                className="mt-4 max-w-none"
              />
            )}

            {action && (
              <Button
                className="mt-4"
                variant={action === 'reject' ? 'destructive' : 'primary'}
                loading={busy}
                onClick={() => {
                  if (action === 'approve') run(() => approveComment(comment.id))
                  else if (action === 'reject')
                    run(() => rejectComment(comment.id, { reason, by: user.authorSlug }))
                  else
                    run(() => {
                      editComment(comment.id, editedBody, user.authorSlug)
                      approveComment(comment.id)
                    })
                }}
              >
                {action === 'approve' ? 'Approve' : action === 'reject' ? 'Reject' : 'Save and approve'}
              </Button>
            )}
          </section>

          <div className="mt-4">
            {/* Escalation: a decision about the person, not the comment. */}
            <Button
              variant="secondary"
              size="sm"
              to={`/moderation/bans?handle=${encodeURIComponent(comment.handle)}&name=${encodeURIComponent(comment.author)}`}
            >
              Escalate — suspend this user
            </Button>
          </div>
        </aside>
      </div>
    </div>
  )
}
