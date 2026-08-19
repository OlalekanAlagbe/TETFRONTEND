import { useState } from 'react'
import Button from '../../components/ui/Button'
import Checkbox from '../../components/ui/Checkbox'
import Modal from '../../components/ui/Modal'
import Notice from '../../components/ui/Notice'
import { useAdmin } from '../../context/AdminContext'
import { useAuth } from '../../context/AuthContext'

/**
 * Feature flags (SCR-ADM-16) and maintenance mode (SCR-ADM-17).
 *
 * The rest of this surface's settings screens — site identity, Scripture
 * provider, donation config, integration credentials — are configuration forms
 * whose values nothing in a frontend-only prototype could read. They'd be
 * pictures of forms. These two are here because they'd have visible
 * consequences, and because turning your own site off deserves a confirmation.
 */
export default function SettingsPage() {
  const { user } = useAuth()
  const { flags, toggleFlag, maintenance, setMaintenanceMode } = useAdmin()
  const [confirming, setConfirming] = useState(false)

  return (
    <div>
      <h1 className="mb-5 font-serif text-h2 text-ink lg:text-h2-lg">Settings</h1>

      <Notice tone="info" title="Flags are recorded, not enforced" className="mb-6">
        {/* mock: nothing reads these. Wiring them means every feature checking a
            flag before rendering, which is real work with real failure modes —
            worth doing properly or not at all. */}
        Toggling a flag writes to the audit log but doesn't switch the feature off in this
        prototype. A real implementation checks the flag at every entry point to the feature.
      </Notice>

      <section className="mb-9">
        <h2 className="mb-3 font-sans text-ui-md text-ink">Features</h2>
        <ul className="flex flex-col gap-5">
          {flags.map((flag) => (
            <li key={flag.id}>
              <Checkbox
                label={flag.label}
                checked={flag.enabled}
                onChange={() => toggleFlag(flag.id, user.authorSlug)}
              />
              <p className="ml-8 mt-1 font-sans text-ui-sm text-ink-secondary">
                {flag.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-md border border-border bg-surface p-5">
        <h2 className="mb-2 font-sans text-ui-md text-ink">Maintenance mode</h2>
        <p className="mb-4 font-sans text-ui-base text-ink-secondary">
          {maintenance
            ? 'Readers currently see a holding page. Administrators bypass it.'
            : 'Replaces the site with a branded holding page for everyone except administrators. Use it for planned work, and tell people how long it will last.'}
        </p>

        {maintenance ? (
          <Button onClick={() => setMaintenanceMode(false, user.authorSlug)}>
            Bring the site back
          </Button>
        ) : (
          <Button variant="destructive" onClick={() => setConfirming(true)}>
            Turn on maintenance mode
          </Button>
        )}
      </section>

      <Modal
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Turn on maintenance mode?"
        destructive
        actions={
          <>
            <Button variant="tertiary" onClick={() => setConfirming(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                setMaintenanceMode(true, user.authorSlug)
                setConfirming(false)
              }}
            >
              Turn it on
            </Button>
          </>
        }
      >
        Every reader will see a holding page instead of the site. Giving stops, comments stop, and
        anyone mid-article loses it. Administrators can still browse normally.
      </Modal>
    </div>
  )
}
