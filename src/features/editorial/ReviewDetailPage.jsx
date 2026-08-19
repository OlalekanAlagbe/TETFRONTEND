import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ErrorState from '../../components/layout/ErrorState'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Notice from '../../components/ui/Notice'
import Radio from '../../components/ui/Radio'
import Select from '../../components/ui/Select'
import StatusPill from '../../components/ui/StatusPill'
import ScriptureRef from '../../components/ui/ScriptureRef'
import ArticleBody from '../public/components/ArticleBody'
import AuditTrail from './components/AuditTrail'
import { useAuth } from '../../context/AuthContext'
import { useWorkflow } from '../../context/WorkflowContext'
import { authorName } from '../../data/authors'
import { relativeTime, formatDate, toDateKey, TODAY } from '../../data/appDate'
import { blockedReason, isFutureDate, reasonRequired, daysWaiting, isOverdue } from './editorialRules'

/**
 * Review detail and decision (SCR-EDT-03), and publish-or-schedule (SCR-EDT-06).
 *
 * They're one screen because they're one act: approving without saying when it
 * goes live leaves a piece in limbo, so approval flows straight into the
 * publish choice rather than ending in a dead "approved" state.
 *
 * Two rules are enforced here rather than merely displayed:
 *   - BR-013, nobody reviews their own work. The decision panel is replaced by
 *     the reason, so there's nothing to click and nothing to misread.
 *   - A reason is required for changes and rejection. Approve needs none — the
 *     author has nothing to act on when the answer is yes.
 */
export default function ReviewDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { getSubmission, requestChanges, approve, schedule, reject, unpublish } = useWorkflow()

  const submission = getSubmission(id)

  const [decision, setDecision] = useState(null) // 'approve' | 'changes' | 'reject'
  const [reason, setReason] = useState('')
  const [attempted, setAttempted] = useState(false)
  const [busy, setBusy] = useState(false)
  const [stage, setStage] = useState('deciding') // deciding | publishing | done
  const [publishMode, setPublishMode] = useState('now') // now | schedule
  const [date, setDate] = useState('')
  const [time, setTime] = useState('06:00')
  const [unpublishing, setUnpublishing] = useState(false)

  if (!submission) return <ErrorState code={404} title="No such submission" />

  const blocked = blockedReason(submission, user)
  const blocks = submission.body
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((text) => ({ type: 'p', text: text.trim() }))

  const needsReason = reasonRequired(decision)
  const reasonMissing = needsReason && reason.trim().length === 0

  function submitDecision() {
    setAttempted(true)
    if (reasonMissing) return

    setBusy(true)
    setTimeout(() => {
      setBusy(false)

      if (decision === 'approve') {
        // Approval doesn't publish on its own — the next panel decides when.
        setStage('publishing')
        return
      }

      if (decision === 'changes') {
        requestChanges(submission.id, { by: user.authorSlug, note: reason.trim() })
      } else {
        reject(submission.id, { by: user.authorSlug, note: reason.trim() })
      }
      navigate('/editorial/queue')
    }, 600)
  }

  function finishPublishing() {
    setBusy(true)
    setTimeout(() => {
      if (publishMode === 'now') {
        approve(submission.id, { by: user.authorSlug, note: reason.trim() })
      } else {
        schedule(submission.id, { by: user.authorSlug, date, note: reason.trim() })
      }
      setBusy(false)
      setStage('done')
    }, 600)
  }

  return (
    <div>
      <Link
        to="/editorial/queue"
        className="font-sans text-ui-sm text-accent no-underline hover:underline"
      >
        ← Review queue
      </Link>

      <div className="mt-3 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <article className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <StatusPill status={submission.status} />
            {isOverdue(submission) && submission.status === 'review' && (
              <span className="font-sans text-ui-sm font-semibold text-warning">
                {daysWaiting(submission)} days waiting
              </span>
            )}
          </div>

          <h1 className="font-serif text-h1 text-ink lg:text-h1-lg">{submission.title}</h1>
          {submission.dek && (
            <p className="mt-3 font-serif text-lede text-ink-secondary lg:text-lede-lg">
              {submission.dek}
            </p>
          )}
          <p className="mt-3 font-serif text-caption italic text-ink-secondary">
            {authorName(submission.author)}
            {submission.submittedAt && ` · submitted ${relativeTime(submission.submittedAt)}`}
            {submission.topic && ` · ${submission.topic}`}
          </p>

          {submission.scriptureRefs.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-4">
              {submission.scriptureRefs.map((ref) => (
                <ScriptureRef
                  key={ref.reference}
                  reference={ref.reference}
                  translation={ref.translation}
                />
              ))}
            </div>
          )}

          <div className="mt-6">
            <ArticleBody blocks={blocks} />
          </div>
        </article>

        <aside className="flex flex-col gap-5">
          {stage === 'done' ? (
            <Notice
              tone="info"
              title={
                publishMode === 'now'
                  ? 'Published'
                  : `Scheduled for ${formatDate(date)}, ${time} WAT`
              }
              action={
                <Button size="sm" to="/editorial/queue">
                  Back to the queue
                </Button>
              }
            >
              {publishMode === 'now'
                ? `"${submission.title}" is live now.`
                : 'It will publish automatically. You can reschedule any time before then.'}
            </Notice>
          ) : stage === 'publishing' ? (
            <PublishPanel
              submission={submission}
              publishMode={publishMode}
              setPublishMode={setPublishMode}
              date={date}
              setDate={setDate}
              time={time}
              setTime={setTime}
              busy={busy}
              onConfirm={finishPublishing}
            />
          ) : blocked ? (
            <Notice
              tone="warning"
              title={
                submission.author === user.authorSlug
                  ? "You can't review your own submission"
                  : 'No decision to make here'
              }
            >
              {blocked}
            </Notice>
          ) : (
            <section className="rounded-md border border-border bg-surface p-4">
              <h2 className="mb-3 font-sans text-ui-md text-ink">Decision</h2>

              <div className="flex flex-col gap-3">
                <Radio
                  name="decision"
                  label="Approve"
                  checked={decision === 'approve'}
                  onChange={() => setDecision('approve')}
                />
                <Radio
                  name="decision"
                  label="Request changes"
                  checked={decision === 'changes'}
                  onChange={() => setDecision('changes')}
                />
                <Radio
                  name="decision"
                  label="Reject"
                  checked={decision === 'reject'}
                  onChange={() => setDecision('reject')}
                />
              </div>

              {decision === 'approve' && (
                <Notice tone="info" title="Approving this item" className="mt-4">
                  It will move to publish or schedule next.
                </Notice>
              )}

              {needsReason && (
                <Input
                  as="textarea"
                  label="Reason"
                  hint="Required — the author sees this word for word."
                  value={reason}
                  onChange={(event) => setReason(event.target.value)}
                  error={
                    attempted && reasonMissing
                      ? 'A reason is required — the author will see this.'
                      : undefined
                  }
                  className="mt-4 max-w-none"
                />
              )}

              {decision && (
                <Button
                  className="mt-4"
                  variant={decision === 'reject' ? 'destructive' : 'primary'}
                  onClick={submitDecision}
                  loading={busy}
                >
                  {decision === 'approve'
                    ? 'Continue to publish'
                    : decision === 'changes'
                      ? 'Send back to author'
                      : 'Reject submission'}
                </Button>
              )}
            </section>
          )}

          {submission.status === 'published' && !unpublishing && (
            <Button variant="secondary" size="sm" onClick={() => setUnpublishing(true)}>
              Unpublish
            </Button>
          )}

          {unpublishing && (
            <section className="rounded-md border border-danger bg-danger-tint p-4">
              <h2 className="mb-2 font-sans text-ui-md text-ink">Unpublish this item</h2>
              <Input
                as="textarea"
                label="Reason"
                hint="Required. Recorded in the audit trail and shown to the author."
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                className="max-w-none"
              />
              <div className="mt-3 flex gap-2">
                <Button variant="tertiary" size="sm" onClick={() => setUnpublishing(false)}>
                  Keep it published
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  disabled={!reason.trim()}
                  onClick={() => {
                    unpublish(submission.id, { by: user.authorSlug, note: reason.trim() })
                    setUnpublishing(false)
                    navigate('/editorial/content')
                  }}
                >
                  Unpublish
                </Button>
              </div>
            </section>
          )}

          <AuditTrail entries={submission.history} />
        </aside>
      </div>
    </div>
  )
}

