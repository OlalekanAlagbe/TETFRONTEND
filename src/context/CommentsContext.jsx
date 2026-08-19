import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import {
  comments as seedComments,
  commentReports as seedReports,
  commentBans as seedBans,
} from '../data/comments'

/**
 * Comments, reports and bans — shared by the public article thread (Module 1)
 * and the moderation desk (Module 7).
 *
 * This is the same arrangement as WorkflowContext, for the same reason: a
 * comment approved in the queue has to appear under the article, and one
 * rejected there has to vanish from it. Two copies of the list could not do
 * that; one list can't fail to.
 *
 * mock: in memory, reseeded on reload. A real system stores comments with the
 * moderation decision attached, and — importantly — enforces the ban on the
 * server. A banned user who edits their own browser state must still be unable
 * to post.
 */

const CommentsContext = createContext(null)

export function CommentsProvider({ children }) {
  const [comments, setComments] = useState(seedComments)
  const [reports, setReports] = useState(seedReports)
  const [bans, setBans] = useState(seedBans)

  /** What a reader sees under an article: published only. */
  const publishedFor = useCallback(
    (contentSlug) =>
      comments
        .filter((comment) => comment.contentSlug === contentSlug && comment.status === 'published')
        .sort((a, b) => b.postedAt.localeCompare(a.postedAt)),
    [comments]
  )

  /** A reader's own pending comments — visible to them, to nobody else. */
  const pendingFor = useCallback(
    (contentSlug, handle) =>
      comments.filter(
        (comment) =>
          comment.contentSlug === contentSlug &&
          comment.status === 'pending' &&
          comment.handle === handle
      ),
    [comments]
  )

  const queue = useCallback(
    () =>
      comments
        .filter((comment) => comment.status === 'pending')
        .sort((a, b) => a.postedAt.localeCompare(b.postedAt)),
    [comments]
  )

  const rejected = useCallback(
    () => comments.filter((comment) => comment.status === 'rejected'),
    [comments]
  )

  const getComment = useCallback(
    (id) => comments.find((comment) => comment.id === id),
    [comments]
  )

  /** The active ban for a handle, or null. Expired suspensions don't count. */
  const banFor = useCallback(
    (handle) =>
      bans.find(
        (ban) => ban.handle === handle && (ban.until === null || new Date(ban.until) > new Date())
      ) ?? null,
    [bans]
  )

  // --- posting -------------------------------------------------------------
  /**
   * New comments arrive pending, not published. That's the platform's actual
   * policy (pre-moderation), and it's what gives the queue something to hold.
   */
  const postComment = useCallback((comment) => {
    setComments((current) => [
      { ...comment, status: 'pending', heldReason: 'new-commenter' },
      ...current,
    ])
  }, [])

  // --- moderator actions ---------------------------------------------------
  const approveComment = useCallback((id) => {
    setComments((current) =>
      current.map((comment) =>
        comment.id === id ? { ...comment, status: 'published', heldReason: null } : comment
      )
    )
  }, [])

  const rejectComment = useCallback((id, { reason, by }) => {
    setComments((current) =>
      current.map((comment) =>
        comment.id === id
          ? {
              ...comment,
              status: 'rejected',
              rejectedReason: reason,
              rejectedBy: by,
              rejectedAt: new Date().toISOString(),
            }
          : comment
      )
    )
  }, [])

  /** Editing is a real moderator power, so it's recorded as one. */
  const editComment = useCallback((id, body, by) => {
    setComments((current) =>
      current.map((comment) =>
        comment.id === id
          ? { ...comment, body, editedBy: by, editedAt: new Date().toISOString() }
          : comment
      )
    )
  }, [])

  // --- reports -------------------------------------------------------------
  const reportComment = useCallback((commentId, reason) => {
    setReports((current) => {
      const existing = current.find(
        (report) => report.commentId === commentId && report.status === 'open'
      )
      if (existing) {
        return current.map((report) =>
          report.id === existing.id
            ? {
                ...report,
                reporterCount: report.reporterCount + 1,
                reasons: [...report.reasons, reason],
              }
            : report
        )
      }
      return [
        {
          id: `r-${Date.now()}`,
          commentId,
          reporterCount: 1,
          reasons: [reason],
          reportedAt: new Date().toISOString(),
          status: 'open',
          outcome: null,
        },
        ...current,
      ]
    })

    // A reported comment goes back into the queue so a human sees it.
    setComments((current) =>
      current.map((comment) =>
        comment.id === commentId && comment.status === 'published'
          ? { ...comment, status: 'pending', heldReason: 'reported' }
          : comment
      )
    )
  }, [])

  const closeReport = useCallback((id, { status, outcome }) => {
    setReports((current) =>
      current.map((report) => (report.id === id ? { ...report, status, outcome } : report))
    )
  }, [])

  const reportsFor = useCallback(
    (commentId) => reports.filter((report) => report.commentId === commentId),
    [reports]
  )

  // --- bans ----------------------------------------------------------------
  const banUser = useCallback(({ handle, displayName, reason, days, by }) => {
    const until =
      days === null
        ? null
        : new Date(Date.now() + days * 86400000).toISOString()

    setBans((current) => [
      { id: `b-${Date.now()}`, handle, displayName, reason, bannedAt: new Date().toISOString(), until, bannedBy: by },
      ...current.filter((ban) => ban.handle !== handle),
    ])
  }, [])

  const liftBan = useCallback((id) => {
    setBans((current) => current.filter((ban) => ban.id !== id))
  }, [])

  const value = useMemo(
    () => ({
      comments, reports, bans,
      publishedFor, pendingFor, queue, rejected, getComment, banFor, reportsFor,
      postComment, approveComment, rejectComment, editComment,
      reportComment, closeReport, banUser, liftBan,
    }),
    [
      comments, reports, bans, publishedFor, pendingFor, queue, rejected, getComment,
      banFor, reportsFor, postComment, approveComment, rejectComment, editComment,
      reportComment, closeReport, banUser, liftBan,
    ]
  )

  return <CommentsContext.Provider value={value}>{children}</CommentsContext.Provider>
}

export function useComments() {
  const context = useContext(CommentsContext)
  if (!context) throw new Error('useComments must be used inside <CommentsProvider>')
  return context
}
