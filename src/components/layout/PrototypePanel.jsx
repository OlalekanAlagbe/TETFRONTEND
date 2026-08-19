import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNetwork, CONDITIONS } from '../../context/NetworkContext'
import { cx } from '../../utils/cx'

/**
 * Not part of the product. A drawer for reaching the states that only exist
 * when something goes wrong.
 *
 * Loading, offline, slow, server error and session expiry are all real
 * behaviour in this build — but with local fixtures and a session that lasts
 * twenty minutes, none of them would ever be seen in a five-minute demo. This
 * makes them reachable without faking them: flipping a switch here changes the
 * actual conditions the app runs under, it doesn't render a picture of a state.
 *
 * The first thing to delete before this becomes a real site.
 */
export default function PrototypePanel() {
  const [open, setOpen] = useState(false)
  const { condition, setCondition } = useNetwork()
  const { signedIn, expireSession } = useAuth()

  return (
    <div className="fixed bottom-4 right-4 z-40 print:hidden">
      {open ? (
        <div className="w-[19rem] rounded-lg border border-border-strong bg-surface p-4 shadow-3">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-sans text-ui-sm font-semibold text-ink">Prototype controls</h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close prototype controls"
              className="font-sans text-ui-sm text-ink-secondary hover:text-ink"
            >
              ✕
            </button>
          </div>

          <p className="mb-3 font-sans text-ui-xs text-ink-secondary">
            These change the app's real conditions, not its appearance.
          </p>

          <fieldset className="mb-4">
            <legend className="mb-2 font-sans text-ui-xs font-semibold uppercase tracking-badge text-ink-secondary">
              Network
            </legend>
            <div className="flex flex-col gap-1">
              {CONDITIONS.map((option) => (
                <label
                  key={option.id}
                  className={cx(
                    'flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1 font-sans text-ui-sm',
                    condition === option.id ? 'bg-accent-tint text-accent' : 'text-ink hover:bg-ink-tint'
                  )}
                >
                  <input
                    type="radio"
                    name="network-condition"
                    checked={condition === option.id}
                    onChange={() => setCondition(option.id)}
                    className="sr-only"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 font-sans text-ui-xs font-semibold uppercase tracking-badge text-ink-secondary">
              Session
            </legend>
            <button
              type="button"
              onClick={expireSession}
              disabled={!signedIn}
              className="w-full rounded-sm border border-border-strong px-2 py-2 font-sans text-ui-sm text-ink hover:bg-ink-tint disabled:cursor-not-allowed disabled:text-ink-secondary"
            >
              {signedIn ? 'Expire my session now (GS-07)' : 'Log in first to expire a session'}
            </button>
          </fieldset>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cx(
            'rounded-full border border-border-strong bg-surface px-4 py-2 shadow-2',
            'font-sans text-ui-sm font-semibold text-ink hover:bg-ink-tint',
            condition !== 'normal' && 'border-warning bg-warning-tint text-warning'
          )}
        >
          {condition === 'normal' ? 'Prototype controls' : `Simulating: ${condition}`}
        </button>
      )}
    </div>
  )
}