/** Publish or schedule (SCR-EDT-06), including the past-date block. */
function PublishPanel({
  submission, publishMode, setPublishMode, date, setDate, time, setTime, busy, onConfirm,
}) {
  const dateInPast = publishMode === 'schedule' && date && !isFutureDate(date, time)
  const canConfirm = publishMode === 'now' || (date && !dateInPast)

  return (
    <section className="rounded-md border border-border bg-surface p-4">
      <h2 className="mb-1 font-sans text-ui-md text-ink">Publish or schedule</h2>
      <p className="mb-3 font-serif text-caption italic text-ink-secondary">
        {authorName(submission.author)} · approved
      </p>

      <div className="flex flex-col gap-3">
        <Radio
          name="publish-mode"
          label="Publish now"
          checked={publishMode === 'now'}
          onChange={() => setPublishMode('now')}
        />
        <Radio
          name="publish-mode"
          label="Schedule for later"
          checked={publishMode === 'schedule'}
          onChange={() => setPublishMode('schedule')}
        />
      </div>

      {publishMode === 'schedule' && (
        <div className="mt-4 flex flex-col gap-4">
          <Input
            label="Date"
            type="date"
            value={date}
            min={toDateKey(TODAY)}
            onChange={(event) => setDate(event.target.value)}
            error={dateInPast ? 'Choose a date and time in the future.' : undefined}
            className="max-w-none"
          />
          <Input
            label="Time"
            type="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
            className="max-w-none"
          />
          <Select
            label="Timezone"
            options={['West Africa Time (WAT)']}
            className="max-w-none"
            // mock: one timezone. A real scheduler stores UTC and renders in the
            // editor's zone, or publishing lands an hour out twice a year.
            disabled
          />
        </div>
      )}

      <Button className="mt-4" onClick={onConfirm} loading={busy} disabled={!canConfirm}>
        {publishMode === 'now' ? 'Publish now' : 'Schedule'}
      </Button>
    </section>
  )
}
