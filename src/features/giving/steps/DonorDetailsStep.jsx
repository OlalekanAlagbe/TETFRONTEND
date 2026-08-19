import { useState } from 'react'
import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import Checkbox from '../../../components/ui/Checkbox'
import Notice from '../../../components/ui/Notice'
import { useAuth } from '../../../context/AuthContext'
import { formatMoney } from '../../../data/giving'

/**
 * Donor details (SCR-GIV-02).
 *
 * States: guest, prefilled for a signed-in donor, anonymous, invalid email,
 * and the fee-cover toggle with its effect shown.
 *
 * Email is required even when giving anonymously, and the copy says why:
 * anonymous means "don't publish my name", not "don't send me a receipt".
 * Conflating the two is how donors lose their tax receipt.
 */
export default function DonorDetailsStep({ gift, fee, onChange, onBack, onNext }) {
  const { signedIn } = useAuth()
  const [touched, setTouched] = useState({})

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(gift.email)
  const canContinue = gift.name.trim() !== '' && emailValid

  return (
    <div className="max-w-reading">
      <h2 className="mb-5 font-serif text-h3 text-ink lg:text-h3-lg">Your details</h2>

      {!signedIn && (
        <Notice tone="info" title="Giving as a guest" className="mb-5">
          You don't need an account to give. If you have one,{' '}
          <a href="/login" className="text-accent underline">
            log in
          </a>{' '}
          and this gift will appear in your giving history.
        </Notice>
      )}

      <div className="flex flex-col gap-5">
        <Input
          label="Full name"
          autoComplete="name"
          value={gift.name}
          onChange={(event) => onChange({ name: event.target.value })}
          onBlur={() => setTouched((current) => ({ ...current, name: true }))}
          error={touched.name && !gift.name.trim() ? 'Enter the name for the receipt.' : undefined}
          className="max-w-none"
          required
        />

        <Input
          label="Email"
          type="email"
          autoComplete="email"
          hint="Your receipt goes here. We won't add you to anything."
          value={gift.email}
          onChange={(event) => onChange({ email: event.target.value })}
          onBlur={() => setTouched((current) => ({ ...current, email: true }))}
          error={
            touched.email && !emailValid
              ? 'Enter a complete email address, like name@example.com.'
              : undefined
          }
          className="max-w-none"
          required
        />

        <div>
          <Checkbox
            label="Give anonymously"
            checked={gift.anonymous}
            onChange={(event) => onChange({ anonymous: event.target.checked })}
          />
          <p className="ml-8 mt-1 font-sans text-ui-sm text-ink-secondary">
            Your name won't appear in any published list of givers. You'll still get a receipt.
          </p>
        </div>

        <div>
          <Checkbox
            label={`Cover the ${formatMoney(fee, gift.currency)} processing fee`}
            checked={gift.coverFee}
            onChange={(event) => onChange({ coverFee: event.target.checked })}
          />
          <p className="ml-8 mt-1 font-sans text-ui-sm text-ink-secondary">
            {gift.coverFee
              ? `You'll be charged ${formatMoney(gift.amount + fee, gift.currency)} and GreatGod receives the full ${formatMoney(gift.amount, gift.currency)}.`
              : `GreatGod receives ${formatMoney(gift.amount - fee, gift.currency)} of your ${formatMoney(gift.amount, gift.currency)}.`}
          </p>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <Button variant="tertiary" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext} disabled={!canContinue}>
          Continue
        </Button>
      </div>
    </div>
  )
}
