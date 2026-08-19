import { useEffect, useRef } from 'react'
import { cx } from '../../utils/cx'

/**
 * Modal — a dialog over a scrim.
 *
 * Three behaviours the static mockup couldn't have, all of them required for a
 * dialog to actually be usable:
 *   1. Escape closes it.
 *   2. Focus moves into the dialog when it opens, so keyboard and screen-reader
 *      users aren't left behind on the page underneath.
 *   3. The page behind doesn't scroll while it's open.
 *
 * This is not a full focus trap (tabbing can still leave the dialog). A
 * production app would use a library for that; noting it here rather than
 * hand-rolling one badly.
 *
 * Props:
 *   open, onClose, title, children
 *   destructive  colours the title in danger, per the confirmation variant
 *   actions      the buttons row; passed in so the modal doesn't guess
 */
export default function Modal({
  open,
  onClose,
  title,
  destructive = false,
  actions,
  children,
}) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!open) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose?.()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-scrim p-6 sm:p-8"
      // Clicking the scrim (but not the dialog) closes.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose?.()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="w-full max-w-modal rounded-lg bg-surface p-6 shadow-2"
      >
        <h2
          className={cx(
            'mb-3 font-serif text-h3 lg:text-h3-lg',
            destructive ? 'text-danger' : 'text-ink'
          )}
        >
          {title}
        </h2>
        <div className="mb-6 font-sans text-ui-base text-ink-secondary">{children}</div>
        {actions && <div className="flex justify-end gap-3">{actions}</div>}
      </div>
    </div>
  )
}
