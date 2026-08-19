import { createContext, useCallback, useContext, useEffect, useState } from 'react'

/**
 * ThemeContext — light/dark, stored in localStorage.
 *
 * All this does is set data-theme="dark" on <html>. Every colour in the app is
 * a CSS custom property that is redefined under that attribute, so switching
 * themes changes ~30 variable values and nothing else. No component re-renders
 * because of the theme, and no component contains theme-specific markup.
 *
 * index.html sets the attribute before React mounts so a dark-mode reader never
 * sees a white flash; this context takes over from there.
 */

const STORAGE_KEY = 'greatgod-theme'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark')
    } else {
      root.removeAttribute('data-theme')
    }
    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside <ThemeProvider>')
  return context
}

/** Saved choice wins; otherwise follow the operating system. */
function readInitialTheme() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'dark' || saved === 'light') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
