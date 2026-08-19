/**
 * Comments, and the moderation record attached to them.
 *
 * Module 1 renders these under an article; Module 7 moderates them. They're the
 * same objects — a comment approved in the moderation queue appears on the
 * article, and one rejected there disappears from it.
 *
 * status:
 *   'pending'   — held before publication, waiting on a moderator
 *   'published' — visible to readers
 *   'rejected'  — removed, but retained for the appeals window (SCR-MOD-05)
 *
 * `heldReason` says WHY something is in the queue, which is the difference
 * between a queue you can work and a list you have to read twice:
 *   'new-commenter' — first comment from this person, held by policy
 *   'auto-spam'     — caught by the blocklist
 *   'reported'      — readers flagged it after publication
 */
export const comments = [
  {
    id: 'c1',
    contentSlug: 'reading-job-without-rushing-to-answers',
    author: 'Chidinma A.',
    handle: 'chidinma',
    postedAt: '2026-08-17T07:00:00',
    status: 'published',
    heldReason: null,
    body: 'This is the first time I have read Lamentations 3 and felt the "new every morning" part instead of just quoting it. Thank you for this.',
  },
  {
    id: 'c2',
    contentSlug: 'reading-job-without-rushing-to-answers',
    author: 'Emeka O.',
    handle: 'emeka',
    postedAt: '2026-08-17T04:00:00',
    status: 'published',
    heldReason: null,
    body: 'Would love a follow-up on how this applies when the grief is decades old, not fresh.',
  },
  {
    id: 'c3',
    contentSlug: 'reading-job-without-rushing-to-answers',
    author: 'Grace Adeyemi',
    handle: 'grace',
    postedAt: '2026-08-16T18:30:00',
    status: 'published',
    heldReason: null,
    body: 'The line about a true sentence delivered too early functioning as pressure rather than truth — I needed that this week.',
  },
  {
    id: 'c4',
    contentSlug: 'why-the-resurrection-changes-how-we-grieve',
    author: 'Emeka O.',
    handle: 'emeka',
    postedAt: '2026-08-15T10:15:00',
    status: 'published',
    heldReason: null,
    body: "Grief with a direction. That is a better way to put it than anything I managed at my father's funeral.",
  },

  // --- waiting in the moderation queue ------------------------------------
  {
    id: 'c5',
    contentSlug: 'the-doctrine-that-holds-up-a-hospital-room',
    author: 'Chidinma A.',
    handle: 'chidinma',
    // Older than the 24-hour moderation commitment — this is the SLA breach.
    postedAt: '2026-08-15T21:05:00',
    status: 'pending',
    heldReason: 'new-commenter',
    body: 'As a nurse I would add that the staff need this as much as the families do.',
  },
  {
    id: 'c6',
    contentSlug: 'prayer-when-you-do-not-feel-like-praying',
    author: 'Ngozi U.',
    handle: 'ngozi-reader',
    postedAt: '2026-08-17T06:20:00',
    status: 'pending',
    heldReason: 'new-commenter',
    body: 'The line about waiting to feel rested before sleeping is going straight into my journal.',
  },
  {
    id: 'c7',
    contentSlug: 'reading-job-without-rushing-to-answers',
    author: 'user38291',
    handle: 'user38291',
    postedAt: '2026-08-17T02:00:00',
    status: 'pending',
    heldReason: 'auto-spam',
    body: 'Check out my crypto investment blog at bit.ly/not-a-real-link — guaranteed 300% returns, DM me for details!!',
  },
  {
    id: 'c8',
    contentSlug: 'what-nicodemus-did-not-understand-yet',
    author: 'user_x',
    handle: 'user_x',
    postedAt: '2026-08-16T13:40:00',
    status: 'pending',
    heldReason: 'reported',
    body: 'You clearly have not read the actual text and have no business writing about it. Embarrassing that this was published.',
  },

  // --- already dealt with, kept for the record ----------------------------
  {
    id: 'c9',
    contentSlug: 'lament-is-not-the-opposite-of-faith',
    author: 'Tunde B.',
    handle: 'tunde-reader',
    postedAt: '2026-08-09T11:00:00',
    status: 'rejected',
    heldReason: 'reported',
    rejectedAt: '2026-08-10T09:00:00',
    rejectedReason: 'Harassment',
    rejectedBy: 'ngozi-umeh',
    body: 'Anyone who reads the psalms this way is not a serious person and should stop writing.',
  },
]

/**
 * Reader reports (SCR-MOD-03).
 *
 * A report is not the same thing as a comment being wrong — most reports are
 * dismissed. Keeping them as their own records, with their own outcome, is what
 * lets a moderator answer "was this looked at?" months later.
 */
export const commentReports = [
  {
    id: 'r1',
    commentId: 'c8',
    reporterCount: 3,
    reasons: ['Harassment', 'Harassment', 'Off-topic'],
    reportedAt: '2026-08-16T15:00:00',
    status: 'open',
    outcome: null,
  },
  {
    id: 'r2',
    commentId: 'c9',
    reporterCount: 2,
    reasons: ['Harassment', 'Harassment'],
    reportedAt: '2026-08-09T18:00:00',
    status: 'resolved',
    outcome: 'Comment removed',
  },
  {
    id: 'r3',
    commentId: 'c4',
    reporterCount: 1,
    reasons: ['Off-topic'],
    reportedAt: '2026-08-15T20:00:00',
    status: 'dismissed',
    outcome: 'Within guidelines',
  },
]

/** Suspensions and bans (SCR-MOD-04). `until` is null for a permanent ban. */
export const commentBans = [
  {
    id: 'b1',
    handle: 'user38291',
    displayName: 'user38291',
    reason: 'Repeated spam links after one warning.',
    bannedAt: '2026-07-30T10:00:00',
    until: null,
    bannedBy: 'ngozi-umeh',
  },
]

/** How long a comment may sit in the queue before it's flagged. */
export const MODERATION_SLA_HOURS = 24

/** How long rejected comments are kept before deletion (SCR-MOD-05). */
export const RETENTION_DAYS = 90

export const REJECTION_REASONS = ['Off-topic', 'Harassment', 'Spam', 'Doctrinal misinformation']
