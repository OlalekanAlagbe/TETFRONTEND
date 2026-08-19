import Button from '../../../components/ui/Button'
import Radio from '../../../components/ui/Radio'
import Select from '../../../components/ui/Select'
import Notice from '../../../components/ui/Notice'
import { currencies, paymentMethods, outcomes, formatMoney } from '../../../data/giving'
import { cx } from '../../../utils/cx'

/**
 * Payment method (SCR-GIV-03) — card, bank transfer, mobile money, and the
 * "unavailable in your region" state.
 *
 * Unavailable methods are shown greyed with a reason rather than hidden. A
 * donor who has used mobile money before and can't find it will assume the site
 * is broken; telling them it isn't offered for this currency answers the
 * question before they ask it.
 *
 * ⚠ mock: there is no card form here, and that is not a shortcut — it's what a
 * correct implementation looks like from this file's point of view. Card
 * details would be collected by the processor's own hosted fields in an iframe
 * (Paystack Inline, Stripe Elements), so the number never enters this app's DOM
 * and this origin stays out of PCI scope.
 */
export default function PaymentMethodStep({ gift, total, onChange, onBack, onNext }) {
  const available = currencies[gift.currency].methods

  return (
    <div className="max-w-reading">
      <h2 className="mb-5 font-serif text-h3 text-ink lg:text-h3-lg">Payment method</h2>

      <div className="flex flex-col gap-4">
        {paymentMethods.map((method) => {
          const unavailable = !available.includes(method.id)
          return (
            <div
              key={method.id}
              className={cx(
                'rounded-md border p-4',
                gift.method === method.id && !unavailable
                  ? 'border-md border-accent'
                  : 'border-border'
              )}
            >
              <Radio
                name="payment-method"
                label={method.label}
                checked={gift.method === method.id}
                disabled={unavailable}
                onChange={() => onChange({ method: method.id })}
              />
              <p className="ml-8 mt-1 font-sans text-ui-sm text-ink-secondary">
                {unavailable
                  ? `Not available for ${gift.currency} gifts in your region`
                  : method.description}
              </p>
            </div>
          )
        })}
      </div>

      <PrototypeOutcomeControl gift={gift} onChange={onChange} />

      {gift.frequency === 'monthly' && (
        <Notice tone="info" title="This sets up a monthly gift" className="mt-5">
          You'll be charged {formatMoney(total, gift.currency)} today and on the same day each
          month. We'll email you before every charge, and you can stop it any time from your
          account.
        </Notice>
      )}

      <div className="mt-6 flex gap-3">
        <Button variant="tertiary" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext}>Give {formatMoney(total, gift.currency)}</Button>
      </div>
    </div>
  )
}

/**
 * Not part of the design — prototype scaffolding.
 *
 * With no processor to decline anything, the only way to demonstrate the
 * failure screens is to choose the outcome up front. Every option is a real
 * response a processor returns.
 */
function PrototypeOutcomeControl({ gift, onChange }) {
  return (
    <div className="mt-6 rounded-md border border-dashed border-border-strong p-4">
      <Select
        label="Simulated outcome (prototype only)"
        hint="No payment is taken. This chooses what the fake processor returns."
        options={Object.values(outcomes).map((outcome) => ({
          value: outcome.id,
          label: outcome.label,
        }))}
        value={gift.outcome}
        onChange={(event) => onChange({ outcome: event.target.value })}
        className="max-w-none"
      />
    </div>
  )
}
