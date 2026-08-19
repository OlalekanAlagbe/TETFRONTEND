import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import AuthShell from './AuthShell'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Notice from '../../components/ui/Notice'
import { checkPassword, PASSWORD_RULE } from './passwordRules'

/**
 * Reset password from a link (SCR-AUTH-05).
 *
 * States: idle, weak password, passwords don't match, expired link, already-used
 * link, success with the "logged out everywhere" notice.
 *
 * mock: the token is read from the query string and compared against three
 * literal values — `?token=expired` and `?token=used` reach those states, and
 * anything else counts as valid. A real reset token is a signed, single-use,
 * 60-minute credential the server verifies; the client can't decide this.
 */
export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') ?? 'valid'

  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [touched, setTouched] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  const passwordError = password ? checkPassword(password) : null
  const mismatch = confirmation && password !== confirmation

  if (token === 'expired') {
    return (
      <AuthShell>
        <Notice
          tone="danger"
          title="This link has expired"
          action={<Button to="/forgot-password" size="sm">Request new link</Button>}
        >
          Password reset links are valid for 60 minutes.
        </Notice>
      </AuthShell>
    )
  }

  if (token === 'used') {
    return (
      <AuthShell>
        <Notice
          tone="info"
          title="This link has already been used"
          action={
            <div className="flex gap-3">
              <Button to="/login" size="sm">Log in</Button>
              <Button to="/forgot-password" size="sm" variant="secondary">
                Request new link
              </Button>
            </div>
          }
        >
          Your password was already changed with this link.
        </Notice>
      </AuthShell>
    )
  }

  if (done) {
    return (
      <AuthShell>
        <Notice tone="info" title="Password changed">
          You've been logged out of all other devices for your security.
        </Notice>
        <Button to="/login" className="mt-5">
          Log in
        </Button>
      </AuthShell>
    )
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    // mock: no password is actually changed — data/users.js is untouched.
    setTimeout(() => {
      setSubmitting(false)
      setDone(true)
    }, 700)
  }

  return (
    <AuthShell title="Choose a new password">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input
          label="New password"
          type="password"
          autoComplete="new-password"
          hint={PASSWORD_RULE}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          onBlur={() => setTouched(true)}
          error={touched ? passwordError : undefined}
          className="max-w-none"
          required
        />

        <Input
          label="Confirm new password"
          type="password"
          autoComplete="new-password"
          value={confirmation}
          onChange={(event) => setConfirmation(event.target.value)}
          error={mismatch ? "Both passwords must match. Retype the new one." : undefined}
          className="max-w-none"
          required
        />

        <Button type="submit" loading={submitting} disabled={!password || !!passwordError || !!mismatch}>
          Reset password
        </Button>
      </form>
    </AuthShell>
  )
}
