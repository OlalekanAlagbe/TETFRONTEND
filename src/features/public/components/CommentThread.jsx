import { useState } from 'react'
import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import Notice from '../../../components/ui/Notice'
import Modal from '../../../components/ui/Modal'
import Radio from '../../../components/ui/Radio'
import Avatar from '../../../components/ui/Avatar'
import EmptyState from '../../../components/layout/EmptyState'
import { useAuth } from '../../../context/AuthContext'
import { useComments } from '../../../context/CommentsContext'
import { relativeTime, formatDate } from '../../../data/appDate'
import { REJECTION_REASONS } from '../../../data/comments'

/**
 * The comment thread from SCR-PUB-29.
 *
 * States: disabled, empty, loaded, your own comment awaiting moderation, the
 * guest prompt, the banned-user state, and the report dialog.
 *
 * Comments come from CommentsContext, which the moderation desk (Module 7)
 * writes to. Approve something there and it appears here; reject it and it's
 * gone. Report something here and it drops out of the thread and into the
 * moderation queue — the reader isn't told which, because "your report was
 * upheld" is not information a reporter is owed.
 */
export default function CommentThread({ contentSlug, enabled = true }) {
  const { signedIn, user } = useAuth()
  const { publishedFor, pendingFor, postComment, reportComment, banFor } = useComments()

  const [draft, setDraft] = useState('')
  const [reportingId, setReportingId] = useState(null)
  const [reportReason, setReportReason] = useState(REJECTION_REASONS[0])
  const [reportSent, setReportSent] = useState(false)

  const handle = user ? user.email.split('@')[0] : null
  const ban = handle ? banFor(handle) : null

  const published = publishedFor(contentSlug)
  const mineAwaiting = handle ? pendingFor(contentSlug, handle) : []

  function handlePost(event) {
    event.preventDefault()
    if (!draft.trim()) return

    postComment({
      id: `local-${Date.now()}`,
      contentSlug,
      author: user.name,
      handle,
      postedAt: new Date().toISOString(),
      body: draft.trim(),
    })
    setDraft('')
  }

  if (!enabled) {
    return (
      <section className="mt-8 max-w-reading">
        <Notice tone="info" title="Comments are closed on this article">
          The author has disabled new comments.
        </Notice>
      </section>
    )
  }

  return (
    <section className="mt-8 max-w-reading">
      <h2 className="mb-4 font-sans text-ui-md text-ink">
        {published.length} {published.length === 1 ? 'comment' : 'comments'}
      </h2>

      {mineAwaiting.length > 0 && (
        <Notice tone="info" title="Your comment is awaiting approval" className="mb-4">
          Comments on GreatGod are read by a moderator before they appear publicly. Only you can see
          it until then.
        </Notice>
      )}

      {ban ? (
        <Notice tone="danger" title="You can't comment right now" className="mb-6">
          Your commenting privileges were suspended
          {ban.until ? ` until ${formatDate(ban.until.slice(0, 10))}` : ' permanently'} for
          violating community guidelines. Reason given: {ban.reason}
        </Notice>
      ) : signedIn ? (
        <form onSubmit={handlePost} className="mb-6">
          <Input
            as="textarea"
            label="Add a comment"
            placeholder="Respond to this article…"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="max-w-none"
          />
          <div className="mt-3">
            <Button type="submit" disabled={!draft.trim()}>
              Post comment
            </Button>
          </div>
        </form>
      ) : (
        <Notice
          tone="info"
          title="Sign in to join the conversation"
          className="mb-6"
          action={
            <Button to="/login" size="sm">
              Log in
            </Button>
          }
        >
          Comments require a free GreatGod account.
        </Notice>
      )}

      {published.length === 0 && mineAwaiting.length === 0 ? (
        <EmptyState title="No comments yet">Be the first to respond to this article.</EmptyState>
      ) : (
        <ul className="flex flex-col gap-5">
          {[...mineAwaiting, ...published].map((comment) => (
            <li key={comment.id} className="flex gap-3">
              <Avatar name={comment.author} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="font-serif text-caption italic text-ink-secondary">
                  {comment.author} · {relativeTime(comment.postedAt)}
                  {comment.status === 'pending' && ' · awaiting approval'}
                </p>
                <p className="mt-1 font-serif text-body text-ink">{comment.body}</p>
                {comment.status === 'published' && (
                  <button
                    type="button"
                    onClick={() => {
                      setReportingId(comment.id)
                      setReportSent(false)
                    }}
                    className="mt-2 font-sans text-ui-sm text-ink-secondary hover:text-ink hover:underline"
                  >
                    Report
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal
        open={reportingId !== null}
        onClose={() => setReportingId(null)}
        title={reportSent ? 'Report received' : 'Report this comment'}
        actions={
          reportSent ? (
            <Button onClick={() => setReportingId(null)}>Close</Button>
          ) : (
            <>
              <Button variant="tertiary" onClick={() => setReportingId(null)}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  reportComment(reportingId, reportReason)
                  setReportSent(true)
                }}
              >
                Submit report
              </Button>
            </>
          )
        }
      >
        {reportSent ? (
          'Thank you. A moderator will review this comment. You will not be told the outcome — that is between the moderator and the person who wrote it.'
        ) : (
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-2 font-sans text-ui-sm font-semibold text-ink">Reason</legend>
            {REJECTION_REASONS.map((reason) => (
              <Radio
                key={reason}
                name="report-reason"
                label={reason}
                checked={reportReason === reason}
                onChange={() => setReportReason(reason)}
              />
            ))}
          </fieldset>
        )}
      </Modal>
    </section>
  )
}
