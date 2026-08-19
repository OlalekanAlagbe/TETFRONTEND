import { useEffect, useState } from 'react'
import { useNetwork } from '../context/NetworkContext'

/**
 * Pretend to load data from a server.
 *
 * mock: every screen in the design has a loading state, and every one of them
 * would be a real request. Rather than copy the same
 * useState/useEffect/setTimeout into a dozen pages, they all call this:
 *
 *   const { data, loading } = useMockFetch(() => getArticle(slug), [slug])
 *
 * A real app would replace the body of this hook with fetch() (or React Query)
 * and every call site would keep working unchanged — which is the point of
 * having the seam here rather than inside each page.
 *
 * The delay comes from NetworkContext, so simulating a slow connection makes
 * every skeleton in the app visibly linger instead of flashing past. Offline
 * and server-error conditions are handled once by the layout rather than by
 * each page, because they replace the whole screen rather than one panel.
 *
 * Returning undefined from `getData` means "not found", which pages treat as a
 * 404.
 */
export function useMockFetch(getData, deps = [], delayOverride) {
  const { delay } = useNetwork()
  const [state, setState] = useState({ data: undefined, loading: true })

  const effectiveDelay = delayOverride ?? delay

  useEffect(() => {
    let cancelled = false
    setState({ data: undefined, loading: true })

    const timer = setTimeout(() => {
      // The cancelled flag stops a slow "response" from overwriting a newer one
      // when you navigate away mid-load — the classic race React warns about.
      if (!cancelled) setState({ data: getData(), loading: false })
    }, effectiveDelay)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, effectiveDelay])

  return state
}
