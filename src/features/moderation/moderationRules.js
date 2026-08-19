import { TODAY } from '../../data/appDate'
import { MODERATION_SLA_HOURS, RETENTION_DAYS } from '../../data/comments'

/** Hours a comment has been waiting, measured from the app's fixed TODAY. */
export function hoursWaiting(comment) {
  return Math.max(0, Math.floor((TODAY - new Date(comment.postedAt)) / 3600000))
}

export function isOverdue(comment) {
  return hoursWaiting(comment) >= MODERATION_SLA_HOURS
}

/**
 * Why this comment is in the queue, in words a moderator can act on.
 *
 * Auto-held spam and a reported comment need different treatment — one is
 * probably a bot, the other is probably a disagreement — so the queue says
 * which rather than showing an undifferentiated list.
 */
export function heldLabel(comment, reportCount = 0) {
  switch (comment.heldReason) {
    case 'auto-spam':
      return { label: 'Auto-held: spam', tone: 'danger' }
    case 'reported':
      return {
        label: reportCount > 0 ? `${reportCount} report${reportCount === 1 ? '' : 's'}` : 'Reported',
        tone: 'warning',
      }
    case 'new-commenter':
    default:
      return { label: 'New commenter', tone: 'neutral' }
  }
}

/** When a rejected comment is deleted for good (SCR-MOD-05). */
export function retentionExpiry(comment) {
  if (!comment.rejectedAt) return null
  const expiry = new Date(comment.rejectedAt)
  expiry.setDate(expiry.getDate() + RETENTION_DAYS)
  return expiry.toISOString().slice(0, 10)
}

export function daysUntilPurge(comment) {
  const expiry = retentionExpiry(comment)
  if (!expiry) return null
  return Math.max(0, Math.ceil((new Date(`${expiry}T12:00:00`) - TODAY) / 86400000))
}

/** Suspension lengths a moderator can choose. null means permanent. */
export const BAN_DURATIONS = [
  { id: '7', label: '7 days', days: 7 },
  { id: '30', label: '30 days', days: 30 },
  { id: 'permanent', label: 'Permanent', days: null },
]
