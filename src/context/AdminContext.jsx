import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { users as seedUsers, roleLabels } from '../data/users'

/**
 * The user table and the site settings an administrator can change.
 *
 * mock: this is a separate copy of the user list from the one AuthContext logs
 * people in against, so changing a role here doesn't change the role of anyone
 * currently signed in. That's a limitation, but it's the same shape as the real
 * constraint: role changes normally take effect at the next login or token
 * refresh, because a session carries the permissions it was issued with.
 *
 * Admin actions are recorded here and surface in the audit log alongside
 * editorial and moderation activity.
 */

const AdminContext = createContext(null)

const FEATURE_FLAGS = [
  { id: 'comments', label: 'Reader comments', description: 'Comment threads on articles and devotionals.', enabled: true },
  { id: 'giving', label: 'Giving', description: 'The donation flow and recurring gifts.', enabled: true },
  { id: 'audio', label: 'Persistent audio player', description: 'The player bar that follows readers across pages.', enabled: true },
  { id: 'plans', label: 'Reading plans', description: 'Enrolment and daily plan readings.', enabled: true },
  { id: 'newsletter', label: 'Newsletter signup', description: 'Not built in this prototype.', enabled: false },
]

export function AdminProvider({ children }) {
  const [users, setUsers] = useState(() => seedUsers.map((user) => ({ ...user, suspended: false })))
  const [adminLog, setAdminLog] = useState([])
  const [flags, setFlags] = useState(FEATURE_FLAGS)
  const [maintenance, setMaintenance] = useState(false)

  const record = useCallback((entry) => {
    setAdminLog((current) => [{ at: new Date().toISOString(), ...entry }, ...current])
  }, [])

  const getUser = useCallback((id) => users.find((user) => user.id === id), [users])

  const adminCount = useMemo(
    () => users.filter((user) => user.role === 'admin' && !user.suspended).length,
    [users]
  )

  /**
   * Why a role change or suspension must be refused, or null when it's allowed.
   *
   * Two rules, and the split between them matters:
   *
   *   - You may step down from your own role. An administrator who wants to
   *     hand over shouldn't need someone else to do it for them.
   *   - You may not remove the LAST administrator — including by demoting
   *     yourself. Somebody has to be able to get back in.
   *   - You may not suspend your own account, ever. That is never a handover;
   *     it's just locking yourself out, and the undo needs the access you'd
   *     have given up.
   *
   * An earlier version blocked all self-role-changes outright, which made the
   * last-administrator rule unreachable: the self check always fired first, so
   * the safeguard that actually protects the site could never run. Narrowing
   * the self rule to suspension puts the real guard back in play.
   */
  const blockedReason = useCallback(
    (target, actingUser, { nextRole = null, suspending = false } = {}) => {
      if (target.id === actingUser.id && suspending) {
        return "You can't suspend your own account. Ask another administrator if you need to be locked out."
      }

      const losingAdmin =
        target.role === 'admin' &&
        !target.suspended &&
        ((nextRole && nextRole !== 'admin') || suspending)

      if (losingAdmin && adminCount <= 1) {
        return target.id === actingUser.id
          ? "You're the only administrator. Promote someone else before stepping down, or nobody can administer the site."
          : 'This is the last active administrator. Promote someone else first — otherwise nobody can administer the site.'
      }

      return null
    },
    [adminCount]
  )

  const changeRole = useCallback(
    (id, nextRole, by) => {
      setUsers((current) =>
        current.map((user) => (user.id === id ? { ...user, role: nextRole } : user))
      )
      const target = users.find((user) => user.id === id)
      record({
        by,
        action: 'Role changed',
        note: `${target?.name}: ${roleLabels[target?.role]} → ${roleLabels[nextRole]}`,
        source: 'admin',
      })
    },
    [record, users]
  )

  const setSuspended = useCallback(
    (id, suspended, by) => {
      setUsers((current) =>
        current.map((user) => (user.id === id ? { ...user, suspended } : user))
      )
      const target = users.find((user) => user.id === id)
      record({
        by,
        action: suspended ? 'Account suspended' : 'Suspension lifted',
        note: target?.name,
        source: 'admin',
      })
    },
    [record, users]
  )

  const toggleFlag = useCallback(
    (id, by) => {
      setFlags((current) =>
        current.map((flag) => (flag.id === id ? { ...flag, enabled: !flag.enabled } : flag))
      )
      const flag = flags.find((candidate) => candidate.id === id)
      record({
        by,
        action: 'Feature flag changed',
        note: `${flag?.label} turned ${flag?.enabled ? 'off' : 'on'}`,
        source: 'admin',
      })
    },
    [flags, record]
  )

  const setMaintenanceMode = useCallback(
    (on, by) => {
      setMaintenance(on)
      record({ by, action: on ? 'Maintenance mode ON' : 'Maintenance mode off', source: 'admin' })
    },
    [record]
  )

  const value = useMemo(
    () => ({
      users, adminLog, flags, maintenance, adminCount,
      getUser, blockedReason, changeRole, setSuspended, toggleFlag, setMaintenanceMode,
    }),
    [
      users, adminLog, flags, maintenance, adminCount, getUser, blockedReason,
      changeRole, setSuspended, toggleFlag, setMaintenanceMode,
    ]
  )

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (!context) throw new Error('useAdmin must be used inside <AdminProvider>')
  return context
}
