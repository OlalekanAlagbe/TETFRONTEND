import { authorName } from '../../../data/authors'
import { relativeTime } from '../../../data/appDate'

/**
 * Workflow history per item (SCR-EDT-12).
 *
 * Every entry is written by `patch` in WorkflowContext, which is the only way
 * a submission can change. That's what makes this a record rather than a
 * decoration — there's no second code path that could move a piece without
 * appearing here.
 */
export default function AuditTrail({ entries = [] }) {
  if (entries.length === 0) return null

  return (
    <section className="rounded-md border border-border bg-surface p-4">
      <h2 className="mb-3 font-sans text-ui-md text-ink">History</h2>
      <ol className="flex flex-col gap-3">
        {[...entries].reverse().map((entry, index) => (
          <li key={`${entry.at}-${index}`} className="border-l-lg border-border pl-3">
            <p className="font-sans text-ui-sm font-semibold text-ink">{entry.action}</p>
            <p className="font-serif text-caption italic text-ink-secondary">
              {authorName(entry.by)} · {relativeTime(entry.at)}
            </p>
            {entry.note && (
              <p className="mt-1 font-sans text-ui-sm text-ink-secondary">"{entry.note}"</p>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
