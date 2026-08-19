import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ErrorState from '../../components/layout/ErrorState'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Modal from '../../components/ui/Modal'
import Notice from '../../components/ui/Notice'
import Checkbox from '../../components/ui/Checkbox'
import StatusPill from '../../components/ui/StatusPill'
import ScriptureTool from './components/ScriptureTool'
import PreSubmissionChecklist from './components/PreSubmissionChecklist'
import ChangesRequestedPanel from './components/ChangesRequestedPanel'
import ArticleBody from '../public/components/ArticleBody'
import { useAuth } from '../../context/AuthContext'
import { useWorkflow } from '../../context/WorkflowContext'
import { allTopics } from '../../data/articles'
import { relativeTime } from '../../data/appDate'
import { canSubmit, detectUnlinkedReferences, readingMinutes, wordCount, parseReference } from './submissionRules'
import { cx } from '../../utils/cx'

const AUTOSAVE_DELAY = 1500
const MAX_VERSIONS = 6

/**
 * Content editor (SCR-WRT-02) and the screens that live inside it: the
 * Scripture tool, unlinked-reference detection, live preview, version history,
 * the pre-submission checklist, submit, and withdraw.
 *
 * Autosave is the heart of it. The draft in this component's state is the one
 * you're typing into; `saveDraft` writes it to the workflow store after you
 * stop typing. Between those two moments the piece is unsaved, and the screen
 * says so — that gap is what the "typing → autosaving → saved" states are for,
 * and pretending it doesn't exist is how editors lose people's work.
 *
 * mock: saving writes to WorkflowContext, in memory. A real editor would PUT to
 * an API, hold a lock so two people can't edit the same piece (the design's
 * "locked by another user" state), and reconcile conflicts on the server.
 */
