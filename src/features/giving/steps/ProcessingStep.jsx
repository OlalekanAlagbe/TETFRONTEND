import { useEffect, useState } from 'react'
import Notice from '../../../components/ui/Notice'
import { formatMoney } from '../../../data/giving'

/**
 * Payment processing (SCR-GIV-04).
 *
 * The design has four states here and they're sequential, not alternatives:
 * submitting → (for bank transfer) redirecting → polling → done. This walks
 * through them on a timer so the sequence is visible.
 *
 * Two things this screen must never do, and doesn't:
 *   - offer a way to submit again (that's how double charges happen)
 *   - let a stall look like a failure. The timeout copy says explicitly that
 *     the gift may still succeed and not to retry.
 *
 * mock: the phases are setTimeouts. A real flow would open the processor's
 * checkout, then poll its status endpoint — or better, wait for a server-side
 * webhook, since the browser can be closed mid-payment and the charge still
 * completes.
 */

const PHASES = {
  submitting: 'Processing your {amount} gift…',
  redirecting: 'Redirecting to your bank to confirm payment…',
  polling: 'Confirming with your bank — this can take up to 30 seconds.',
}

export default function ProcessingStep({ gift, total, onCompleted }) {
  const [phase, setPhase] = useState('submitting')

  useEffect(() => {
    // Bank transfer goes via the bank's own screen; card and mobile money don't.
    const sequence =
      gift.method === 'transfer'
        ? ['submitting', 'redirecting', 'polling']
        : ['submitting', 'polling']

    const timers = []
    sequence.forEach((name, index) => {
      timers.push(setTimeout(() => setPhase(name), index * 1200))
    })

    timers.push(
      setTimeout(() => onCompleted(gift.outcome), sequence.length * 1200 + 800)
    )

    return () => timers.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="mx-auto max-w-reading py-9 text-center">
      <span
        aria-hidden="true"
        className="mx-auto mb-5 block h-7 w-7 animate-spin rounded-full border-lg border-accent border-t-transparent"
      />

      <p role="status" className="font-serif text-h3 text-ink lg:text-h3-lg">
        {PHASES[phase].replace('{amount}', formatMoney(total, gift.currency))}
      </p>

      <Notice tone="info" title="Don't close this page" className="mt-6 text-left">
        Leaving now won't cancel the payment — it just means you won't see the result here. Your
        receipt still goes to {gift.email}.
      </Notice>
    </div>
  )
}
