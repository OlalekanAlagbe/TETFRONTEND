/**
 * The Scripture index (SCR-PUB-14, SCR-PUB-15).
 *
 * Two things live here: the book list, and a small number of chapters with
 * actual verse text.
 *
 * mock: only the chapters listed in `chapterText` have verses, because verse
 * text is licensed. A real app would call a Bible API per translation and would
 * have to handle the "licence restricted — no preview available" state from
 * SCR-PUB-16, which is why `getChapterText` returns null rather than throwing:
 * the page is expected to cope with text it isn't allowed to show.
 *
 * The list of content referencing a passage is NOT stored here. It's derived
 * from the `scriptureRefs` on each piece of content, so a new article that
 * cites Romans 8 appears in the index automatically — see contentForChapter().
 */

export const oldTestament = [
  'Genesis', 'Exodus', 'Leviticus', 'Numbers', 'Deuteronomy', 'Joshua', 'Judges', 'Ruth',
  '1 Samuel', '2 Samuel', 'Job', 'Psalms', 'Proverbs', 'Ecclesiastes', 'Isaiah', 'Jeremiah',
  'Lamentations', 'Ezekiel', 'Daniel', 'Micah', 'Obadiah',
]

export const newTestament = [
  'Matthew', 'Mark', 'Luke', 'John', 'Acts', 'Romans', '1 Corinthians', '2 Corinthians',
  'Galatians', 'Ephesians', 'Philippians', '1 Thessalonians', 'Hebrews', 'James', '1 Peter',
  'Revelation',
]

export const allBooks = [...oldTestament, ...newTestament]

/**
 * How many chapters each book has. Every book in the two lists above must
 * appear here — the Scripture tool in the editor validates against this, and a
 * missing entry means a real citation gets rejected as out of range.
 */
const chapterCounts = {
  // Old Testament
  Genesis: 50, Exodus: 40, Leviticus: 27, Numbers: 36, Deuteronomy: 34, Joshua: 24,
  Judges: 21, Ruth: 4, '1 Samuel': 31, '2 Samuel': 24, Job: 42, Psalms: 150,
  Proverbs: 31, Ecclesiastes: 12, Isaiah: 66, Jeremiah: 52, Lamentations: 5,
  Ezekiel: 48, Daniel: 12, Micah: 7, Obadiah: 1,
  // New Testament
  Matthew: 28, Mark: 16, Luke: 24, John: 21, Acts: 28, Romans: 16,
  '1 Corinthians': 16, '2 Corinthians': 13, Galatians: 6, Ephesians: 6,
  Philippians: 4, '1 Thessalonians': 5, Hebrews: 13, James: 5, '1 Peter': 5,
  Revelation: 22,
}

/**
 * Returns null for a book with no recorded count, and callers skip the range
 * check rather than guessing. Wrongly rejecting a real citation is a worse
 * failure than letting an out-of-range one through — an editor catches the
 * second, but the first just makes the tool look broken to someone who is right.
 */
export function chapterCount(book) {
  return chapterCounts[book] ?? null
}

/**
 * Verse text, where we have it. Keyed 'Book chapter'.
 */
const chapterText = {
  'Psalms 23': [
    'The LORD is my shepherd; I shall not want.',
    'He makes me lie down in green pastures. He leads me beside still waters.',
    'He restores my soul. He leads me in paths of righteousness for his name\'s sake.',
    'Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me; your rod and your staff, they comfort me.',
    'You prepare a table before me in the presence of my enemies; you anoint my head with oil; my cup overflows.',
    'Surely goodness and mercy shall follow me all the days of my life, and I shall dwell in the house of the LORD forever.',
  ],
  'Lamentations 3': [
    'The steadfast love of the LORD never ceases; his mercies never come to an end;',
    'they are new every morning; great is your faithfulness.',
    '"The LORD is my portion," says my soul, "therefore I will hope in him."',
  ],
  'Romans 8': [
    'There is therefore now no condemnation for those who are in Christ Jesus.',
    'For the law of the Spirit of life has set you free in Christ Jesus from the law of sin and death.',
    'And we know that for those who love God all things work together for good, for those who are called according to his purpose.',
  ],
  'Job 1': [
    'There was a man in the land of Uz whose name was Job, and that man was blameless and upright.',
    'Then Job arose and tore his robe and shaved his head and fell on the ground and worshiped.',
  ],
}

/** Returns an array of verse strings, or null when we have no licensed text. */
export function getChapterText(book, chapter) {
  return chapterText[`${book} ${chapter}`] ?? null
}
