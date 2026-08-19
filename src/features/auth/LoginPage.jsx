import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthShell from './AuthShell'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Checkbox from '../../components/ui/Checkbox'
import Notice from '../../components/ui/Notice'
import { useAuth } from '../../context/AuthContext'
import { demoAccounts } from '../../data/users'

/**
 * Log in (SCR-AUTH-02).
 *
 * States: idle, submitting, invalid credentials (with attempts remaining),
 * account locked, unverified account, remember-me.
 *
 * After a successful login the reader goes back where they came from — the
 * `from` location that RequireAuth stored when it bounced them here. Landing
 * on the homepage after logging in to reach your bookmarks is a small betrayal
 * the design shouldn't commit.
 */
export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [failure, setFailure] = useState(null)

  const from = location.state?.from ?? '/'

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setFailure(null)

    // mock: the delay stands in for the round trip, so the submitting state is
    // visible rather than theoretical.
    setTimeout(() => {
      const result = login(email, password, { remember })
      setSubmitting(false)

      if (result.ok && result.twoFactorRequired) {
        navigate('/login/two-factor', { state: { from } })
        return
      }
      if (result.ok) {
        navigate(from, { replace: true })
        return
      }
      setFailure(result)
    }, 600)
  }

  return (
    <AuthShell
      title="Log in"
      footer={
        <>
          New to GreatGod?{' '}
          <Link to="/register" className="text-accent hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      {failure?.reason === 'locked' && (
        <Notice
          tone="danger"
          title="Account temporarily locked"
          className="mb-5"
          action={
            <Button to="/forgot-password" size="sm" variant="secondary">
              Reset password
            </Button>
          }
        >
          Too many failed attempts. Try again in 15 minutes, or reset your password.
        </Notice>
      )}

      {failure?.reason === 'unverified' && (
        <Notice
          tone="warning"
          title="Verify your email to continue"
          className="mb-5"
          action={
            // mock: nothing is sent. A real app re-queues the verification email.
            <Button to={`/verify-email?token=valid&email=${failure.email}`} size="sm" variant="secondary">
              Resend verification email
            </Button>
          }
        >
          We sent a link to {failure.email} when you registered.
        </Notice>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="max-w-none"
          required
        />

        <Input
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="max-w-none"
          error={
            failure?.reason === 'invalid'
              ? `Incorrect email or password. Check your details and try again — ${failure.attemptsLeft} attempt${failure.attemptsLeft === 1 ? '' : 's'} remaining before your account is temporarily locked.`
              : undefined
          }
          required
        />

        <Checkbox
          label="Remember me"
          checked={remember}
          onChange={(event) => setRemember(event.target.checked)}
        />

        <div className="flex items-center gap-4">
          <Button type="submit" loading={submitting}>
            {submitting ? 'Logging in' : 'Log in'}
          </Button>
          <Link to="/forgot-password" className="font-sans text-ui-sm text-accent hover:underline">
            Forgot password?
          </Link>
        </div>
      </form>

      <DemoAccounts
        onPick={(account) => {
          setEmail(account.email)
          setPassword(account.password)
          setFailure(null)
        }}
      />
    </AuthShell>
  )
}

/**
 * Not part of the design. A prototype with no visible credentials is a
 * prototype nobody can review, so the accounts are listed here — labelled as
 * demo scaffolding, and the first thing to delete if this ever became real.
 */
function DemoAccounts({ onPick }) {
  return (
    <section className="mt-8 rounded-md border border-dashed border-border-strong p-4">
      <h2 className="font-sans text-ui-sm font-semibold text-ink">Demo accounts (prototype only)</h2>
      <p className="mt-1 font-sans text-ui-sm text-ink-secondary">
        Click one to fill the form. Every role below leads somewhere different in later modules.
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {demoAccounts.map((account) => (
          <li key={account.email}>
            <button
              type="button"
              onClick={() => onPick(account)}
              className="rounded-full border border-border-strong px-3 py-2 font-sans text-ui-xs font-semibold text-ink hover:bg-ink-tint"
            >
              {account.label}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
