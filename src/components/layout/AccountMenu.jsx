import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Avatar from '../ui/Avatar'
import Button from '../ui/Button'
import { useAuth } from '../../context/AuthContext'
import { roleLabels } from '../../data/users'

/**
 * The right-hand end of the top bar: "Log in" when signed out, an avatar
 * dropdown when signed in.
 *
 * The menu's contents depend on the role — a contributor sees the writing desk,
 * an editor sees the review queue — which is the first place the roles from
 * data/users.js actually do something.
 */

const roleLinks = {
  contributor: [{ label: 'Writing desk', to: '/write' }],
  editor: [
    { label: 'Writing desk', to: '/write' },
    { label: 'Review queue', to: '/editorial' },
  ],
  moderator: [{ label: 'Moderation queue', to: '/moderation' }],
  admin: [
    { label: 'Review queue', to: '/editorial' },
    { label: 'Moderation queue', to: '/moderation' },
    { label: 'Administration', to: '/admin' },
  ],
}

export default function AccountMenu() {
  const { user, signedIn, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  // Close on an outside click. Without this the menu stays open behind whatever
  // you clicked next, which reads as a bug even though nothing is broken.
  useEffect(() => {
    if (!open) return
    function handlePointerDown(event) {
      if (!containerRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [open])

  if (!signedIn) {
    return (
      <Button to="/login" size="sm" variant="secondary">
        Log in
      </Button>
    )
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Account menu for ${user.name}`}
        className="flex items-center gap-2 rounded-full"
      >
        <Avatar name={user.name} size="sm" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+0.5rem)] z-30 w-[14rem] rounded-md border border-border bg-surface p-2 shadow-1"
        >
          <div className="border-b border-border px-3 py-2">
            <p className="font-sans text-ui-sm font-semibold text-ink">{user.name}</p>
            <p className="font-sans text-ui-xs text-ink-secondary">{roleLabels[user.role]}</p>
          </div>

          <MenuLink to="/account" onSelect={() => setOpen(false)}>
            Your account
          </MenuLink>
          <MenuLink to="/account/bookmarks" onSelect={() => setOpen(false)}>
            Bookmarks
          </MenuLink>
          <MenuLink to="/account/donations" onSelect={() => setOpen(false)}>
            Your giving
          </MenuLink>

          {(roleLinks[user.role] ?? []).map((link) => (
            <MenuLink key={link.to} to={link.to} onSelect={() => setOpen(false)}>
              {link.label}
            </MenuLink>
          ))}

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              logout()
              setOpen(false)
              navigate('/')
            }}
            className="mt-1 block w-full rounded-sm border-t border-border px-3 py-2 text-left font-sans text-ui-base text-ink hover:bg-ink-tint"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  )
}

function MenuLink({ to, onSelect, children }) {
  return (
    <Link
      to={to}
      role="menuitem"
      onClick={onSelect}
      className="block rounded-sm px-3 py-2 font-sans text-ui-base text-ink no-underline hover:bg-ink-tint"
    >
      {children}
    </Link>
  )
}
