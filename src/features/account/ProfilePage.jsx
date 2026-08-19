import { useState } from 'react'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Avatar from '../../components/ui/Avatar'
import Notice from '../../components/ui/Notice'
import Toast from '../../components/ui/Toast'
import { useAuth } from '../../context/AuthContext'

/**
 * Profile edit (SCR-ACC-02) — idle, dirty (unsaved), saving, saved.
 *
 * The dirty state is the one worth having: the save button stays disabled
 * until something actually changes, and a warning appears once it has, so
 * nobody wonders whether their edit took.
 *
 * mock: saving updates local state and nothing else. A real app would PATCH
 * /api/me, and changing the email would kick off the re-verification flow in
 * SCR-ACC-03 rather than taking effect immediately — which is why email is
 * read-only here rather than pretending to be editable.
 */
export default function ProfilePage() {
  const { user } = useAuth()

  const [form, setForm] = useState({ name: user.name, bio: '', location: '' })
  const [saved, setSaved] = useState(null)
  const [saving, setSaving] = useState(false)

  const dirty = form.name !== user.name || form.bio !== '' || form.location !== ''

  function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setSaved(new Date().toISOString())
    }, 600)
  }

  return (
    <div>
      <h1 className="mb-5 font-serif text-h2 text-ink lg:text-h2-lg">Profile</h1>

      {saved && (
        <Toast tone="success" title="Profile saved" className="mb-5" onClose={() => setSaved(null)}>
          Your changes are visible to other readers straight away.
        </Toast>
      )}

      <div className="mb-6 flex items-center gap-4">
        <Avatar name={form.name || user.name} size="lg" />
        <div>
          {/* mock: no upload target exists, so the control is honest about it. */}
          <Button variant="secondary" size="sm" disabled>
            Upload a photo
          </Button>
          <p className="mt-2 font-sans text-ui-xs text-ink-secondary">
            Not available in this prototype — initials are used instead.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex max-w-field flex-col gap-5">
        <Input
          label="Display name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          className="max-w-none"
          required
        />

        <Input
          label="Email"
          value={user.email}
          hint="Changing your email requires re-verification, which this prototype doesn't do."
          disabled
          className="max-w-none"
        />

        <Input
          as="textarea"
          label="About you"
          hint="Shown on your public profile if you publish."
          value={form.bio}
          onChange={(event) => setForm({ ...form, bio: event.target.value })}
          className="max-w-none"
        />

        <Input
          label="Location"
          placeholder="Lagos, Nigeria"
          value={form.location}
          onChange={(event) => setForm({ ...form, location: event.target.value })}
          className="max-w-none"
        />

        {dirty && !saving && (
          <Notice tone="warning" title="You have unsaved changes">
            Save before leaving this page or your edits will be lost.
          </Notice>
        )}

        <div>
          <Button type="submit" loading={saving} disabled={!dirty}>
            {saving ? 'Saving' : 'Save profile'}
          </Button>
        </div>
      </form>
    </div>
  )
}
