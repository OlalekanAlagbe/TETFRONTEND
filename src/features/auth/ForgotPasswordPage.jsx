import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthShell from './AuthShell'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Notice from '../../components/ui/Notice'

/**
 * Forgot password — request a link (SCR-AUTH-04).
 *
 * The confirmation is deliberately neutral: "if an account exists, we've sent a
 * link". Saying "no account with that email" would turn this form into a way to
 * discover who has an account, which is why the design words it this way and
 * why the code never checks whether the address is real before responding.
 */
export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    // mock: nothing is sent, and — importantly — nothing is looked up either.
    setTimeout(() => {
      setSubmitting(false)
      setSent(true)
    }, 700)
  }

  if (sent) {
    return (
      <AuthShell>
        <Notice tone="info" title="If an account exists, we've sent a link">
          For security, we don't confirm whether an email is registered. Check your inbox and spam
          folder.
        </Notice>
        <div className="mt-5 flex flex-wrap gap-3">
          {/* mock: stands in for clicking the link in the email. */}
          <Button to="/reset-password?token=valid">Open the reset link</Button>
          <Button variant="tertiary" to="/login">
            Back to log in
          </Button>
        </div>
      </AuthShell>
    )
  }

  return (
    <AuthShell
      title="Reset your password"
      lede="Enter your email and we'll send you a reset link."
      footer={
        <Link to="/login" className="text-accent hover:underline">
          Back to log in
        </Link>
      }
    >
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
        <Button type="submit" loading={submitting}>
          {submitting ? 'Sending' : 'Send reset link'}
        </Button>
      </form>
    </AuthShell>
  )
}
