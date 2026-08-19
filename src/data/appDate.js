/**
 * The app's "today".
 *
 * mock: hardcoded to 17 August 2026 — the date the design canvases are set in —
 * instead of `new Date()`. Everything dated in this prototype (today's
 * devotional, "2 hours ago" on a comment, the archive's future-date block) is
 * measured from here, so the demo behaves identically whenever you run it and
 * the content still matches the approved designs.
 *
 * A real app would use the actual current date and get these fixtures from an
 * API that dates its own content.
 */
export const TODAY = new Date('2026-08-17T09:00:00')

/** '2026-08-17' — the key format used by the devotional fixtures. */
export function toDateKey(date) {
  return date.toISOString().slice(0, 10)
}

/** '17 August 2026' — the long form used in article and devotional bylines. */
export function formatDate(dateKey) {
  return new Date(`${dateKey}T12:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/** '9 Aug 2026' — the short form used in dense lists. */
export function formatDateShort(dateKey) {
  return new Date(`${dateKey}T12:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

/** 'Wednesday, 12 August 2026' — the devotional page's dateline. */
export function formatDateWithWeekday(dateKey) {
  return new Date(`${dateKey}T12:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/** '2 hours ago' — comment timestamps, measured from TODAY. */
export function relativeTime(isoString) {
  const minutes = Math.round((TODAY - new Date(isoString)) / 60000)
  // A comment you just posted can be "newer" than TODAY, since TODAY is fixed
  // and your clock isn't. Clamp rather than print a negative age.
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes} minutes ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`
  const days = Math.round(hours / 24)
  if (days < 30) return `${days} day${days === 1 ? '' : 's'} ago`
  return formatDateShort(isoString.slice(0, 10))
}
