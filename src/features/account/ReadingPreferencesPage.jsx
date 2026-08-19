import { useState } from 'react'
import Button from '../../components/ui/Button'
import Radio from '../../components/ui/Radio'
import Select from '../../components/ui/Select'
import Checkbox from '../../components/ui/Checkbox'
import Notice from '../../components/ui/Notice'
import Toast from '../../components/ui/Toast'
import { useReader } from '../../context/ReaderContext'
import { useTheme } from '../../context/ThemeContext'
import { allTopics } from '../../data/articles'

/**
 * Reading preferences (SCR-ACC-04) and topic preferences (SCR-ACC-05).
 *
 * Text size is applied for real: it sets the root font size, and because the
 * entire type scale is in rem, every heading, body paragraph and button scales
 * with it. That's the payoff for the design system's rem-based scale, and it's
 * the same mechanism that makes 200% browser zoom work (GS-10).
 *
 * Theme reads and writes ThemeContext, so this control and the top-bar toggle
 * are the same switch rather than two that can disagree.
 */

const TEXT_SIZES = [
  { id: 'small', label: 'Small', rootSize: '15px' },
  { id: 'medium', label: 'Medium (default)', rootSize: '16px' },
  { id: 'large', label: 'Large', rootSize: '18px' },
]

export default function ReadingPreferencesPage() {
  const { preferences, updatePreferences } = useReader()
  const { theme, toggleTheme } = useTheme()
  const [saved, setSaved] = useState(false)

  function setTextSize(id) {
    updatePreferences({ textSize: id })
    // The whole type scale is in rem, so one root value moves everything.
    document.documentElement.style.fontSize = TEXT_SIZES.find((size) => size.id === id).rootSize
    setSaved(true)
  }

  function toggleTopic(topic) {
    const topics = preferences.topics.includes(topic)
      ? preferences.topics.filter((entry) => entry !== topic)
      : [...preferences.topics, topic]
    updatePreferences({ topics })
    setSaved(true)
  }

  return (
    <div>
      <h1 className="mb-5 font-serif text-h2 text-ink lg:text-h2-lg">Reading preferences</h1>

      {saved && (
        <Toast tone="success" title="Preferences saved" className="mb-5" onClose={() => setSaved(false)}>
          Applied straight away — no save button needed.
        </Toast>
      )}

      <section className="mb-8">
        <h2 className="mb-3 font-sans text-ui-md text-ink">Text size</h2>
        <div className="flex flex-col gap-3">
          {TEXT_SIZES.map((size) => (
            <Radio
              key={size.id}
              name="text-size"
              label={size.label}
              checked={preferences.textSize === size.id}
              onChange={() => setTextSize(size.id)}
            />
          ))}
        </div>
        <p className="mt-3 font-sans text-ui-sm text-ink-secondary">
          Your browser's own zoom works too — everything here is sized in rem, so both scale the
          whole page rather than only the body text.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 font-sans text-ui-md text-ink">Theme</h2>
        <div className="flex flex-col gap-3">
          <Radio
            name="theme"
            label="Light"
            checked={theme === 'light'}
            onChange={() => theme !== 'light' && toggleTheme()}
          />
          <Radio
            name="theme"
            label="Dark"
            checked={theme === 'dark'}
            onChange={() => theme !== 'dark' && toggleTheme()}
          />
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 font-sans text-ui-md text-ink">Bible translation</h2>
        <Select
          label="Preferred translation"
          options={['ESV', 'NIV', 'KJV', 'NLT']}
          value={preferences.translation}
          onChange={(event) => {
            updatePreferences({ translation: event.target.value })
            setSaved(true)
          }}
        />
        {preferences.translation !== 'ESV' && (
          <Notice tone="warning" title="Not available under our licence" className="mt-3">
            {/* mock: no Bible API is wired up, so ESV is the only text present.
                The real constraint is the same shape — a licence per translation. */}
            GreatGod's licence covers ESV only. Passages will continue to display in ESV.
          </Notice>
        )}
      </section>

      <section>
        <h2 className="mb-1 font-sans text-ui-md text-ink">Topics you follow</h2>
        <p className="mb-3 font-sans text-ui-sm text-ink-secondary">
          Used to order what you see first. Follow none and you'll get everything, newest first.
        </p>
        <div className="flex flex-col gap-3">
          {allTopics().map((topic) => (
            <Checkbox
              key={topic}
              label={topic}
              checked={preferences.topics.includes(topic)}
              onChange={() => toggleTopic(topic)}
            />
          ))}
        </div>
        {preferences.topics.length === 0 && (
          <p className="mt-3 font-serif text-caption italic text-ink-secondary">
            No topics followed — your homepage will show everything.
          </p>
        )}
      </section>
    </div>
  )
}
