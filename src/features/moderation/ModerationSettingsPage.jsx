import { useState } from 'react'
import Radio from '../../components/ui/Radio'
import Notice from '../../components/ui/Notice'
import Toast from '../../components/ui/Toast'

/**
 * Moderation mode per content type (SCR-MOD-06).
 *
 * mock: the setting is local to this screen and doesn't change how comments are
 * handled — CommentsContext always pre-moderates. Wiring it fully would mean
 * every comment path branching on a setting, which is more machinery than a
 * prototype needs; the screen exists to show the choice and its consequences.
 *
 * The consequences are the point. "Post-moderation" means something goes public
 * before a human reads it, and on a Christian publishing platform that is a
 * decision with a cost — so each option states its trade-off rather than
 * presenting three equivalent radio buttons.
 */

const MODES = [
  {
    id: 'pre',
    label: 'Pre-moderation',
    description:
      'Nothing appears until a moderator approves it. Safest, and slowest — expect a day of delay.',
  },
  {
    id: 'post',
    label: 'Post-moderation',
    description:
      'Comments appear immediately and are reviewed afterwards. Faster conversation, but something harmful can be public for hours.',
  },
  {
    id: 'auto',
    label: 'Auto-approve trusted commenters',
    description:
      'First comment is held; after that they post freely. A middle path, and the one most publications settle on.',
  },
]

const CONTENT_TYPES = [
  { id: 'articles', label: 'Articles', default: 'auto' },
  { id: 'devotionals', label: 'Devotionals', default: 'pre' },
  { id: 'sermons', label: 'Sermons', default: 'auto' },
  { id: 'podcasts', label: 'Podcast episodes', default: 'post' },
]

export default function ModerationSettingsPage() {
  const [modes, setModes] = useState(() =>
    Object.fromEntries(CONTENT_TYPES.map((type) => [type.id, type.default]))
  )
  const [saved, setSaved] = useState(false)

  return (
    <div>
      <h1 className="mb-5 font-serif text-h2 text-ink lg:text-h2-lg">Moderation settings</h1>

      {saved && (
        <Toast tone="success" title="Setting saved" className="mb-5" onClose={() => setSaved(false)}>
          Applies to comments posted from now on.
        </Toast>
      )}

      <Notice tone="info" title="Not wired up in this prototype" className="mb-6">
        Every comment is pre-moderated regardless of what's selected here. The screen shows the
        choice and what each mode costs.
      </Notice>

      <div className="flex flex-col gap-8">
        {CONTENT_TYPES.map((type) => (
          <section key={type.id}>
            <h2 className="mb-3 font-sans text-ui-md text-ink">{type.label}</h2>
            <div className="flex flex-col gap-4">
              {MODES.map((mode) => (
                <div key={mode.id}>
                  <Radio
                    name={`mode-${type.id}`}
                    label={mode.label}
                    checked={modes[type.id] === mode.id}
                    onChange={() => {
                      setModes((current) => ({ ...current, [type.id]: mode.id }))
                      setSaved(true)
                    }}
                  />
                  <p className="ml-8 mt-1 font-sans text-ui-sm text-ink-secondary">
                    {mode.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
