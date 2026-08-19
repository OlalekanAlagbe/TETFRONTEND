import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { submissions as seedSubmissions, emptySubmission } from '../data/submissions'

/**
 * The editorial workflow store: every draft, submission, scheduled and
 * published piece, plus the transitions between them.
 *
 * One store, two surfaces. Module 5 (authoring) calls `submitForReview` and
 * `withdraw`; Module 6 (editorial) calls `requestChanges`, `approve` and
 * `schedule`. Because both read the same array, a piece David submits shows up
 * in Rebecca's queue with nothing copied between them — which is the whole
 * reason this is context rather than page state.
 *
 * mock: in memory for the session. Not persisted, on purpose — reloading gives
 * everyone the same seeded queue back, which is what you want for a demo you
 * show more than once. A real app has this in a database with an audit trail
 * per transition, and the transitions enforced server-side so a contributor
 * can't publish their own work by calling the wrong endpoint.
 */

const WorkflowContext = createContext(null)

export function WorkflowProvider({ children }) {
  const [items, setItems] = useState(hydrate)

  const getSubmission = useCallback(
    (id) => items.find((item) => item.id === id),
    [items]
  )

  const submissionsBy = useCallback(
    (authorSlug) => items.filter((item) => item.author === authorSlug),
    [items]
  )

  const byStatus = useCallback(
    (status) => items.filter((item) => item.status === status),
    [items]
  )

  /**
   * Apply changes to one item, stamp `updatedAt`, and append an audit entry.
   * Every mutation goes through here, which is what makes the audit trail
   * (SCR-EDT-12) complete rather than merely well-intentioned — there is no
   * second path that could change a piece without recording it.
   */
  const patch = useCallback((id, changes, entry) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              ...changes,
              updatedAt: new Date().toISOString(),
              history: entry
                ? [...item.history, { at: new Date().toISOString(), ...entry }]
                : item.history,
            }
          : item
      )
    )
  }, [])

  const createDraft = useCallback((authorSlug) => {
    const draft = emptySubmission(authorSlug)
    setItems((current) => [draft, ...current])
    return draft
  }, [])

  const saveDraft = useCallback((id, changes) => patch(id, changes), [patch])

  // --- authoring transitions ---------------------------------------------
  const submitForReview = useCallback(
    (id, by) =>
      patch(
        id,
        { status: 'review', submittedAt: new Date().toISOString() },
        { by, action: 'Submitted for review' }
      ),
    [patch]
  )

  const withdraw = useCallback(
    (id, by) =>
      patch(id, { status: 'draft', submittedAt: null }, { by, action: 'Withdrawn to draft' }),
    [patch]
  )

  // --- editorial transitions ----------------------------------------------
  const assignReviewer = useCallback(
    (id, { to, by }) =>
      patch(id, { assignedTo: to }, { by, action: to ? 'Assigned for review' : 'Unassigned', note: to }),
    [patch]
  )

  const requestChanges = useCallback(
    (id, { by, note, comments = [] }) =>
      patch(
        id,
        {
          status: 'changes',
          review: { decidedBy: by, decidedAt: new Date().toISOString(), decision: 'changes', note, comments },
        },
        { by, action: 'Changes requested', note }
      ),
    [patch]
  )

  const approve = useCallback(
    (id, { by, note = '' }) =>
      patch(
        id,
        {
          status: 'published',
          review: { decidedBy: by, decidedAt: new Date().toISOString(), decision: 'approved', note, comments: [] },
        },
        { by, action: 'Approved and published', note }
      ),
    [patch]
  )

  const schedule = useCallback(
    (id, { by, date, note = '' }) =>
      patch(
        id,
        {
          status: 'scheduled',
          scheduledFor: date,
          review: { decidedBy: by, decidedAt: new Date().toISOString(), decision: 'approved', note, comments: [] },
        },
        { by, action: `Scheduled for ${date}`, note }
      ),
    [patch]
  )

  const reject = useCallback(
    (id, { by, note }) =>
      patch(
        id,
        {
          status: 'archived',
          review: { decidedBy: by, decidedAt: new Date().toISOString(), decision: 'rejected', note, comments: [] },
        },
        { by, action: 'Rejected', note }
      ),
    [patch]
  )

  /** Unpublish (SCR-EDT-10) — a reason is required and is kept in the trail. */
  const unpublish = useCallback(
    (id, { by, note }) =>
      patch(id, { status: 'draft', scheduledFor: null }, { by, action: 'Unpublished', note }),
    [patch]
  )

  /** Mark one inline reviewer comment resolved. */
  const resolveComment = useCallback(
    (id, commentId) => {
      const item = items.find((candidate) => candidate.id === id)
      if (!item?.review) return
      patch(id, {
        review: {
          ...item.review,
          comments: item.review.comments.map((comment) =>
            comment.id === commentId ? { ...comment, resolved: true } : comment
          ),
        },
      })
    },
    [items, patch]
  )

  const value = useMemo(
    () => ({
      items,
      getSubmission,
      submissionsBy,
      byStatus,
      createDraft,
      saveDraft,
      submitForReview,
      withdraw,
      assignReviewer,
      requestChanges,
      approve,
      schedule,
      reject,
      unpublish,
      resolveComment,
    }),
    [
      items, getSubmission, submissionsBy, byStatus, createDraft, saveDraft,
      submitForReview, withdraw, assignReviewer, requestChanges, approve, schedule,
      reject, unpublish, resolveComment,
    ]
  )

  return <WorkflowContext.Provider value={value}>{children}</WorkflowContext.Provider>
}

/**
 * Give every seeded submission the fields the workflow adds over its lifetime:
 * a reviewer assignment and an audit trail reconstructed from what we know
 * (created → submitted → decided). Doing it here keeps the fixture file
 * readable instead of repeating the same four history entries nine times.
 */
function hydrate() {
  return seedSubmissions.map((item) => {
    const history = [{ at: item.updatedAt, by: item.author, action: 'Draft created' }]

    if (item.submittedAt) {
      history.push({ at: item.submittedAt, by: item.author, action: 'Submitted for review' })
    }

    if (item.review) {
      const actions = {
        approved: 'Approved',
        changes: 'Changes requested',
        rejected: 'Rejected',
      }
      history.push({
        at: item.review.decidedAt,
        by: item.review.decidedBy,
        action: actions[item.review.decision],
        note: item.review.note,
      })
    }

    if (item.status === 'scheduled' && item.scheduledFor) {
      history.push({
        at: item.updatedAt,
        by: item.review?.decidedBy ?? 'rebecca-hall',
        action: `Scheduled for ${item.scheduledFor}`,
      })
    }

    return {
      ...item,
      // Pieces already decided keep their reviewer; the rest wait for one.
      assignedTo: item.review?.decidedBy ?? null,
      history: history.sort((a, b) => a.at.localeCompare(b.at)),
    }
  })
}

export function useWorkflow() {
  const context = useContext(WorkflowContext)
  if (!context) throw new Error('useWorkflow must be used inside <WorkflowProvider>')
  return context
}
