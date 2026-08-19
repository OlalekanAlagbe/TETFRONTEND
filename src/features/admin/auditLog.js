/**
 * The audit log is assembled, not stored.
 *
 * Every surface already records what it did — the workflow keeps a history per
 * submission, moderation stamps rejections and bans, administration logs role
 * changes. Rather than a fourth list that could drift out of step with the
 * three real ones, this reads them and merges.
 *
 * The trade-off is honest and worth naming: a derived log can only show what
 * the sources kept. A real audit log is its own append-only store, written in
 * the same transaction as the change, precisely so it cannot disagree with what
 * happened — and so nobody can quietly edit history by editing the records.
 */
export function buildAuditLog({ submissions, comments, bans, adminLog }) {
  const entries = []

  submissions.forEach((submission) => {
    submission.history?.forEach((event) => {
      entries.push({
        at: event.at,
        by: event.by,
        action: event.action,
        target: submission.title || 'Untitled draft',
        note: event.note,
        source: 'editorial',
      })
    })
  })

  comments.forEach((comment) => {
    if (comment.status === 'rejected' && comment.rejectedAt) {
      entries.push({
        at: comment.rejectedAt,
        by: comment.rejectedBy,
        action: 'Comment rejected',
        target: `"${comment.body.slice(0, 40)}…" by ${comment.author}`,
        note: comment.rejectedReason,
        source: 'moderation',
      })
    }
    if (comment.editedAt) {
      entries.push({
        at: comment.editedAt,
        by: comment.editedBy,
        action: 'Comment edited by moderator',
        target: `by ${comment.author}`,
        source: 'moderation',
      })
    }
  })

  bans.forEach((ban) => {
    entries.push({
      at: ban.bannedAt,
      by: ban.bannedBy,
      action: ban.until ? 'User suspended' : 'User banned permanently',
      target: ban.displayName,
      note: ban.reason,
      source: 'moderation',
    })
  })

  adminLog.forEach((event) => {
    entries.push({ ...event, target: event.note, note: undefined, source: 'admin' })
  })

  return entries.sort((a, b) => b.at.localeCompare(a.at))
}

export const AUDIT_SOURCES = [
  { id: 'all', label: 'Everything' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'moderation', label: 'Moderation' },
  { id: 'admin', label: 'Administration' },
]
