import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import EmptyState from '../../components/layout/EmptyState'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Radio from '../../components/ui/Radio'
import Notice from '../../components/ui/Notice'
import Table, { Th, Td, Tr } from '../../components/ui/Table'
import { useAuth } from '../../context/AuthContext'
import { useComments } from '../../context/CommentsContext'
import { formatDate } from '../../data/appDate'
import { BAN_DURATIONS } from './moderationRules'

/**
 * Suspend or ban a user (SCR-MOD-04), plus the active bans list.
 *
 * The reason is required and the copy says it's shown to the person. That's the
 * whole design of this screen: a suspension nobody can understand teaches
 * nothing and produces an appeal, so the field that makes it comprehensible is
 * the one that can't be skipped.
 *
 * Duration defaults to nothing rather than to Permanent — permanent should be a
 * choice someone makes, never one they land on by pressing the first button.
 */
export default function BansPage() {
  const [searchParams] = useSearchParams()
  const { user } = useAuth()
  const { bans, banUser, liftBan } = useComments()

  // Arriving from "Escalate" on a comment pre-fills who this is about.
  const [handle, setHandle] = useState(searchParams.get('handle') ?? '')
  const [displayName, setDisplayName] = useState(searchParams.get('name') ?? '')
  const [reason, setReason] = useState('')
  const [duration, setDuration] = useState(null)
  const [confirmed, setConfirmed] = useState(null)

  const canSubmit = handle.trim() && reason.trim() && duration !== null

  function submit() {
    const chosen = BAN_DURATIONS.find((option) => option.id === duration)
    banUser({
      handle: handle.trim(),
      displayName: displayName.trim() || handle.trim(),
      reason: reason.trim(),
      days: chosen.days,
      by: user.authorSlug,
    })
    setConfirmed({ name: displayName || handle, label: chosen.label })
    setHandle('')
    setDisplayName('')
    setReason('')
    setDuration(null)
  }

  return (
    <div>
      <h1 className="mb-5 font-serif text-h2 text-ink lg:text-h2-lg">Suspensions</h1>

      {confirmed && (
        <Notice
          tone="info"
          title={`${confirmed.name} suspended — ${confirmed.label.toLowerCase()}`}
          className="mb-5"
        >
          {/* mock: no email is sent. */}
          They would be notified by email with the reason you gave.
        </Notice>
      )}

      <section className="mb-8 rounded-md border border-border bg-surface p-5">
        <h2 className="mb-4 font-sans text-ui-md text-ink">Suspend a commenter</h2>

        <div className="flex flex-col gap-5">
          <Input
            label="Account handle"
            hint="The handle shown on their comments."
            value={handle}
            onChange={(event) => setHandle(event.target.value)}
            className="max-w-none"
          />
          <Input
            label="Display name"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
            className="max-w-none"
          />
          <Input
            as="textarea"
            label="Reason"
            hint="Required, and shown to the person word for word."
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            className="max-w-none"
          />

          <fieldset>
            <legend className="mb-2 font-sans text-ui-sm font-semibold text-ink">Duration</legend>
            <div className="flex flex-col gap-3">
              {BAN_DURATIONS.map((option) => (
                <Radio
                  key={option.id}
                  name="duration"
                  label={option.label}
                  checked={duration === option.id}
                  onChange={() => setDuration(option.id)}
                />
              ))}
            </div>
          </fieldset>

          <div>
            <Button variant="destructive" disabled={!canSubmit} onClick={submit}>
              Suspend this account
            </Button>
            {!canSubmit && (
              <p className="mt-2 font-sans text-ui-sm text-ink-secondary">
                A handle, a reason and a duration are all required.
              </p>
            )}
          </div>
        </div>
      </section>

      <h2 className="mb-3 font-sans text-ui-md text-ink">Active suspensions</h2>

      {bans.length === 0 ? (
        <EmptyState title="Nobody is suspended">
          Suspensions you issue will be listed here until they expire or you lift them.
        </EmptyState>
      ) : (
        <Table>
          <thead>
            <Tr>
              <Th>User</Th>
              <Th>Reason</Th>
              <Th>Expires</Th>
              <Th>Action</Th>
            </Tr>
          </thead>
          <tbody>
            {bans.map((ban) => (
              <Tr key={ban.id}>
                <Td>{ban.displayName}</Td>
                <Td>{ban.reason}</Td>
                <Td>{ban.until ? formatDate(ban.until.slice(0, 10)) : 'Permanent'}</Td>
                <Td>
                  <Button size="sm" variant="tertiary" onClick={() => liftBan(ban.id)}>
                    Lift
                  </Button>
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  )
}