export default function EditorPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { getSubmission, saveDraft, submitForReview, withdraw, resolveComment } = useWorkflow()

  const stored = getSubmission(id)

  // The working copy. Everything you type edits this; autosave pushes it out.
  const [draft, setDraft] = useState(stored)
  const [saveState, setSaveState] = useState('saved') // saved | typing | saving | failed
  const [failSaves, setFailSaves] = useState(false) // prototype control
  const [versions, setVersions] = useState([])
  const [showPreview, setShowPreview] = useState(false)
  const [confirming, setConfirming] = useState(null) // 'submit' | 'withdraw'
  const [busy, setBusy] = useState(false)
  const [dismissedRefs, setDismissedRefs] = useState([])

  const saveTimer = useRef(null)

  // Autosave: restart the clock on every keystroke, save once typing stops.
  useEffect(() => {
    if (!draft || saveState !== 'typing') return

    clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      setSaveState('saving')

      setTimeout(() => {
        if (failSaves) {
          // The draft is NOT lost — it's still in this component's state. Saying
          // so is the difference between an annoying banner and a panic.
          setSaveState('failed')
          return
        }
        saveDraft(draft.id, draft)
        setVersions((current) =>
          [{ at: new Date().toISOString(), snapshot: draft }, ...current].slice(0, MAX_VERSIONS)
        )
        setSaveState('saved')
      }, 500)
    }, AUTOSAVE_DELAY)

    return () => clearTimeout(saveTimer.current)
  }, [draft, saveState, failSaves, saveDraft])

  // Warn on closing the tab with unsaved work. The browser shows its own
  // wording; all we control is whether it asks at all.
  useEffect(() => {
    if (saveState === 'saved') return
    function warn(event) {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [saveState])

  if (!stored || !draft) return <ErrorState code={404} title="That draft doesn't exist" />

  if (stored.author !== user.authorSlug && user.role !== 'admin') {
    return (
      <ErrorState
        code={403}
        title="This isn't your draft"
        message="Contributors can only open their own work. Editors review submitted pieces from the review queue."
      />
    )
  }

  const editable = draft.status === 'draft' || draft.status === 'changes'
  const unlinked = detectUnlinkedReferences(draft.body, draft.scriptureRefs).filter(
    (reference) => !dismissedRefs.includes(reference)
  )

  function update(changes) {
    setDraft((current) => ({ ...current, ...changes }))
    setSaveState('typing')
  }

  function retrySave() {
    setFailSaves(false)
    setSaveState('typing')
  }

  function linkDetectedReference(reference) {
    const parsed = parseReference(reference)
    if (!parsed.ok) return
    update({ scriptureRefs: [...draft.scriptureRefs, { ...parsed.ref, translation: 'ESV' }] })
  }

  function handleSubmit() {
    setBusy(true)
    setTimeout(() => {
      saveDraft(draft.id, draft)
      submitForReview(draft.id, user.authorSlug)
      setBusy(false)
      setConfirming(null)
      navigate('/write/review')
    }, 700)
  }

  function handleWithdraw() {
    withdraw(draft.id, user.authorSlug)
    setDraft((current) => ({ ...current, status: 'draft' }))
    setConfirming(null)
  }

  return (
    <div>
      <Link to="/write" className="font-sans text-ui-sm text-accent no-underline hover:underline">
        ← Writing desk
      </Link>

      <header className="mb-5 mt-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <StatusPill status={draft.status} />
          <SaveIndicator state={saveState} onRetry={retrySave} />
        </div>

        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="tertiary" onClick={() => setShowPreview((open) => !open)}>
            {showPreview ? 'Back to editing' : 'Preview'}
          </Button>

          {draft.status === 'review' && (
            <Button size="sm" variant="secondary" onClick={() => setConfirming('withdraw')}>
              Withdraw
            </Button>
          )}

          {editable && (
            <Button
              size="sm"
              onClick={() => setConfirming('submit')}
              disabled={!canSubmit(draft)}
            >
              Submit for review
            </Button>
          )}
        </div>
      </header>

      {saveState === 'failed' && (
        <Notice
          tone="danger"
          title="Couldn't save your draft"
          className="mb-5"
          action={
            <Button size="sm" onClick={retrySave}>
              Try again
            </Button>
          }
        >
          Your writing is safe on this screen — nothing has been lost. Don't close the tab until
          this saves.
        </Notice>
      )}

      {draft.status === 'review' && (
        <Notice tone="info" title="This piece is with an editor" className="mb-5">
          You can't edit while it's in review. Withdraw it to make changes — it keeps its place in
          the queue for a day.
        </Notice>
      )}

      {draft.status === 'changes' && (
        <ChangesRequestedPanel
          submission={stored}
          resubmitting={busy}
          onResolve={(commentId) => resolveComment(draft.id, commentId)}
          onResubmit={() => setConfirming('submit')}
        />
      )}

      {showPreview ? (
        <PreviewPane draft={draft} />
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
          <div className="min-w-0">
            <fieldset disabled={!editable} className="flex flex-col gap-5">
              <Input
                label="Title"
                value={draft.title}
                onChange={(event) => update({ title: event.target.value })}
                className="max-w-none"
              />
              <Input
                label="Dek"
                hint="One sentence under the headline. It appears in listings and search results."
                value={draft.dek}
                onChange={(event) => update({ dek: event.target.value })}
                className="max-w-none"
              />
              <Select
                label="Category"
                options={['', ...allTopics()].map((topic) => ({
                  value: topic,
                  label: topic || 'Not assigned',
                }))}
                value={draft.topic}
                onChange={(event) => update({ topic: event.target.value })}
              />
              <div>
                <Input
                  as="textarea"
                  label="Body"
                  hint="One blank line between paragraphs."
                  value={draft.body}
                  onChange={(event) => update({ body: event.target.value })}
                  className="max-w-none [&_textarea]:min-h-[24rem]"
                />
                <p className="mt-2 font-sans text-ui-sm text-ink-secondary">
                  {wordCount(draft.body)} words · about {readingMinutes(draft.body)} min read
                </p>
              </div>
            </fieldset>

            {unlinked.length > 0 && editable && (
              <Notice tone="info" title="Unlinked Scripture in your text" className="mt-5">
                <span className="mb-3 block">
                  These look like references but aren't linked, so they won't appear in the
                  Scripture index.
                </span>
                <span className="flex flex-wrap gap-2">
                  {unlinked.map((reference) => (
                    <span key={reference} className="flex items-center gap-1">
                      <Button size="sm" variant="secondary" onClick={() => linkDetectedReference(reference)}>
                        Link {reference}
                      </Button>
                      <button
                        type="button"
                        onClick={() => setDismissedRefs((current) => [...current, reference])}
                        aria-label={`Dismiss ${reference}`}
                        className="px-1 font-sans text-ui-sm text-ink-secondary hover:text-ink"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </span>
              </Notice>
            )}

            <div className="mt-6">
              <ScriptureTool
                refs={draft.scriptureRefs}
                onChange={(refs) => update({ scriptureRefs: refs })}
              />
            </div>
          </div>

          <aside className="flex flex-col gap-5">
            <PreSubmissionChecklist submission={draft} />
            <VersionHistory
              versions={versions}
              onRestore={(snapshot) => {
                setDraft(snapshot)
                setSaveState('typing')
              }}
            />
            <PrototypeControls failSaves={failSaves} onToggleFailSaves={setFailSaves} />
          </aside>
        </div>
      )}

      <Modal
        open={confirming === 'submit'}
        onClose={() => setConfirming(null)}
        title="Submit for review?"
        actions={
          <>
            <Button variant="tertiary" onClick={() => setConfirming(null)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} loading={busy}>
              Submit
            </Button>
          </>
        }
      >
        "{draft.title}" will be sent to the editorial queue. You can withdraw it any time before a
        decision is made.
      </Modal>

      <Modal
        open={confirming === 'withdraw'}
        onClose={() => setConfirming(null)}
        title="Withdraw from review?"
        destructive
        actions={
          <>
            <Button variant="tertiary" onClick={() => setConfirming(null)}>
              Leave it in review
            </Button>
            <Button variant="destructive" onClick={handleWithdraw}>
              Withdraw to draft
            </Button>
          </>
        }
      >
        This takes "{draft.title}" out of the editorial queue and back to a draft. Any review
        already underway stops.
      </Modal>
    </div>
  )
}

/** The autosave state, in words. Four states, each meaning something different. */
function SaveIndicator({ state, onRetry }) {
  const labels = {
    saved: { text: 'All changes saved', className: 'text-ink-secondary' },
    typing: { text: 'Unsaved changes', className: 'text-warning' },
    saving: { text: 'Saving…', className: 'text-ink-secondary' },
    failed: { text: 'Save failed', className: 'text-danger' },
  }
  const label = labels[state]

  return (
    <span role="status" className={cx('font-sans text-ui-sm', label.className)}>
      {label.text}
      {state === 'failed' && (
        <button type="button" onClick={onRetry} className="ml-2 underline">
          Retry
        </button>
      )}
    </span>
  )
}

/** Live preview (SCR-WRT-06) — the piece as a reader would meet it. */
function PreviewPane({ draft }) {
  const blocks = draft.body
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((text) => ({ type: 'p', text: text.trim() }))

  return (
    <div className="max-w-reading rounded-md border border-border bg-surface p-6">
      <p className="mb-4 font-sans text-ui-xs uppercase tracking-badge text-ink-secondary">
        Preview
      </p>
      <h1 className="font-serif text-h1 text-ink lg:text-h1-lg">
        {draft.title || 'Untitled draft'}
      </h1>
      {draft.dek && (
        <p className="mt-3 font-serif text-lede text-ink-secondary lg:text-lede-lg">{draft.dek}</p>
      )}
      <div className="mt-6">
        <ArticleBody blocks={blocks} />
      </div>
    </div>
  )
}

/** Version history (SCR-WRT-08) — one entry per successful autosave. */
function VersionHistory({ versions, onRestore }) {
  return (
    <section className="rounded-md border border-border bg-surface p-4">
      <h2 className="font-sans text-ui-md text-ink">Version history</h2>
      {versions.length === 0 ? (
        <p className="mt-2 font-sans text-ui-sm text-ink-secondary">
          Versions are kept each time your work autosaves. Start typing to create one.
        </p>
      ) : (
        <ul className="mt-3 flex flex-col gap-2">
          {versions.map((version, index) => (
            <li key={version.at} className="flex items-baseline justify-between gap-3">
              <span className="font-sans text-ui-sm text-ink-secondary">
                {relativeTime(version.at)}
                {index === 0 && ' · current'}
              </span>
              {index > 0 && (
                <button
                  type="button"
                  onClick={() => onRestore(version.snapshot)}
                  className="font-sans text-ui-sm text-accent hover:underline"
                >
                  Restore
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

/** Not part of the design — the only way to reach the save-failure state here. */
function PrototypeControls({ failSaves, onToggleFailSaves }) {
  return (
    <section className="rounded-md border border-dashed border-border-strong p-4">
      <h2 className="mb-2 font-sans text-ui-sm font-semibold text-ink">Prototype controls</h2>
      <Checkbox
        label="Make autosave fail"
        checked={failSaves}
        onChange={(event) => onToggleFailSaves(event.target.checked)}
      />
    </section>
  )
}
