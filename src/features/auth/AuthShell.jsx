import { Link } from 'react-router-dom'

/**
 * The frame every auth screen sits in: wordmark, a narrow centred column, one
 * job on screen at a time.
 *
 * Deliberately narrower than PageShell's reading measure — a login form that
 * spans 40rem looks like a page, and these screens are a single decision.
 */
export default function AuthShell({ title, lede, children, footer }) {
  return (
    <div className="mx-auto w-full max-w-[26rem] px-4 py-9">
      <Link to="/" className="block font-serif text-h4 font-bold text-ink no-underline">
        GreatGod
      </Link>

      {title && <h1 className="mt-6 font-serif text-h2 text-ink lg:text-h2-lg">{title}</h1>}
      {lede && <p className="mt-2 font-sans text-ui-base text-ink-secondary">{lede}</p>}

      <div className="mt-6">{children}</div>

      {footer && (
        <div className="mt-6 border-t border-border pt-4 font-sans text-ui-sm text-ink-secondary">
          {footer}
        </div>
      )}
    </div>
  )
}
