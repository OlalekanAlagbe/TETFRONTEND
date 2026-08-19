import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import AccountMenu from './AccountMenu'
import { cx } from '../../utils/cx'

/**
 * TopBar — the public masthead.
 *
 * Mobile shows the wordmark plus search/menu; the nav links collapse into a
 * disclosure below the bar. Desktop (lg and up) shows the links inline. Both
 * layouts come straight from the 390px and 1440px frames in 01-public.html.
 *
 * The desk-job surfaces (editorial, moderation, admin) use Sidebar with this
 * same bar on top.
 */

const links = [
  { label: 'Articles', to: '/articles' },
  { label: 'Devotionals', to: '/devotionals' },
  { label: 'Sermons', to: '/sermons' },
  { label: 'Podcasts', to: '/podcasts' },
  { label: 'Scripture Index', to: '/scripture' },
  { label: 'Give', to: '/give' },
]

export default function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="border-b border-border bg-paper">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 lg:px-6">
        <Link to="/" className="font-serif text-h4 font-bold text-ink no-underline">
          GreatGod
        </Link>

        <nav className="hidden gap-5 font-sans text-ui-base lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cx(
                  'no-underline hover:underline',
                  isActive ? 'font-semibold text-ink' : 'text-accent'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 text-ink-secondary">
          <Link to="/search" aria-label="Search" className="text-ink-secondary hover:text-ink">
            <span aria-hidden="true">⌕</span>
          </Link>
          <ThemeToggle />
          <AccountMenu />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Menu"
            className="hover:text-ink lg:hidden"
          >
            <span aria-hidden="true">☰</span>
          </button>
        </div>
      </div>

      {/* Mobile disclosure. Closing on navigation is why onClick is on each link. */}
      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-border px-4 py-3 font-sans text-ui-base lg:hidden">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                cx('py-2 no-underline', isActive ? 'font-semibold text-ink' : 'text-accent')
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
