import Avatar from '../../../components/ui/Avatar'
import Button from '../../../components/ui/Button'
import Notice from '../../../components/ui/Notice'
import { authorName } from '../../../data/authors'
import { formatDate } from '../../../data/appDate'
import { cx } from '../../../utils/cx'

/**
 * Changes requested view (SCR-WRT-12) — the editor's reason, the inline
 * comments, and the way back into review.
 *
 * Resolving a comment is the author's own bookkeeping: it doesn't notify
 * anyone or change the piece's status. That's deliberate — resolution here
 * means "I've dealt with this", and the editor forms their own view when it
 * comes back round.
 */
export default function ChangesRequestedPanel({ submission, onResolve, onResubmit, resubmitting }) {
  const { review } = submission
  if (!review) return null

  const open = review.comments.filter((comment) => !comment.resolved)

  return (
    <section className="mb-6">
      <Notice tone="warning" title={`Changes requested by ${authorName(review.decidedBy)}`}>
        {review.note}
      </Notice>

      {review.comments.length > 0 && (
        <div className="mt-4 rounded-md border border-border bg-surface p-4">
          <h2 className="mb-3 font-sans text-ui-md text-ink">
            Inline comments ({open.length} open of {review.comments.length})
          </h2>
          <ul className="flex flex-col gap-4">
            {review.comments.map((comment) => (
              <li
                key={comment.id}
                className={cx('flex gap-3', comment.resolved && 'opacity-60')}
              >
                <Avatar name={authorName(comment.by)} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-caption italic text-ink-secondary">
                    {authorName(comment.by)} · on "{comment.on}"
                  </p>
                  <p className="mt-1 font-sans text-ui-base text-ink">{comment.body}</p>
                  {comment.resolved ? (
                    <p className="mt-1 font-sans text-ui-sm text-success">Resolved ✓</p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onResolve(comment.id)}
                      className="mt-1 font-sans text-ui-sm text-accent hover:underline"
                    >
                      Mark resolved
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button onClick={onResubmit} loading={resubmitting}>
          {resubmitting ? 'Resubmitting' : 'Make changes and resubmit'}
        </Button>
        <span className="font-serif text-caption italic text-ink-secondary">
          Reviewed {formatDate(review.decidedAt.slice(0, 10))}
          {open.length > 0 && ` · ${open.length} comment${open.length === 1 ? '' : 's'} still open`}
        </span>
      </div>
    </section>
  )
}
