import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from './AuthShell'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Checkbox from '../../components/ui/Checkbox'
import Notice from '../../components/ui/Notice'
import { useAuth } from '../../context/AuthContext'
import { checkPassword, passwordStrength, PASSWORD_RULE } from './passwordRules'
import { cx } from '../../utils/cx'

/**
 * Register (SCR-AUTH-01).
 *
 * States: idle, validating as you type, weak password, breached password,
 * email already in use, submitting, success (verify prompt), bot challenge.
 *
 * The password is checked on every keystroke but the error only appears once
 * the field has been left — telling someone their password is too short while
 * they're still typing the second character is technically correct and
 * practically hostile.
 */
export default function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useAuth()

  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [touched, setTouched] = useState({})
  const [notRobot, setNotRobot] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [emailInUse, setEmailInUse] = useState(false)
  const [registeredEmail, setRegisteredEmail] = useState(null)

  const passwordError = form.password ? checkPassword(form.password) : null
  const strength = passwordStrength(form.password)
  const canSubmit = form.name && form.email && !passwordError && notRobot

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
    if (field === 'email') setEmailInUse(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)

    setTimeout(() => {
      const result = register(form)
      setSubmitting(false)
      if (!result.ok) {
        setEmailInUse(true)
        return
      }
      setRegisteredEmail(result.email)
    }, 700)
  }

  // Success is a different screen, not a banner on this one: there is nothing
  // left to do on the form once the account exists.
  if (registeredEmail) {
    return (
      <AuthShell>
        <Notice tone="info" title="Check your email">
          We sent a verification link to {registeredEmail}. Click it to activate your account.
        </Notice>
        <div className="mt-5 flex flex-wrap gap-3">
          {/* mock: the "link" is just this route with a token in the query. */}
          <Button to={`/verify-email?token=valid&email=${encodeURIComponent(registeredEmail)}`}>
            Open the verification link
          </Button>
          <Button variant="tertiary" onClick={() => setRegisteredEmail(null)}>
            Resend email
          </Button>
        </div>
      </AuthShell>
    )
  }

  return (
    <AuthShell
      title="Create your account"
      lede="A free account lets you bookmark, comment, and follow reading plans."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="text-accent hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input
          label="Full name"
          autoComplete="name"
          value={form.name}
          onChange={(event) => update('name', event.target.value)}
          className="max-w-none"
          required
        />

        <Input
          label="Email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(event) => update('email', event.target.value)}
          className="max-w-none"
          error={emailInUse ? 'An account already exists with this email. Log in instead.' : undefined}
          required
        />

        <div>
          <Input
            label="Password"
            type="password"
            autoComplete="new-password"
            hint={PASSWORD_RULE}
            value={form.password}
            onChange={(event) => update('password', event.target.value)}
            onBlur={() => setTouched((current) => ({ ...current, password: true }))}
            className="max-w-none"
            error={touched.password ? passwordError : undefined}
            required
          />
          {form.password && <StrengthMeter score={strength} />}
        </div>

        {/* mock: stands in for a real CAPTCHA / Turnstile widget. */}
        <Checkbox
          label="I'm not a robot"
          checked={notRobot}
          onChange={(event) => setNotRobot(event.target.checked)}
        />

        <Button type="submit" loading={submitting} disabled={!canSubmit}>
          {submitting ? 'Creating account' : 'Create account'}
        </Button>
      </form>
    </AuthShell>
  )
}

/** Three bars. Colour is backed by the word beside it, never used alone. */
function StrengthMeter({ score }) {
  const labels = ['Too weak', 'Weak', 'Good', 'Strong']
  const colours = ['bg-danger', 'bg-warning', 'bg-success', 'bg-success']

  return (
    <div className="mt-2 flex items-center gap-3">
      <div className="flex flex-1 gap-1" aria-hidden="true">
        {[1, 2, 3].map((bar) => (
          <span
            key={bar}
            className={cx('h-1 flex-1 rounded-full', bar <= score ? colours[score] : 'bg-ink-tint')}
          />
        ))}
      </div>
      <span className="font-sans text-ui-xs text-ink-secondary">{labels[score]}</span>
    </div>
  )
}
