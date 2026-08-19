import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ErrorState from '../../components/layout/ErrorState'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Notice from '../../components/ui/Notice'
import Radio from '../../components/ui/Radio'
import Toast from '../../components/ui/Toast'
import { useAdmin } from '../../context/AdminContext'
import { useAuth } from '../../context/AuthContext'
import { useWorkflow } from '../../context/WorkflowContext'
import { roleLabels } from '../../data/users'

/**
 * User detail and role assignment (SCR-ADM-03) — including the two states that
 * make this screen more than a form: the last-administrator block, and
 * suspension.
 *
 * Both blocks are enforced, not just described. The radio for a role you may
 * not assign is disabled and the reason is printed underneath, because an
 * administrator who can't work out why nothing happened will assume the page
 * is broken and try again harder.
 */
export default function UserDetailPage() {
  const { id } = useParams()
  const { user: actingUser } = useAuth()
  const { getUser, blockedReason, changeRole, setSuspended } = useAdmin()
  const { submissionsBy } = useWorkflow()

  const [confirming, setConfirming] = useState(null) // { nextRole } | 'suspend'
  const [toast, setToast] = useState(null)

  const target = getUser(id)
  if (!target) return <ErrorState code={404} title="No such account" />

  const work = target.authorSlug ? submissionsBy(target.authorSlug) : []
  const suspendBlock = blockedReason(target, actingUser, { suspending: true })

  return (
    <div>
      <Link to="/admin/users" className="font-sans text-ui-sm text-accent no-underline hover:underline">
        ← Users
      </Link>

      {toast && (
        <Toast tone="success" title={toast} className="mt-4" onClose={() => setToast(null)} />
      )}

      <header className="mb-6 mt-4 flex flex-wrap items-center gap-4">
        <Avatar name={target.name} size="lg" />
        <div>
          <h1 className="font-serif text-h2 text-ink lg:text-h2-lg">{target.name}</h1>
          <p className="font-serif text-caption italic text-ink-secondary">{target.email}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge tone="accent">{roleLabels[target.role]}</Badge>
            {target.suspended && <Badge tone="danger">Suspended</Badge>}
            {!target.verified && <Badge tone="warning">Unverified</Badge>}
            {target.twoFactorEnabled && <Badge tone="success">2FA on</Badge>}
          </div>
        </div>
      </header>

      {target.id === actingUser.id && (
        <Notice tone="info" title="This is your own account" className="mb-5">
          You can step down to a lower role, but not while you're the only administrator — and you
          can't suspend yourself, because the undo would need the access you'd just given away.
        </Notice>
      )}

      <section className="mb-8 rounded-md border border-border bg-surface p-5">
        <h2 className="mb-3 font-sans text-ui-md text-ink">Role</h2>

        <div className="flex flex-col gap-4">
          {Object.entries(roleLabels).map(([role, label]) => {
            const block = blockedReason(target, actingUser, { nextRole: role })
            const disabled = Boolean(block) && role !== target.role

            return (
              <div key={role}>
                <Radio
                  name="role"
                  label={label}
                  checked={target.role === role}
                  disabled={disabled}
                  onChange={() => setConfirming({ nextRole: role })}
                />
                {disabled && (
                  <p className="ml-8 mt-1 font-sans text-ui-sm text-warning">{block}</p>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <section className="mb-8 rounded-md border border-border bg-surface p-5">
        <h2 className="mb-2 font-sans text-ui-md text-ink">Account access</h2>
        {target.suspended ? (
          <>
            <p className="mb-3 font-sans text-ui-base text-ink-secondary">
              This account is suspended and can't sign in.
            </p>
            <Button
              onClick={() => {
                setSuspended(target.id, false, actingUser.authorSlug)
                setToast('Suspension lifted')
              }}
            >
              Restore access
            </Button>
          </>
        ) : (
          <>
            <p className="mb-3 font-sans text-ui-base text-ink-secondary">
              Suspending prevents sign-in. Published work stays published.
            </p>
            <Button variant="destructive" disabled={Boolean(suspendBlock)} onClick={() => setConfirming('suspend')}>
              Suspend account
            </Button>
            {suspendBlock && (
              <p className="mt-2 font-sans text-ui-sm text-warning">{suspendBlock}</p>
            )}
          </>
        )}
      </section>

      {work.length > 0 && (
        <section>
          <h2 className="mb-3 font-sans text-ui-md text-ink">Content by this person</h2>
          <ul className="border-t border-border">
            {work.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border py-3"
              >
                <Link
                  to={`/editorial/review/${item.id}`}
                  className="font-sans text-ui-base text-ink no-underline hover:underline"
                >
                  {item.title || 'Untitled draft'}
                </Link>
                <Badge tone="neutral">{item.status}</Badge>
              </li>
            ))}
          </ul>
          <p className="mt-3 font-sans text-ui-sm text-ink-secondary">
            Suspending an account doesn't unpublish anything. Removing published work is an
            editorial decision, made per item.
          </p>
        </section>
      )}

      <Modal
        open={confirming !== null}
        onClose={() => setConfirming(null)}
        title={confirming === 'suspend' ? 'Suspend this account?' : 'Change this role?'}
        destructive={confirming === 'suspend'}
        actions={
          <>
            <Button variant="tertiary" onClick={() => setConfirming(null)}>
              Cancel
            </Button>
            <Button
              variant={confirming === 'suspend' ? 'destructive' : 'primary'}
              onClick={() => {
                if (confirming === 'suspend') {
                  setSuspended(target.id, true, actingUser.authorSlug)
                  setToast(`${target.name} suspended`)
                } else {
                  changeRole(target.id, confirming.nextRole, actingUser.authorSlug)
                  setToast(`${target.name} is now ${roleLabels[confirming.nextRole]}`)
                }
                setConfirming(null)
              }}
            >
              {confirming === 'suspend' ? 'Suspend' : 'Change role'}
            </Button>
          </>
        }
      >
        {confirming === 'suspend' ? (
          <>
            {target.name} won't be able to sign in. Their published work stays live. You can restore
            access at any time.
          </>
        ) : (
          <>
            {target.name} becomes {roleLabels[confirming?.nextRole]}, gaining every permission that
            role carries. This is recorded in the audit log.
            {/* mock: sessions carry the permissions they were issued with. */}
            <span className="mt-3 block">
              In this prototype the change applies to the user table only — a real system would take
              effect at their next sign-in.
            </span>
          </>
        )}
      </Modal>
    </div>
  )
}
