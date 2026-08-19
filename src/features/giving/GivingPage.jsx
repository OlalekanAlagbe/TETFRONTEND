import { useState } from 'react'
import PageShell from '../../components/layout/PageShell'
import Notice from '../../components/ui/Notice'
import Button from '../../components/ui/Button'
import AmountStep from './steps/AmountStep'
import DonorDetailsStep from './steps/DonorDetailsStep'
import PaymentMethodStep from './steps/PaymentMethodStep'
import ProcessingStep from './steps/ProcessingStep'
import ResultStep from './steps/ResultStep'
import GivingSummary from './GivingSummary'
import { useAuth } from '../../context/AuthContext'
import { useReader } from '../../context/ReaderContext'
import { currencies, formatMoney, nextChargeDate } from '../../data/giving'
import { TODAY, toDateKey } from '../../data/appDate'

/**
 * The giving flow (SCR-GIV-01 to 08), as one route with five steps.
 *
 * Steps are internal state rather than separate URLs on purpose. A payment
 * flow with a back button is how you get duplicate charges: the browser
 * re-entering /give/payment after a card was already charged is exactly the
 * problem SCR-GIV-07 exists to guard against. Keeping the flow in one place
 * means there is one copy of "has this gift already been submitted?", and it
 * can't be bypassed by navigation.
 *
 * ⚠ mock: no payment processor is involved at any point. There is no card
 * field, and the outcome is chosen from a dropdown before submitting. A real
 * implementation would never see card details in its own DOM — it would mount
 * the processor's hosted fields (Paystack, Stripe Elements, Flutterwave) in an
 * iframe, so the card number never touches this origin and PCI scope stays with
 * the processor. The money would be confirmed by a server-side webhook, not by
 * the browser, because a client can always lie about having paid.
 */

const STEPS = ['amount', 'details', 'method', 'processing', 'result']

const emptyGift = {
  currency: 'NGN',
  amount: null,
  frequency: 'once', // 'once' | 'monthly'
  fund: 'general',
  name: '',
  email: '',
  anonymous: false,
  coverFee: false,
  method: 'card',
  outcome: 'success', // prototype control — see ProcessingStep
}

export default function GivingPage() {
  const { user, signedIn } = useAuth()
  const { donations, addDonation } = useReader()

  const [step, setStep] = useState('amount')
  const [gift, setGift] = useState(() => ({
    ...emptyGift,
    name: user?.name ?? '',
    email: user?.email ?? '',
  }))
  const [result, setResult] = useState(null)

  // SCR-GIV-07: a gift completed moments ago, before this one. Anything the
  // reader starts now would be a second charge, so say so before they finish.
  const recentGift = donations.find(
    (donation) => Date.now() - new Date(donation.createdAt).getTime() < 5 * 60 * 1000
  )

  function update(changes) {
    setGift((current) => ({ ...current, ...changes }))
  }

  function handleCompleted(outcome) {
    setResult(outcome)
    setStep('result')

    if (outcome === 'success') {
      // Only a signed-in donor gets a record — a guest gift has no account to
      // attach to, which is exactly why the details step asks for an email.
      if (signedIn) {
        addDonation({
          id: `d-${Date.now()}`,
          amount: total,
          currency: gift.currency,
          fund: gift.fund,
          frequency: gift.frequency,
          method: gift.method,
          status: gift.frequency === 'monthly' ? 'active' : 'completed',
          createdAt: new Date().toISOString(),
          nextChargeOn: gift.frequency === 'monthly' ? nextChargeDate(TODAY) : null,
          anonymous: gift.anonymous,
        })
      }
    }
  }

  function startOver() {
    setGift({ ...emptyGift, name: user?.name ?? '', email: user?.email ?? '' })
    setResult(null)
    setStep('amount')
  }

  const fee = gift.amount ? currencies[gift.currency].fee(gift.amount) : 0
  const total = gift.amount ? (gift.coverFee ? gift.amount + fee : gift.amount) : 0

  return (
    <PageShell width="page">
      <div className="grid gap-8 lg:grid-cols-[1fr_18rem]">
        <div className="min-w-0">
          {step !== 'processing' && step !== 'result' && (
            <>
              <h1 className="font-serif text-h1 text-ink lg:text-h1-lg">Give</h1>
              <p className="mt-3 max-w-reading font-serif text-lede text-ink-secondary lg:text-lede-lg">
                No content on GreatGod is ever behind a paywall. Your gift keeps it that way.
              </p>
              <StepIndicator step={step} />
            </>
          )}

          {recentGift && step === 'amount' && (
            <Notice tone="warning" title="You gave a few minutes ago" className="mb-6">
              Your {formatMoney(recentGift.amount, recentGift.currency)} gift on{' '}
              {toDateKey(new Date(recentGift.createdAt))} is confirmed. Continuing here would be a
              second, separate gift.
            </Notice>
          )}

          {step === 'amount' && (
            <AmountStep gift={gift} onChange={update} onNext={() => setStep('details')} />
          )}

          {step === 'details' && (
            <DonorDetailsStep
              gift={gift}
              fee={fee}
              onChange={update}
              onBack={() => setStep('amount')}
              onNext={() => setStep('method')}
            />
          )}

          {step === 'method' && (
            <PaymentMethodStep
              gift={gift}
              total={total}
              onChange={update}
              onBack={() => setStep('details')}
              onNext={() => setStep('processing')}
            />
          )}

          {step === 'processing' && (
            <ProcessingStep gift={gift} total={total} onCompleted={handleCompleted} />
          )}

          {step === 'result' && (
            <ResultStep
              gift={gift}
              total={total}
              outcome={result}
              onRetry={() => setStep('method')}
              onStartOver={startOver}
            />
          )}
        </div>

        {step !== 'processing' && step !== 'result' && (
          <aside>
            <GivingSummary gift={gift} fee={fee} total={total} />
            <p className="mt-4 font-sans text-ui-sm text-ink-secondary">
              GreatGod publishes what it spends.{' '}
              <Button variant="tertiary" size="sm" to="/give/transparency" className="px-0">
                See the breakdown
              </Button>
            </p>
          </aside>
        )}
      </div>
    </PageShell>
  )
}

/** Where you are in the flow. Steps you've passed are named, not numbered. */
function StepIndicator({ step }) {
  const labels = { amount: 'Amount', details: 'Your details', method: 'Payment' }
  const visible = STEPS.filter((id) => labels[id])
  const currentIndex = visible.indexOf(step)

  return (
    <ol className="my-6 flex flex-wrap gap-4 font-sans text-ui-sm">
      {visible.map((id, index) => (
        <li
          key={id}
          aria-current={index === currentIndex ? 'step' : undefined}
          className={
            index === currentIndex
              ? 'font-semibold text-ink'
              : index < currentIndex
                ? 'text-success'
                : 'text-ink-secondary'
          }
        >
          {index < currentIndex && '✓ '}
          {labels[id]}
        </li>
      ))}
    </ol>
  )
}
