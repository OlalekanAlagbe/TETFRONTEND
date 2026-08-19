import Card from '../../components/ui/Card'
import { formatMoney, getFund } from '../../data/giving'

/**
 * The running total, visible at every step before submitting.
 *
 * A donor should never reach a payment screen unsure what they're about to be
 * charged, so the fee line appears as soon as it applies rather than being
 * revealed at the end.
 */
export default function GivingSummary({ gift, fee, total }) {
  if (!gift.amount) {
    return (
      <Card>
        <h2 className="font-sans text-ui-md text-ink">Your gift</h2>
        <p className="mt-2 font-sans text-ui-sm text-ink-secondary">
          Choose an amount to see the summary.
        </p>
      </Card>
    )
  }

  return (
    <Card>
      <h2 className="font-sans text-ui-md text-ink">Your gift</h2>

      <dl className="mt-4 flex flex-col gap-2 font-sans text-ui-sm">
        <Row label={gift.frequency === 'monthly' ? 'Monthly gift' : 'One-time gift'}>
          {formatMoney(gift.amount, gift.currency)}
        </Row>

        {gift.coverFee && (
          <Row label="Processing fee (covered)">+{formatMoney(fee, gift.currency)}</Row>
        )}

        <Row label="Designated to">{getFund(gift.fund)?.name}</Row>

        <div className="mt-2 flex items-baseline justify-between border-t border-border pt-3">
          <dt className="font-semibold text-ink">Total today</dt>
          <dd className="font-serif text-h4 text-ink">{formatMoney(total, gift.currency)}</dd>
        </div>
      </dl>

      {!gift.coverFee && (
        <p className="mt-3 font-sans text-ui-xs text-ink-secondary">
          {formatMoney(fee, gift.currency)} of this goes to processing fees unless you choose to
          cover them.
        </p>
      )}
    </Card>
  )
}

function Row({ label, children }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-ink-secondary">{label}</dt>
      <dd className="text-ink">{children}</dd>
    </div>
  )
}
