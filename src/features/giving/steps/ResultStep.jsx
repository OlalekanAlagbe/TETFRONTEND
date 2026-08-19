import Button from '../../../components/ui/Button'
import Notice from '../../../components/ui/Notice'
import { useAuth } from '../../../context/AuthContext'
import { formatMoney, getFund, outcomes, nextChargeDate } from '../../../data/giving'
import { TODAY, formatDate } from '../../../data/appDate'

/**
 * Donation success (SCR-GIV-05), failure (SCR-GIV-06), and the recurring
 * confirmation (SCR-GIV-08).
 *
 * The failure copy is the part that matters. Every message says whether money
 * moved, because "payment failed" leaves a donor wondering if they've been
 * charged — and the honest answer differs by failure: a decline charges
 * nothing, a network drop genuinely might have gone through, and a timeout may
 * still succeed later. Each one gets its own sentence rather than a shared
 * "something went wrong".
 */
export default function ResultStep({ gift, total, outcome, onRetry, onStartOver }) {
  const { signedIn } = useAuth()

  if (outcome === 'success') {
    return (
      <div className="mx-auto max-w-reading py-8 text-center">
        <p aria-hidden="true" className="font-serif text-h1 text-success">
          ✓
        </p>
        <h1 className="mt-3 font-serif text-h2 text-ink lg:text-h2-lg">
          Thank you, {gift.name.split(' ')[0]}
        </h1>
        <p className="mt-3 font-serif text-lede text-ink-secondary lg:text-lede-lg">
          Your {formatMoney(total, gift.currency)}{' '}
          {gift.frequency === 'monthly' ? 'monthly gift' : 'gift'} to the{' '}
          {getFund(gift.fund)?.name} is confirmed.
        </p>

        <div className="mt-6 text-left">
          <Notice tone="info" title="Sending your receipt">
            {/* mock: no email is sent. */}
            It'll arrive at {gift.email} shortly. Keep it — it's your record of the gift.
          </Notice>

          {gift.frequency === 'monthly' && (
            <Notice tone="info" title="Your next charge" className="mt-4">
              {formatMoney(total, gift.currency)} on{' '}
              {formatDate(nextChargeDate(TODAY))}, and the same day each month after that. We'll
              email you three days before every charge, and you can pause or stop it any time.
            </Notice>
          )}

          {!signedIn && (
            <Notice tone="info" title="Want this in your giving history?" className="mt-4">
              Create a free account with {gift.email} and future gifts will be listed there.
            </Notice>
          )}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button to="/">Return to GreatGod</Button>
          {signedIn && (
            <Button variant="secondary" to="/account/donations">
              View your giving
            </Button>
          )}
        </div>
      </div>
    )
  }

  const failure = outcomes[outcome]

  return (
    <div className="mx-auto max-w-reading py-8 text-center">
      <p aria-hidden="true" className="font-serif text-h1 text-danger">
        {outcome === 'timeout' ? '⏱' : '✕'}
      </p>
      <h1 className="mt-3 font-serif text-h2 text-ink lg:text-h2-lg">{failure.title}</h1>
      <p className="mt-3 max-w-reading font-sans text-ui-base text-ink-secondary">
        {failure.message}
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {failure.retryable && <Button onClick={onRetry}>Try a different method</Button>}
        <Button variant={failure.retryable ? 'secondary' : 'primary'} onClick={onStartOver}>
          Start over
        </Button>
        <Button variant="tertiary" to="/">
          Return to GreatGod
        </Button>
      </div>
    </div>
  )
}
