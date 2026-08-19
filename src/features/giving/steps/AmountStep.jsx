import { useState } from 'react'
import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import Select from '../../../components/ui/Select'
import Radio from '../../../components/ui/Radio'
import { currencies, funds, formatMoney } from '../../../data/giving'
import { cx } from '../../../utils/cx'

/**
 * Amount selection (SCR-GIV-01).
 *
 * States: idle, preset selected, custom amount, below minimum, currency
 * switched, one-off vs monthly, fund designation.
 *
 * Switching currency clears the amount rather than converting it. ₦10,000 is
 * not $10,000, and silently carrying the number across would be worse than
 * asking again.
 */
export default function AmountStep({ gift, onChange, onNext }) {
  const [customAmount, setCustomAmount] = useState('')
  const [usingCustom, setUsingCustom] = useState(false)

  const currency = currencies[gift.currency]
  const belowMinimum = gift.amount !== null && gift.amount < currency.minimum

  function pickPreset(amount) {
    setUsingCustom(false)
    setCustomAmount('')
    onChange({ amount })
  }

  function pickCustom(value) {
    setCustomAmount(value)
    const parsed = Number(value)
    onChange({ amount: value === '' || Number.isNaN(parsed) ? null : parsed })
  }

  function switchCurrency(code) {
    setUsingCustom(false)
    setCustomAmount('')
    onChange({
      currency: code,
      amount: null,
      // Mobile money doesn't exist for USD, so don't carry a now-invalid choice.
      method: currencies[code].methods.includes(gift.method) ? gift.method : 'card',
    })
  }

  return (
    <div className="max-w-reading">
      <fieldset className="mb-6">
        <legend className="mb-3 font-sans text-ui-md text-ink">How often?</legend>
        <div className="flex gap-3">
          {[
            { id: 'once', label: 'One-time' },
            { id: 'monthly', label: 'Monthly' },
          ].map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange({ frequency: option.id })}
              aria-pressed={gift.frequency === option.id}
              className={cx(
                'rounded-full border px-5 py-2 font-sans text-ui-base font-semibold',
                gift.frequency === option.id
                  ? 'border-transparent bg-accent text-accent-fill-text'
                  : 'border-border-strong text-ink hover:bg-ink-tint'
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mb-6">
        <Select
          label="Currency"
          options={Object.values(currencies).map((entry) => ({
            value: entry.code,
            label: entry.label,
          }))}
          value={gift.currency}
          onChange={(event) => switchCurrency(event.target.value)}
        />
      </div>

      <fieldset className="mb-6">
        <legend className="mb-3 font-sans text-ui-md text-ink">How much?</legend>
        <div className="flex flex-wrap gap-3">
          {currency.presets.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => pickPreset(preset)}
              aria-pressed={!usingCustom && gift.amount === preset}
              className={cx(
                'rounded-md border px-5 py-3 font-sans text-ui-base font-semibold',
                !usingCustom && gift.amount === preset
                  ? 'border-transparent bg-accent text-accent-fill-text'
                  : 'border-border-strong text-ink hover:bg-ink-tint'
              )}
            >
              {formatMoney(preset, gift.currency)}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setUsingCustom(true)
              onChange({ amount: null })
            }}
            aria-pressed={usingCustom}
            className={cx(
              'rounded-md border px-5 py-3 font-sans text-ui-base font-semibold',
              usingCustom
                ? 'border-transparent bg-accent text-accent-fill-text'
                : 'border-border-strong text-ink hover:bg-ink-tint'
            )}
          >
            Other
          </button>
        </div>

        {usingCustom && (
          <Input
            label={`Amount (${currency.symbol})`}
            type="number"
            inputMode="decimal"
            min={currency.minimum}
            value={customAmount}
            onChange={(event) => pickCustom(event.target.value)}
            error={
              belowMinimum
                ? `The minimum gift is ${formatMoney(currency.minimum, gift.currency)}.`
                : undefined
            }
            className="mt-4"
          />
        )}
      </fieldset>

      <fieldset className="mb-6">
        <legend className="mb-3 font-sans text-ui-md text-ink">Designate to</legend>
        <div className="flex flex-col gap-4">
          {funds.map((fund) => (
            <div key={fund.id}>
              <Radio
                name="fund"
                label={fund.name}
                checked={gift.fund === fund.id}
                onChange={() => onChange({ fund: fund.id })}
              />
              <p className="ml-8 mt-1 font-sans text-ui-sm text-ink-secondary">
                {fund.description}
              </p>
            </div>
          ))}
        </div>
      </fieldset>

      <Button onClick={onNext} disabled={!gift.amount || belowMinimum}>
        {gift.amount && !belowMinimum
          ? `Continue with ${formatMoney(gift.amount, gift.currency)}`
          : 'Continue'}
      </Button>
    </div>
  )
}
