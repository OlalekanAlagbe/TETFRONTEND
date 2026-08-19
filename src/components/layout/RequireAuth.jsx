import { Navigate, Outlet, useLocation } from 'react-router-dom'
import ErrorState from './ErrorState'
import { useAuth } from '../../context/AuthContext'

/**
 * Route guard. Wrap routes in it and they require a session:
 *
 *   <Route element={<RequireAuth />}>
 *     <Route path="account" element={<AccountPage />} />
 *   </Route>
 *
 * Two different refusals, deliberately:
 *   - Not signed in → send them to log in, remembering where they were headed
 *     so LoginPage can put them back there afterwards.
 *   - Signed in but wrong role → 403. Bouncing them to a login screen they're
 *     already past would be a dead end.
 *
 * ⚠ mock: this is a client-side check on client-side state, which means it is
 * decoration, not security. Anyone can edit their own browser storage. A real
 * app enforces every one of these rules on the server, on every request, and
 * treats the client guard as a UX nicety only.
 */
export default function RequireAuth({ roles }) {
  const { signedIn, user } = useAuth()
  const location = useLocation()

  if (!signedIn) {
    return <Navigate to="/login" state={{ from: location.pathname + location.search }} replace />
  }

  if (roles && !roles.includes(user.role)) {
    return (
      <ErrorState
        code={403}
        message={`This area is limited to ${roles.join(', ')} accounts. You're signed in as a ${user.role}.`}
      />
    )
  }

  return <Outlet />
}
