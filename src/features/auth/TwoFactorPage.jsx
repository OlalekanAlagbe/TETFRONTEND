import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import AuthShell from './AuthShell'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Notice from '../../components/ui/Notice'
import { useAuth } from '../../context/AuthContext'
import { MOCK_TOTP_CODE } from '../../data/users'

const MAX_ATTEMPTS = 5

/**
 * Two-factor challenge (SCR-AUTH-06).
 *
 * States: idle, invalid code with attempts remaining, backup code entry,
 * locked out.
 *
 * You can only be here mid-login: without a `pendingTwoFactor` in the context
 * there's nothing to verify, so the page redirects rather than showing a form
 * that can't succeed.
 */
export default function TwoFactorPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { pendingTwoFactor, verifyTwoFactor, cancelTwoFactor } = useAuth()

  const [code, setCode] = useState('')
  const [useBackupCode, setUseBackupCode] = useState(false)
  const [attemptsUsed, setAttemptsUsed] = useState(0)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  if (!pendingTwoFactor) return <Navigate to="/login" replace />

  const lockedOut = attemptsUsed >= MAX_ATTEMPTS
  const from = location.state?.from ?? '/'

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)

    setTimeout(() => {
      const result = verifyTwoFactor(code)
      setSubmitting(false)

      if (result.ok) {
        navigate(from, { replace: true })
        return
      }

      const used = attemptsUsed + 1
      setAttemptsUsed(used)
      setError(
        used >= MAX_ATTEMPTS
          ? null
          : `That code is incorrect. You have ${MAX_ATTEMPTS - used} attempt${MAX_ATTEMPTS - used === 1 ? '' : 's'} remaining.`
      )
      setCode('')
    }, 500)
  }

  if (lockedOut) {
    return (
      <AuthShell>
        <Notice tone="danger" title="Too many failed attempts">
          Two-factor verification is locked for 15 minutes. Contact support if you've lost access to
          your device.
        </Notice>
        <Button
          variant="secondary"
          className="mt-5"
          onClick={() => {
            cancelTwoFactor()
            navigate('/login')
          }}
        >
          Back to log in
        </Button>
      </AuthShell>
    )
  }

  return (
    <AuthShell
      title={useBackupCode ? 'Enter a backup code' : 'Enter your code'}
      lede={
        useBackupCode
          ? 'Use one of the 10 backup codes you saved during setup.'
          : 'Open your authenticator app and enter the 6-digit code.'
      }
    >
      {/* mock: no authenticator app is involved, so the code is printed here.
          A real TOTP challenge could never do this. */}
      <Notice tone="info" title="Prototype code" className="mb-5">
        This build accepts {MOCK_TOTP_CODE}, or any backup code from setup.
      </Notice>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input
          label={useBackupCode ? 'Backup code' : '6-digit code'}
          inputMode={useBackupCode ? 'text' : 'numeric'}
          autoComplete="one-time-code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          error={error}
          className="max-w-none"
          required
        />

        <Button type="submit" loading={submitting}>
          Verify
        </Button>
      </form>

      <div className="mt-5 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => {
            setUseBackupCode((current) => !current)
            setError(null)
            setCode('')
          }}
          className="text-left font-sans text-ui-sm text-accent hover:underline"
        >
          {useBackupCode ? 'Use your authenticator app instead' : 'Use a backup code instead'}
        </button>
        <button
          type="button"
          onClick={() => {
            cancelTwoFactor()
            navigate('/login')
          }}
          className="text-left font-sans text-ui-sm text-ink-secondary hover:underline"
        >
          Cancel and log in as someone else
        </button>
      </div>
    </AuthShell>
  )
}
