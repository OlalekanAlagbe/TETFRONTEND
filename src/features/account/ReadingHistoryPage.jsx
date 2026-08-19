import { useState } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../../components/layout/EmptyState'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Modal from '../../components/ui/Modal'
import Notice from '../../components/ui/Notice'
import Checkbox from '../../components/ui/Checkbox'
import { useReader } from '../../context/ReaderContext'
import { authorName } from '../../data/authors'
import { relativeTime } from '../../data/appDate'

/**
 * Reading history (SCR-ACC-09).
 *
 * States: populated, empty, tracking disabled, cleared.
 *
 * Turning tracking off is a real switch, not a preference that gets ignored:
 * `recordRead` in ReaderContext checks it before writing anything, so nothing
 * new is recorded while it's off. That's the only honest way to offer it.
 */
export default function ReadingHistoryPage() {
  const { history, clearHistory, preferences, updatePreferences } = useReader()
  const [confirmingClear, setConfirmingClear] = useState(false)
  const [justCleared, setJustCleared] = useState(false)

  const tracking = preferences.historyTracking

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <h1 className="font-serif text-h2 text-ink lg:text-h2-lg">Reading history</h1>
        {history.length > 0 && (
          <Button variant="secondary" size="sm" onClick={() => setConfirmingClear(true)}>
            Clear history
          </Button>
        )}
      </div>

      {justCleared && (
        <Notice tone="info" title="Reading history cleared" className="mb-5">
          Everything recorded before now has been removed from this device.
        </Notice>
      )}

      <div className="mb-5 rounded-md border border-border bg-surface p-4">
        <Checkbox
          label="Record what I read"
          checked={tracking}
          onChange={(event) => updatePreferences({ historyTracking: event.target.checked })}
        />
        <p className="mt-2 font-sans text-ui-sm text-ink-secondary">
          {tracking
            ? 'Used to pick up where you left off and to suggest related reading.'
            : "Nothing new is being recorded. Your existing history is kept until you clear it."}
        </p>
      </div>

      {history.length === 0 ? (
        <EmptyState
          title={tracking ? 'Nothing read yet' : 'History tracking is off'}
          action={<Button to="/articles">Browse articles</Button>}
        >
          {tracking
            ? 'Articles, devotionals and sermons you open will be listed here.'
            : 'Turn recording back on above if you want your reading listed here.'}
        </EmptyState>
      ) : (
        <ul className="border-t border-border">
          {history.map((item) => (
            <li key={item.path} className="flex flex-wrap items-baseline gap-3 border-b border-border py-3">
              <Badge tone="accent">{item.kindLabel}</Badge>
              <Link
                to={item.path}
                className="min-w-0 flex-1 font-serif text-h4 text-ink no-underline hover:underline"
              >
                {item.title}
              </Link>
              <span className="font-serif text-caption italic text-ink-secondary">
                {authorName(item.author)} · {relativeTime(item.readAt)}
              </span>
            </li>
          ))}
        </ul>
      )}

      <Modal
        open={confirmingClear}
        onClose={() => setConfirmingClear(false)}
        title="Clear your reading history?"
        destructive
        actions={
          <>
            <Button variant="tertiary" onClick={() => setConfirmingClear(false)}>
              Keep history
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                clearHistory()
                setConfirmingClear(false)
                setJustCleared(true)
              }}
            >
              Clear history
            </Button>
          </>
        }
      >
        This removes every item from the list and can't be undone. Your bookmarks and reading plans
        are not affected.
      </Modal>
    </div>
  )
}
