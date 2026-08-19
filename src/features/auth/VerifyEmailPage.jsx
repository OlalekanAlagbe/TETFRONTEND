import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import AuthShell from './AuthShell'
import Button from '../../components/ui/Button'
import Notice from '../../components/ui/Notice'
import { useAuth } from '../../context/AuthContext'

/**
 * Email verification landing (SCR-AUTH-03).
 *
 * States, chosen by the `token` query parameter: success, link expired, already
 * verified, invalid token.
 *
 * mock: the token isn't a token. `?token=expired`, `?token=used` and
 * `?token=bad` reach the other three states. A real link carries a signed,
 * single-use value the server checks — and, notably, the user is not logged in
 * by clicking it, which is why this page ends at "Log in" rather than at the
 * homepage.
 */
export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams()
  const { verifyEmail } = useAuth()
  const token = searchParams.get('token') ?? 'valid'
  const email = searchParams.get('email')

  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (token === 'valid' && email) verifyEmail(email)
      setChecking(false)
    }, 600)
    return () => clearTimeout(timer)
  }, [token, email, verifyEmail])

  if (checking) {
    return (
      <AuthShell title="Verifying your email">
        <p className="font-sans text-ui-base text-ink-secondary">One moment…</p>
      </AuthShell>
    )
  }

  const states = {
    valid: {
      tone: 'info',
      title: 'Email verified',
      body: 'Your account is active. Log in to start reading.',
      action: <Button to="/login">Log in</Button>,
    },
    expired: {
      tone: 'warning',
      title: 'This link has expired',
      body: 'Verification links are valid for 24 hours. Log in and we\'ll send a fresh one.',
      action: <Button to="/login">Log in to resend</Button>,
    },
    used: {
      tone: 'info',
      title: 'This email is already verified',
      body: 'Nothing more to do — your account is ready.',
      action: <Button to="/login">Log in</Button>,
    },
    bad: {
      tone: 'danger',
      title: "This link isn't valid",
      body: 'It may have been copied incompletely. Try clicking the link in your email again.',
      action: <Button to="/login">Back to log in</Button>,
    },
  }

  const state = states[token] ?? states.bad

  return (
    <AuthShell>
      <Notice tone={state.tone} title={state.title}>
        {state.body}
      </Notice>
      <div className="mt-5">{state.action}</div>
    </AuthShell>
  )
}
