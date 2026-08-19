import { Component } from 'react'
import Notice from '../ui/Notice'
import Button from '../ui/Button'
import ErrorState from './ErrorState'
import { useNetwork } from '../../context/NetworkContext'

/**
 * The global states from 09-global-states.html, as real behaviour rather than
 * one-off frames.
 *
 * They're handled here, once, because each of them replaces or wraps the whole
 * page — putting them in every screen would be fourteen copies of the same
 * three conditions, and the fourteenth would be the one that got it wrong.
 */

/**
 * GS-02 offline. Content still renders: everything in this prototype is local,
 * which is exactly the situation the design describes — cached content, with a
 * banner saying new material won't load.
 *
 * This responds to the real browser event too. Turn off your wi-fi and it appears.
 */
export function OfflineBanner() {
  const { offline, browserOffline } = useNetwork()
  if (!offline) return null

  return (
    <div className="border-b border-warning bg-warning-tint px-4 py-3 lg:px-6">
      <div className="mx-auto flex max-w-[1440px] items-start gap-3">
        <span aria-hidden="true">▲</span>
        <p role="status" className="font-sans text-ui-sm text-ink">
          <strong className="font-semibold">You're offline.</strong> Showing content saved for
          offline reading. New articles and comments won't load until you're back online.
          {!browserOffline && ' (Simulated — see the prototype controls.)'}
        </p>
      </div>
    </div>
  )
}

/**
 * GS-03 slow network. Says what will happen rather than only that something is
 * wrong: text first, images after.
 */
export function SlowNetworkBanner() {
  const { condition } = useNetwork()
  if (condition !== 'slow') return null

  return (
    <div className="border-b border-accent bg-accent-tint px-4 py-3 lg:px-6">
      <div className="mx-auto flex max-w-[1440px] items-start gap-3">
        <span aria-hidden="true">ⓘ</span>
        <p role="status" className="font-sans text-ui-sm text-ink">
          <strong className="font-semibold">This is taking longer than usual.</strong> Your
          connection looks slow. Text will appear first — images load after.
        </p>
      </div>
    </div>
  )
}

/**
 * GS-04 server error, as a route-level condition: when requests are failing
 * there is no page to show, so the 500 replaces the content entirely.
 */
export function ServerErrorScreen({ onRetry }) {
  return (
    <ErrorState
      code={500}
      action={
        <Button onClick={onRetry}>Try again</Button>
      }
    />
  )
}

/**
 * GS-08 maintenance mode — the branded holding page. Administrators bypass it,
 * which is the only way anyone could turn it back off.
 */
export function MaintenanceScreen({ isAdmin, onExit }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 py-9 text-center">
      <p className="font-serif text-h4 font-bold text-ink">GreatGod</p>
      <h1 className="mb-3 mt-4 font-serif text-h2 text-ink lg:text-h2-lg">We'll be right back</h1>
      <p className="max-w-reading font-sans text-ui-base text-ink-secondary">
        GreatGod is undergoing scheduled maintenance. We expect to be back within the hour.
      </p>
      {isAdmin && (
        <div className="mt-6">
          <Notice tone="info" title="You're seeing this because you turned it on">
            Administrators bypass maintenance mode.
          </Notice>
          <Button className="mt-4" onClick={onExit}>
            Continue to the site
          </Button>
        </div>
      )}
    </div>
  )
}

/**
 * GS-04, the other half: a crash in a component, caught before it takes the
 * whole app down with a blank white page.
 *
 * Error boundaries have to be class components — there is still no hook
 * equivalent of componentDidCatch. This is the one class in the codebase, and
 * that's why.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    // mock: a real app reports this to Sentry or similar. The console is the
    // only reporter here, but the shape of the call is the same.
    console.error('Caught by ErrorBoundary:', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <ErrorState
          code={500}
          message="This isn't you — something in the page broke. We've been notified automatically."
          action={<Button onClick={() => this.setState({ error: null })}>Try again</Button>}
        />
      )
    }
    return this.props.children
  }
}
