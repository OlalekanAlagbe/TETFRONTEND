import { useState } from 'react'
import Checkbox from '../../components/ui/Checkbox'
import Notice from '../../components/ui/Notice'
import Toast from '../../components/ui/Toast'
import { useReader } from '../../context/ReaderContext'

/**
 * Notification preferences (SCR-ACC-12).
 *
 * The state worth building here is "transactional locked": you cannot turn off
 * password resets and receipts, because they're not marketing — they're how the
 * account works, and in most jurisdictions they're the only email you're
 * allowed to send to someone who has opted out of everything. The checkbox is
 * disabled AND explained, rather than silently missing.
 */

const CHANNELS = [
  {
    id: 'dailyDevotional',
    label: "Today's devotional",
    description: 'One email each morning with the day\'s reading.',
  },
  {
    id: 'weeklyDigest',
    label: 'Weekly digest',
    description: 'What was published this week, sent on Saturdays.',
  },
  {
    id: 'commentReplies',
    label: 'Replies to my comments',
    description: 'When someone responds to something you wrote.',
  },
  {
    id: 'newFromFollowed',
    label: 'New work from authors I follow',
    description: 'Sent no more than once a day.',
  },
]

export default function NotificationsPage() {
  const { preferences, updatePreferences } = useReader()
  const [saved, setSaved] = useState(false)

  function toggle(id, value) {
    updatePreferences({ notifications: { ...preferences.notifications, [id]: value } })
    setSaved(true)
  }

  const allOff = CHANNELS.every((channel) => !preferences.notifications[channel.id])

  return (
    <div>
      <h1 className="mb-5 font-serif text-h2 text-ink lg:text-h2-lg">Notifications</h1>

      {saved && (
        <Toast tone="success" title="Preferences saved" className="mb-5" onClose={() => setSaved(false)}>
          Changes take effect with the next send.
        </Toast>
      )}

      <ul className="flex flex-col gap-5">
        {CHANNELS.map((channel) => (
          <li key={channel.id}>
            <Checkbox
              label={channel.label}
              checked={preferences.notifications[channel.id]}
              onChange={(event) => toggle(channel.id, event.target.checked)}
            />
            <p className="ml-8 mt-1 font-sans text-ui-sm text-ink-secondary">
              {channel.description}
            </p>
          </li>
        ))}

        <li className="border-t border-border pt-5">
          <Checkbox
            label="Account and security emails"
            checked
            disabled
            readOnly
          />
          <p className="ml-8 mt-1 font-sans text-ui-sm text-ink-secondary">
            Password resets, login alerts and donation receipts. These can't be turned off — they're
            how your account tells you something important has happened.
          </p>
        </li>
      </ul>

      {allOff && (
        <Notice tone="info" title="You've turned off every optional email" className="mt-6">
          You'll still get account and security messages. Nothing else will be sent.
        </Notice>
      )}
    </div>
  )
}
