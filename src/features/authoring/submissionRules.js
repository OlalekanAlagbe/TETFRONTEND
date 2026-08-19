import { allBooks, chapterCount } from '../../data/scripture'

/**
 * The rules a piece must satisfy before it can be submitted (SCR-WRT-10), and
 * the Scripture reference validation the insertion tool uses (SCR-WRT-03).
 *
 * Kept out of the components because both the checklist panel and the submit
 * button need the same answer, and because rules that live in a component tend
 * to get a second, slightly different copy the next time someone needs them.
 */

const WORDS_PER_MINUTE = 220

export function wordCount(body) {
  return body.trim() ? body.trim().split(/\s+/).length : 0
}

export function readingMinutes(body) {
  return Math.max(1, Math.round(wordCount(body) / WORDS_PER_MINUTE))
}

/**
 * Returns one entry per rule: { id, label, passed, required }.
 *
 * `required: true` blocks submission. `required: false` is advice — the design
 * calls these "suggestions" and lets the author submit anyway, which is the
 * right split: an editor can fix a missing topic, but nobody can invent the
 * Scripture the piece was supposed to cite.
 */
export function checklistFor(submission) {
  const words = wordCount(submission.body)
  const minutes = readingMinutes(submission.body)

  return [
    {
      id: 'title',
      label: 'Title and dek written',
      passed: submission.title.trim().length > 0 && submission.dek.trim().length > 0,
      required: true,
      help: 'The dek is the one-sentence summary under the headline.',
    },
    {
      id: 'body',
      label: 'Has a body (at least 150 words)',
      passed: words >= 150,
      required: true,
      help: `Currently ${words} word${words === 1 ? '' : 's'}.`,
    },
    {
      id: 'scripture',
      label: 'At least one Scripture reference linked',
      passed: submission.scriptureRefs.length > 0,
      required: true,
      help: 'Use the Scripture tool so the reference appears in the index.',
    },
    {
      id: 'topic',
      label: 'Category assigned',
      passed: submission.topic.trim().length > 0,
      required: false,
      help: 'An editor can assign one, but you know the piece better.',
    },
    {
      id: 'length',
      label: 'Reviewed for length (4–12 min read)',
      passed: minutes >= 4 && minutes <= 12,
      required: false,
      help: `Currently about ${minutes} min. Longer pieces get read less on mobile.`,
    },
  ]
}

export function canSubmit(submission) {
  return checklistFor(submission)
    .filter((rule) => rule.required)
    .every((rule) => rule.passed)
}

/**
 * Parse and validate a reference like "Psalm 42:11" or "Isaiah 52:13–53:12".
 *
 * Returns { ok: true, ref } or { ok: false, message }. The book list and
 * chapter counts come from data/scripture.js, so the tool can't accept a
 * reference the Scripture index would then fail to display.
 */
export function parseReference(input) {
  const text = input.trim().replace(/[–—]/g, '-')
  if (!text) return { ok: false, message: 'Enter a reference, like Psalm 42:11.' }

  // "1 Samuel 3:3" — book name may contain a leading number and spaces.
  const match = text.match(/^((?:\d\s)?[A-Za-z ]+?)\s+(\d+)(?::(\d+))?(?:-(\d+)(?::(\d+))?)?$/)
  if (!match) {
    return { ok: false, message: 'Use the form Book chapter:verse, like Psalm 42:11.' }
  }

  const [, rawBook, chapter, verse, rangeEnd, rangeEndVerse] = match
  const book = normaliseBook(rawBook)

  if (!book) {
    return {
      ok: false,
      message: `"${rawBook.trim()}" isn't a book GreatGod indexes. Apocryphal books aren't included.`,
    }
  }

  const chapterNumber = Number(chapter)
  const chapters = chapterCount(book)
  if (chapterNumber < 1 || (chapters !== null && chapterNumber > chapters)) {
    return { ok: false, message: `${book} has ${chapters} chapters.` }
  }

  // A range that crosses chapters is valid — Isaiah 52:13-53:12 is one passage.
  const crossesChapters = Boolean(rangeEndVerse)

  return {
    ok: true,
    ref: {
      book,
      chapter: chapterNumber,
      reference: text.replace(/-/g, '–'),
      role: 'primary',
    },
    note: crossesChapters ? 'Multi-chapter range — indexed under the first chapter.' : null,
  }
}

/** 'psalm' and 'psalms' both mean Psalms; matching is case-insensitive. */
function normaliseBook(raw) {
  const cleaned = raw.trim().toLowerCase()
  const singularToPlural = { psalm: 'psalms' }
  const target = singularToPlural[cleaned] ?? cleaned
  return allBooks.find((book) => book.toLowerCase() === target) ?? null
}

/**
 * Scripture references written in the prose but never linked (SCR-WRT-04).
 *
 * Finds anything shaped like a citation, drops the ones already in the piece's
 * reference list, and returns the rest so the editor can offer to link them.
 */
export function detectUnlinkedReferences(body, linkedRefs) {
  const linked = new Set(linkedRefs.map((ref) => ref.reference.replace(/[–—]/g, '-').toLowerCase()))
  const pattern = /((?:\d\s)?[A-Z][a-z]+)\s+(\d+):(\d+)(?:-\d+)?/g

  const found = new Map()
  for (const match of body.matchAll(pattern)) {
    const [full, rawBook] = match
    if (!normaliseBook(rawBook)) continue
    const key = full.toLowerCase()
    if (linked.has(key)) continue
    found.set(key, full)
  }

  return [...found.values()]
}
