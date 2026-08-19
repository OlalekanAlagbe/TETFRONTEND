import { TODAY } from '../../data/appDate'
import { REVIEW_SLA_DAYS } from '../../data/submissions'

/**
 * The rules the editorial surface runs on, kept together so the queue, the
 * dashboard and the decision screen can't disagree about them.
 */

/** Whole days a piece has been waiting, measured from TODAY. */
export function daysWaiting(submission) {
  if (!submission.submittedAt) return 0
  return Math.max(0, Math.floor((TODAY - new Date(submission.submittedAt)) / 86400000))
}

export function isOverdue(submission) {
  return daysWaiting(submission) >= REVIEW_SLA_DAYS
}

/**
 * BR-013: nobody reviews their own work.
 *
 * Returns a reason string when the decision must be blocked, or null when it's
 * allowed. Returning the reason rather than a boolean means the screen can say
 * *why* the buttons are missing, which is the difference between a policy and
 * a bug.
 */
export function blockedReason(submission, user) {
  if (!user) return 'You must be signed in to review.'

  if (submission.author === user.authorSlug) {
    return 'You can\'t review your own submission. Per editorial policy (BR-013), a different editor must review this item.'
  }

  if (submission.status !== 'review') {
    return `This item is ${submission.status}, not awaiting review. Only submitted pieces can be decided on.`
  }

  return null
}

/**
 * A decision that changes an author's work always carries a reason. Approve
 * doesn't — "yes" needs no defence — but changes and rejection do, because the
 * author has to act on them.
 */
export function reasonRequired(decision) {
  return decision === 'changes' || decision === 'reject'
}

/** Scheduling into the past would publish immediately and surprise everyone. */
export function isFutureDate(dateString, timeString = '06:00') {
  if (!dateString) return false
  return new Date(`${dateString}T${timeString}`) > TODAY
}
