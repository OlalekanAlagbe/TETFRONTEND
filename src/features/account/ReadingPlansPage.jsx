import { Link } from 'react-router-dom'
import EmptyState from '../../components/layout/EmptyState'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { useReader } from '../../context/ReaderContext'
import { readingPlans, getPlan, lastAvailableDay } from '../../data/readingPlans'
import { TODAY } from '../../data/appDate'

/**
 * My reading plans (SCR-ACC-10) and the plan catalogue in one place.
 *
 * The five states in the design — active, paused, completed, behind schedule,
 * empty — are computed from the enrolment rather than stored on it. "Behind"
 * in particular is a comparison between days elapsed since enrolling and days
 * actually completed, which means it changes on its own, the way it would in a
 * real app, instead of being a flag someone has to set.
 */
export default function ReadingPlansPage() {
  const { enrolments, enrol, setEnrolmentStatus, leavePlan } = useReader()

  const available = readingPlans.filter(
    (plan) => !enrolments.some((enrolment) => enrolment.planSlug === plan.slug)
  )

  return (
    <div>
      <h1 className="mb-5 font-serif text-h2 text-ink lg:text-h2-lg">Reading plans</h1>

      {enrolments.length === 0 ? (
        <EmptyState title="No reading plans yet" action={<Button to="/account/plans">Browse plans</Button>}>
          Enrol in a plan below to build a daily reading habit.
        </EmptyState>
      ) : (
        <ul className="mb-8 flex flex-col gap-4">
          {enrolments.map((enrolment) => {
            const plan = getPlan(enrolment.planSlug)
            if (!plan) return null
            const progress = describeProgress(plan, enrolment)

            return (
              <li key={enrolment.planSlug}>
                <Card>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <Badge tone={progress.tone}>{progress.label}</Badge>
                      <h2 className="mt-3 font-serif text-h4 text-ink">{plan.title}</h2>
                      <p className="mt-1 font-serif text-caption italic text-ink-secondary">
                        {progress.detail}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {enrolment.status === 'paused' ? (
                        <Button size="sm" onClick={() => setEnrolmentStatus(plan.slug, 'active')}>
                          Resume plan
                        </Button>
                      ) : progress.finished ? (
                        <Button size="sm" variant="secondary" to={`/account/plans/${plan.slug}/1`}>
                          Read again
                        </Button>
                      ) : (
                        <Button size="sm" to={`/account/plans/${plan.slug}/${enrolment.currentDay}`}>
                          {progress.behindBy > 0 ? 'Catch up now' : `Read Day ${enrolment.currentDay}`}
                        </Button>
                      )}
                      {enrolment.status === 'active' && !progress.finished && (
                        <Button size="sm" variant="tertiary" onClick={() => setEnrolmentStatus(plan.slug, 'paused')}>
                          Pause
                        </Button>
                      )}
                      <Button size="sm" variant="tertiary" onClick={() => leavePlan(plan.slug)}>
                        Leave
                      </Button>
                    </div>
                  </div>

                  <ProgressBar completed={enrolment.completedDays.length} total={plan.dayCount} />
                </Card>
              </li>
            )
          })}
        </ul>
      )}

      {available.length > 0 && (
        <>
          <h2 className="mb-3 font-sans text-ui-md text-ink">Plans you could join</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {available.map((plan) => (
              <li key={plan.slug}>
                <Card>
                  <h3 className="font-serif text-h4 text-ink">{plan.title}</h3>
                  <p className="mt-2 font-sans text-ui-sm text-ink-secondary">{plan.description}</p>
                  <p className="mt-2 font-serif text-caption italic text-ink-secondary">
                    {plan.dayCount} days · {lastAvailableDay(plan.slug)} written so far
                  </p>
                  <Button size="sm" className="mt-4" onClick={() => enrol(plan.slug)}>
                    Enrol
                  </Button>
                </Card>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

function ProgressBar({ completed, total }) {
  const percent = Math.round((completed / total) * 100)
  return (
    <div className="mt-4">
      <div aria-hidden="true" className="h-1 w-full overflow-hidden rounded-full bg-ink-tint">
        <span className="block h-full bg-accent" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-2 font-sans text-ui-xs text-ink-secondary">
        {completed} of {total} days complete
      </p>
    </div>
  )
}

/**
 * Turns an enrolment into the label the design shows.
 * Behind schedule = more days have passed since enrolling than have been read.
 */
function describeProgress(plan, enrolment) {
  const finished = enrolment.completedDays.length >= plan.dayCount

  if (finished) {
    return {
      label: 'Completed',
      tone: 'success',
      detail: `Completed ${plan.dayCount} of ${plan.dayCount}`,
      finished,
      behindBy: 0,
    }
  }

  if (enrolment.status === 'paused') {
    return {
      label: 'Paused',
      tone: 'neutral',
      detail: `Paused at Day ${enrolment.currentDay} of ${plan.dayCount}`,
      finished,
      behindBy: 0,
    }
  }

  const daysElapsed = Math.floor((TODAY - new Date(`${enrolment.enrolledAt}T08:00:00`)) / 86400000) + 1
  const behindBy = Math.max(0, daysElapsed - enrolment.completedDays.length - 1)

  return {
    label: behindBy > 0 ? 'Behind' : 'Active',
    tone: behindBy > 0 ? 'warning' : 'accent',
    detail:
      behindBy > 0
        ? `Day ${enrolment.currentDay} of ${plan.dayCount} · ${behindBy} day${behindBy === 1 ? '' : 's'} behind`
        : `Day ${enrolment.currentDay} of ${plan.dayCount}`,
    finished,
    behindBy,
  }
}
