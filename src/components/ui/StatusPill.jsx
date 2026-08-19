import { cx } from '../../utils/cx'

/**
 * StatusPill — where a piece of content sits in the editorial workflow.
 *
 * These six are the real content states from the screen map (draft → in review
 * → changes requested → scheduled → published → archived), not generic labels,
 * and the same vocabulary is used by the authoring, editorial and admin
 * surfaces. The dot is decorative; the word carries the meaning.
 */

const statuses = {
  draft: { label: 'Draft', classes: 'bg-ink-tint text-ink-secondary border-transparent' },
  review: { label: 'In review', classes: 'bg-warning-tint text-warning border-transparent' },
  changes: { label: 'Changes requested', classes: 'bg-danger-tint text-danger border-transparent' },
  scheduled: { label: 'Scheduled', classes: 'bg-accent-tint text-accent border-transparent' },
  published: { label: 'Published', classes: 'bg-success-tint text-success border-transparent' },
  archived: { label: 'Archived', classes: 'bg-transparent text-ink-secondary border-border-strong' },
}

export default function StatusPill({ status, className }) {
  const config = statuses[status]
  if (!config) return null

  return (
    <span
      className={cx(
        'inline-flex items-center gap-2 rounded-full border px-3 py-2',
        'font-sans text-ui-xs font-semibold',
        config.classes,
        className
      )}
    >
      <span aria-hidden="true" className="h-[0.4rem] w-[0.4rem] rounded-full bg-current" />
      {config.label}
    </span>
  )
}

/** Exported so other modules can label a status without duplicating the strings. */
export const statusLabels = Object.fromEntries(
  Object.entries(statuses).map(([key, value]) => [key, value.label])
)
