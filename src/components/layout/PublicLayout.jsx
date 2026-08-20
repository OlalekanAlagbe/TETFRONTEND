import { Outlet, useLocation } from 'react-router-dom'
import TopBar from './TopBar'
import PlayerBar from './PlayerBar'
import PrototypePanel from './PrototypePanel'
import SessionExpiredModal from './SessionExpiredModal'
import {
  ErrorBoundary,
  MaintenanceScreen,
  OfflineBanner,
  ServerErrorScreen,
  SlowNetworkBanner,
} from './GlobalStates'
import { useAuth } from '../../context/AuthContext'
import { useAdmin } from '../../context/AdminContext'
import { useNetwork } from '../../context/NetworkContext'

/**
 * Switch for the prototype control panel — the drawer that simulates offline,
 * slow connections, server errors and session expiry.
 *
 * Off, so the deployed site shows nothing that isn't part of the product. The
 * panel itself is kept (PrototypePanel.jsx) because it's the only way to reach
 * those states on demand: flip this to true when you need to demonstrate them,
 * then flip it back.
 */
const SHOW_PROTOTYPE_CONTROLS = false

/**
 * The frame every page sits in, and the one place the global states are decided.
 *
 * Order matters here, and it's the order of severity:
 *   1. Maintenance mode replaces the site for everyone except administrators.
 *   2. A failing server replaces the page — there's nothing to render.
 *   3. Offline and slow are banners: the page still renders, because everything
 *      in this prototype is local, which is precisely the "cached content"
 *      situation GS-02 describes.
 *   4. Anything that throws below here is caught by the ErrorBoundary rather
 *      than blanking the screen.
 */
export default function PublicLayout() {
  const location = useLocation()
  const { user } = useAuth()
  const { maintenance, setMaintenanceMode } = useAdmin()
  const { failing, setCondition } = useNetwork()

  const isAdmin = user?.role === 'admin'

  if (maintenance && !isAdmin) {
    return <MaintenanceScreen isAdmin={false} />
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      {maintenance && isAdmin && (
        <div className="bg-warning-tint px-4 py-2 text-center font-sans text-ui-sm text-warning">
          Maintenance mode is on — readers can't see the site. You're bypassing it.
        </div>
      )}

      <TopBar />
      <OfflineBanner />
      <SlowNetworkBanner />

      <div className="flex-1">
        {failing ? (
          <ServerErrorScreen onRetry={() => setCondition('normal')} />
        ) : (
          // Keyed on the path so a crash on one page doesn't leave the error
          // screen up after navigating somewhere else.
          <ErrorBoundary key={location.pathname}>
            <Outlet />
          </ErrorBoundary>
        )}
      </div>

      <PlayerBar />

      <footer className="border-t border-border px-4 py-6 lg:px-6">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 font-sans text-ui-sm text-ink-secondary">
          <span>GreatGod — Christian publishing and media.</span>
          <span>Frontend prototype. No account, payment or content here is real.</span>
        </div>
      </footer>

      <SessionExpiredModal />
      {SHOW_PROTOTYPE_CONTROLS && <PrototypePanel />}
    </div>
  )
}
