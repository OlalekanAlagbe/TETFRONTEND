import { Link, useParams } from 'react-router-dom'
import ErrorState from '../../components/layout/ErrorState'
import Button from '../../components/ui/Button'
import Notice from '../../components/ui/Notice'
import ScriptureRef, { ScriptureBlock } from '../../components/ui/ScriptureRef'
import { useReader } from '../../context/ReaderContext'
import { getPlan, getPlanDay, lastAvailableDay } from '../../data/readingPlans'

/**
 * Reading plan day view (SCR-ACC-11).
 *
 * States: today's reading, already complete, a day that hasn't been written
 * yet (locked), and the end of the plan.
 *
 * Marking a day complete advances `currentDay`, which is what makes the plan
 * list on the previous screen move — one piece of state, two screens agreeing.
 */
export default function ReadingPlanDayPage() {
  const { planSlug, day } = useParams()
  const dayNumber = Number(day)
  const { enrolmentFor, completeDay } = useReader()

  const plan = getPlan(planSlug)
  const enrolment = enrolmentFor(planSlug)
  const reading = getPlanDay(planSlug, dayNumber)

  if (!plan) return <ErrorState code={404} />

  if (!enrolment) {
    return (
      <Notice
        tone="info"
        title="You're not enrolled in this plan"
        action={<Button to="/account/plans">Back to plans</Button>}
      >
        Enrol in {plan.title} to start reading it day by day.
      </Notice>
    )
  }

  // A day beyond what's been written isn't an error — it's the next instalment.
  if (!reading) {
    return (
      <div>
        <PlanHeader plan={plan} />
        <Notice
          tone="info"
          title={`Day ${dayNumber} isn't available yet`}
          action={<Button to={`/account/plans/${plan.slug}/${lastAvailableDay(plan.slug)}`}>Go to the latest day</Button>}
        >
          {/* mock: in a real plan the remaining days exist and unlock on a
              schedule. Here only the written days exist at all. */}
          Days are published one at a time. {lastAvailableDay(plan.slug)} of {plan.dayCount} are
          ready so far.
        </Notice>
      </div>
    )
  }

  const complete = enrolment.completedDays.includes(dayNumber)
  const nextDay = dayNumber + 1
  const hasNext = nextDay <= plan.dayCount

  return (
    <div className="max-w-reading">
      <PlanHeader plan={plan} />

      <p className="mt-5 font-sans text-ui-sm text-ink-secondary">
        Day {reading.day} of {plan.dayCount}
      </p>
      <h1 className="mt-1 font-serif text-h1 text-ink lg:text-h1-lg">{reading.title}</h1>

      <div className="mt-4">
        <ScriptureRef reference={reading.reference} translation={reading.translation} />
      </div>

      <ScriptureBlock>"{reading.passage}"</ScriptureBlock>

      <div className="prose-reading">
        <p>{reading.reflection}</p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {complete ? (
          <>
            <p className="font-sans text-ui-base font-semibold text-success">
              Day {reading.day} complete ✓
            </p>
            {hasNext && (
              <Button to={`/account/plans/${plan.slug}/${nextDay}`}>Continue to Day {nextDay}</Button>
            )}
          </>
        ) : (
          <Button onClick={() => completeDay(plan.slug, dayNumber)}>
            Mark Day {reading.day} complete
          </Button>
        )}
      </div>

      {complete && !hasNext && (
        <Notice tone="info" title="You finished the plan" className="mt-6">
          {plan.dayCount} of {plan.dayCount} days complete. Well done.
        </Notice>
      )}

      <nav className="mt-8 flex justify-between border-t border-border pt-5 font-sans text-ui-sm">
        {dayNumber > 1 ? (
          <Link to={`/account/plans/${plan.slug}/${dayNumber - 1}`} className="text-accent hover:underline">
            ← Day {dayNumber - 1}
          </Link>
        ) : (
          <span className="text-ink-secondary">Start of the plan</span>
        )}
        {hasNext ? (
          <Link to={`/account/plans/${plan.slug}/${nextDay}`} className="text-accent hover:underline">
            Day {nextDay} →
          </Link>
        ) : (
          <span className="text-ink-secondary">Last day</span>
        )}
      </nav>
    </div>
  )
}

function PlanHeader({ plan }) {
  return (
    <Link to="/account/plans" className="font-sans text-ui-sm text-accent no-underline hover:underline">
      ← {plan.title}
    </Link>
  )
}
