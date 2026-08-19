import { useTheme } from '../../context/ThemeContext'

/**
 * The dark mode switch. Lives in the top bar on every surface.
 *
 * The label says what happens when you press it ("Switch to dark theme"), not
 * what the current state is — that's the rule for toggle buttons that show an
 * icon rather than a switch.
 */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} theme`}
      title={`Switch to ${nextTheme} theme`}
      className="inline-flex h-6 w-6 items-center justify-center rounded-sm text-ink-secondary hover:bg-ink-tint hover:text-ink"
    >
      <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
    </button>
  )
}
