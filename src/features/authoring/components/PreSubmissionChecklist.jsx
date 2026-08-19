import Badge from '../../../components/ui/Badge'
import { cx } from '../../../utils/cx'
import { checklistFor } from '../submissionRules'

/**
 * Pre-submission checklist (SCR-WRT-10).
 *
 * Three states, all computed from the piece itself: all passed, blocked by
 * mandatory failures, and passing-with-suggestions.
 *
 * The heading counts the failures rather than saying "some issues" — an author
 * who knows there are exactly two things left will fix them; one who is told
 * "there are problems" goes looking for a list they've already been shown.
 */
export default function PreSubmissionChecklist({ submission }) {
  const rules = checklistFor(submission)
  const blocking = rules.filter((rule) => rule.required && !rule.passed)
  const advisory = rules.filter((rule) => !rule.required && !rule.passed)

  const heading = blocking.length
    ? `${blocking.length} thing${blocking.length === 1 ? '' : 's'} to fix before submitting`
    : advisory.length
      ? `Ready to submit — ${advisory.length} suggestion${advisory.length === 1 ? '' : 's'}`
      : 'Ready to submit'

  return (
    <section
      className={cx(
        'rounded-md border p-4',
        blocking.length ? 'border-danger bg-danger-tint' : 'border-border bg-surface'
      )}
    >
      <h2 className="font-sans text-ui-md text-ink">{heading}</h2>

      <ul className="mt-3 flex flex-col gap-3">
        {rules.map((rule) => (
          <li key={rule.id} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className={cx(
                'mt-px flex-none font-sans text-ui-sm',
                rule.passed ? 'text-success' : rule.required ? 'text-danger' : 'text-warning'
              )}
            >
              {rule.passed ? '✓' : '○'}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-2">
                <span
                  className={cx(
                    'font-sans text-ui-base',
                    rule.passed ? 'text-ink-secondary' : 'text-ink'
                  )}
                >
                  {rule.label}
                </span>
                {!rule.passed && (
                  <Badge tone={rule.required ? 'danger' : 'warning'}>
                    {rule.required ? 'Required' : 'Suggested'}
                  </Badge>
                )}
              </span>
              {!rule.passed && (
                <span className="mt-1 block font-sans text-ui-sm text-ink-secondary">
                  {rule.help}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
