import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

/**
 * Network conditions — real and simulated.
 *
 * Three of the global states (GS-02 offline, GS-03 slow, GS-04 server error)
 * only exist when something goes wrong, and nothing goes wrong in a prototype
 * reading from local fixtures. So the app watches the browser's real online
 * status AND accepts a simulated condition, and `useMockFetch` behaves
 * accordingly. That makes those screens actual behaviour you can trigger,
 * rather than three mockups nobody can reach.
 *
 * `browserOffline` is genuinely real: turn off your wi-fi and the banner
 * appears without touching the simulator.
 */

const NetworkContext = createContext(null)

export const CONDITIONS = [
  { id: 'normal', label: 'Normal' },
  { id: 'slow', label: 'Slow connection (GS-03)' },
  { id: 'offline', label: 'Offline (GS-02)' },
  { id: 'error', label: 'Server error (GS-04)' },
]

export function NetworkProvider({ children }) {
  const [condition, setCondition] = useState('normal')
  const [browserOffline, setBrowserOffline] = useState(() => !navigator.onLine)

  useEffect(() => {
    const goOffline = () => setBrowserOffline(true)
    const goOnline = () => setBrowserOffline(false)
    window.addEventListener('offline', goOffline)
    window.addEventListener('online', goOnline)
    return () => {
      window.removeEventListener('offline', goOffline)
      window.removeEventListener('online', goOnline)
    }
  }, [])

  const offline = browserOffline || condition === 'offline'

  const value = useMemo(
    () => ({
      condition,
      setCondition,
      offline,
      browserOffline,
      // How long a "request" should take, and whether it fails.
      delay: condition === 'slow' ? 3000 : 400,
      failing: condition === 'error',
    }),
    [condition, offline, browserOffline]
  )

  return <NetworkContext.Provider value={value}>{children}</NetworkContext.Provider>
}

export function useNetwork() {
  const context = useContext(NetworkContext)
  if (!context) throw new Error('useNetwork must be used inside <NetworkProvider>')
  return context
}
