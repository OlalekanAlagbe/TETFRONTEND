import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { findUserByEmail, users, MOCK_TOTP_CODE, MOCK_BACKUP_CODES } from '../data/users'

/**
 * The mock session.
 *
 * mock: everything here happens in the browser. `login` compares a plaintext
 * password against data/users.js, and the "session" is a user id in storage.
 * A real implementation would POST credentials to an API, receive an httpOnly
 * session cookie (or a short-lived JWT plus a refresh token), and this context
 * would hold only what the server told it about the current user — never a
 * password, and never the ability to decide for itself whether a login succeeded.
 *
 * Two things here ARE faithful to the real design, though, and are the reason
 * the shape is worth getting right now:
 *
 *   1. Log in can end in three places, not two: signed in, rejected, or
 *      "needs a second factor". `pendingTwoFactor` is that third state.
 *   2. Remember-me chooses the storage: localStorage survives a browser
 *      restart, sessionStorage doesn't. That's the actual difference the
 *      checkbox makes, so it's the difference implemented here.
 */

const STORAGE_KEY = 'greatgod-session'
const MAX_ATTEMPTS = 5

/**
 * How long a session survives without activity (GS-07).
 *
 * Twenty minutes is short for a reading site and normal for one with an
 * editorial back office — the same session can publish an article or issue a
 * ban, so it shouldn't sit unattended on a shared machine indefinitely.
 */
