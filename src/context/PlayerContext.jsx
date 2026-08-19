import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

/**
 * The persistent audio player (SCR-PUB-19).
 *
 * This is context rather than page state for one specific reason: the player
 * has to keep playing while you navigate. A podcast episode you started must
 * still be running when you land on an article three routes later — so its
 * state has to live above the router, and the bar is rendered by the layout.
 *
 * mock: there is no <audio> element. `play()` starts an interval that advances
 * `position` one second at a time, and a short 'buffering' phase before it
 * starts, so the buffering state is demonstrable. A real implementation would
 * own an <audio> element, read timeupdate/waiting/error events off it, and
 * register with the Media Session API for lock-screen controls.
 */

const PlayerContext = createContext(null)

export function PlayerProvider({ children }) {
  // `track` is { title, subtitle, durationSeconds, path } or null when hidden.
  const [track, setTrack] = useState(null)
  const [status, setStatus] = useState('paused') // paused | playing | buffering | error
  const [position, setPosition] = useState(0)
  const intervalRef = useRef(null)

  // One effect owns the timer. Anything that changes status starts or stops it
  // here, so there's no way to leave an interval running behind a paused player.
  useEffect(() => {
    if (status !== 'playing') return

    intervalRef.current = setInterval(() => {
      setPosition((current) => {
        if (!track || current >= track.durationSeconds) {
          setStatus('paused')
          return current
        }
        return current + 1
      })
    }, 1000)

    return () => clearInterval(intervalRef.current)
  }, [status, track])

  const load = useCallback((nextTrack) => {
    setTrack(nextTrack)
    setPosition(0)
    setStatus('buffering')
    // mock: a real player would leave 'buffering' when the audio element fires
    // 'canplay'. Here a timeout stands in for the network.
    setTimeout(() => setStatus('playing'), 700)
  }, [])

  const toggle = useCallback(() => {
    setStatus((current) => (current === 'playing' ? 'paused' : 'playing'))
  }, [])

  const close = useCallback(() => {
    setTrack(null)
    setStatus('paused')
    setPosition(0)
  }, [])

  return (
    <PlayerContext.Provider value={{ track, status, position, load, toggle, close }}>
      {children}
    </PlayerContext.Provider>
  )
}

export function usePlayer() {
  const context = useContext(PlayerContext)
  if (!context) throw new Error('usePlayer must be used inside <PlayerProvider>')
  return context
}