const IDLE_TIMEOUT_MS = 20 * 60 * 1000

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredSession)

  // Email of the account that has passed password check but still owes a code.
  const [pendingTwoFactor, setPendingTwoFactor] = useState(null)

  // Failed attempts per email, this page load only. A real app counts these
  // server-side — otherwise refreshing the page resets the lockout, which is
  // exactly what happens here.
  const [failedAttempts, setFailedAttempts] = useState({})

  // Accounts locked during this session, on top of those locked in the fixture.
  const [lockedEmails, setLockedEmails] = useState([])

  // Registered-this-session accounts, so you can register then log in.
  const [extraUsers, setExtraUsers] = useState([])

  // GS-07: set when a session times out, so the app can say what happened
  // rather than silently returning someone to a logged-out homepage.
  const [sessionExpired, setSessionExpired] = useState(false)

  useEffect(() => {
    if (!user) {
      localStorage.removeItem(STORAGE_KEY)
      sessionStorage.removeItem(STORAGE_KEY)
    }
  }, [user])

  const findAccount = useCallback(
    (email) =>
      findUserByEmail(email) ??
      extraUsers.find((candidate) => candidate.email.toLowerCase() === email.trim().toLowerCase()),
    [extraUsers]
  )

  /**
   * Returns a result object rather than throwing, because every failure here is
   * a normal thing a user does and the screen has copy for each one.
   *
   *   { ok: true }                        signed in
   *   { ok: true, twoFactorRequired }     password fine, code needed
   *   { ok: false, reason, ... }          'invalid' | 'locked' | 'unverified'
   */
  const login = useCallback(
    (email, password, { remember = false } = {}) => {
      const account = findAccount(email)
      const isLocked = account?.locked || lockedEmails.includes(email.trim().toLowerCase())

      if (isLocked) return { ok: false, reason: 'locked' }

      if (!account || account.password !== password) {
        const key = email.trim().toLowerCase()
        const attempts = (failedAttempts[key] ?? 0) + 1
        setFailedAttempts((current) => ({ ...current, [key]: attempts }))

        if (attempts >= MAX_ATTEMPTS) {
          setLockedEmails((current) => [...current, key])
          return { ok: false, reason: 'locked' }
        }
        return { ok: false, reason: 'invalid', attemptsLeft: MAX_ATTEMPTS - attempts }
      }

      if (!account.verified) return { ok: false, reason: 'unverified', email: account.email }

      if (account.twoFactorEnabled) {
        setPendingTwoFactor({ email: account.email, remember })
        return { ok: true, twoFactorRequired: true }
      }

      startSession(account, remember)
      setUser(publicUser(account))
      return { ok: true }
    },
    [failedAttempts, findAccount, lockedEmails]
  )

  /** Second step of login. Accepts the mock TOTP or any unused backup code. */
  const verifyTwoFactor = useCallback(
    (code) => {
      if (!pendingTwoFactor) return { ok: false, reason: 'expired' }

      const normalised = code.trim().toUpperCase()
      const isValid = normalised === MOCK_TOTP_CODE || MOCK_BACKUP_CODES.includes(normalised)
      if (!isValid) return { ok: false, reason: 'invalid' }

      const account = findAccount(pendingTwoFactor.email)
      startSession(account, pendingTwoFactor.remember)
      setUser(publicUser(account))
      setPendingTwoFactor(null)
      return { ok: true }
    },
    [findAccount, pendingTwoFactor]
  )

  const cancelTwoFactor = useCallback(() => setPendingTwoFactor(null), [])

  /**
   * Registration. The new account is unverified, exactly like the real flow —
   * which is why the screen after this one is "check your email" and not the
   * homepage.
   */
  const register = useCallback(
    ({ name, email, password }) => {
      if (findAccount(email)) return { ok: false, reason: 'email-in-use' }

      const account = {
        id: `local-${Date.now()}`,
        name,
        email,
        password,
        role: 'reader',
        verified: false,
        twoFactorEnabled: false,
        locked: false,
        authorSlug: null,
      }
      setExtraUsers((current) => [...current, account])
      return { ok: true, email }
    },
    [findAccount]
  )

  /** mock: marks an account verified without checking any token. */
  const verifyEmail = useCallback((email) => {
    setExtraUsers((current) =>
      current.map((account) =>
        account.email.toLowerCase() === email.toLowerCase()
          ? { ...account, verified: true }
          : account
      )
    )
    const seeded = users.find((account) => account.email.toLowerCase() === email.toLowerCase())
    if (seeded) seeded.verified = true // fixtures are module state; fine for a prototype
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setPendingTwoFactor(null)
    setSessionExpired(false)
  }, [])

  /** End the session because it went idle, not because anyone asked. */
  const expireSession = useCallback(() => {
    setUser(null)
    setPendingTwoFactor(null)
    setSessionExpired(true)
  }, [])

  const dismissExpiry = useCallback(() => setSessionExpired(false), [])

  /**
   * The idle timer. Any of these events counts as being present; the clock
   * restarts on each. A real app would ALSO have the server expire the token —
   * a client-side timer is a courtesy to the user, not a security control,
   * because anyone can stop it running.
   */
  useEffect(() => {
    if (!user) return

    let timer
    const reset = () => {
      clearTimeout(timer)
      timer = setTimeout(expireSession, IDLE_TIMEOUT_MS)
    }

    const events = ['pointerdown', 'keydown', 'scroll', 'focus']
    events.forEach((event) => window.addEventListener(event, reset, { passive: true }))
    reset()

    return () => {
      clearTimeout(timer)
      events.forEach((event) => window.removeEventListener(event, reset))
    }
  }, [user, expireSession])

  const value = useMemo(
    () => ({
      user,
      signedIn: user !== null,
      pendingTwoFactor,
      sessionExpired,
      login,
      logout,
      expireSession,
      dismissExpiry,
      register,
      verifyEmail,
      verifyTwoFactor,
      cancelTwoFactor,
    }),
    [
      user, pendingTwoFactor, sessionExpired, login, logout, expireSession, dismissExpiry,
      register, verifyEmail, verifyTwoFactor, cancelTwoFactor,
    ]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>')
  return context
}

/** Never put the password in the session object, even a mock one. */
function publicUser(account) {
  const { password, ...rest } = account
  return rest
}

/** Remember-me is the difference between these two stores. That's the whole feature. */
function startSession(account, remember) {
  const store = remember ? localStorage : sessionStorage
  store.setItem(STORAGE_KEY, account.id)
}

function readStoredSession() {
  const id = localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(STORAGE_KEY)
  if (!id) return null
  const account = users.find((candidate) => candidate.id === id)
  return account ? publicUser(account) : null
}
