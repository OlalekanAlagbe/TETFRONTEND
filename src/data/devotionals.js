/**
 * Daily devotionals, keyed by date.
 *
 * August 2026 is deliberately not complete: 6, 9 and 14 August have no
 * devotional. That's the "month with gaps" state from SCR-PUB-05, and it's in
 * the data rather than faked in the component, so the archive calendar tells
 * the truth about what exists.
 *
 * Today (17 August 2026, per appDate.js) HAS one, so the devotional page opens
 * in its primary state. Visit any gap date to see the "nothing scheduled" state.
 */
export const devotionals = [
  {
    date: '2026-08-17',
    slug: 'steadfast-love-every-morning',
    title: 'Steadfast Love, Every Morning',
    author: 'samuel-okoro',
    readingTime: 3,
    reference: 'Lamentations 3:22–23',
    translation: 'ESV',
    passage:
      'The steadfast love of the LORD never ceases; his mercies never come to an end; they are new every morning; great is your faithfulness.',
    reflection:
      'Jeremiah writes this from inside a city that has just fallen. The mercy he describes is not evidence that things are fine. It is what remains true when they are not.',
    scriptureRefs: [{ book: 'Lamentations', chapter: 3, reference: 'Lamentations 3:22–23', role: 'primary' }],
  },
  {
    date: '2026-08-16',
    slug: 'mercy-that-outruns-morning',
    title: 'Mercy That Outruns Morning',
    author: 'samuel-okoro',
    readingTime: 4,
    reference: 'Psalm 23:1',
    translation: 'ESV',
    passage: 'The LORD is my shepherd; I shall not want.',
    reflection:
      'His mercies are new before you have had the chance to need them again. The shepherd is ahead of the need, not behind it.',
    scriptureRefs: [{ book: 'Psalms', chapter: 23, reference: 'Psalm 23:1', role: 'primary' }],
  },
  {
    date: '2026-08-15',
    slug: 'the-waiting-that-is-not-wasted',
    title: 'The Waiting That Is Not Wasted',
    author: 'ngozi-umeh',
    readingTime: 3,
    reference: 'Psalm 27:14',
    translation: 'ESV',
    passage: 'Wait for the LORD; be strong, and let your heart take courage; wait for the LORD!',
    reflection:
      'The command is repeated at both ends of the verse because the middle of a wait is where the instruction is hardest to keep.',
    scriptureRefs: [{ book: 'Psalms', chapter: 27, reference: 'Psalm 27:14', role: 'primary' }],
  },
  {
    date: '2026-08-13',
    slug: 'a-quiet-obedience',
    title: 'A Quiet Obedience',
    author: 'rebecca-hall',
    readingTime: 3,
    reference: 'Micah 6:8',
    translation: 'ESV',
    passage:
      'He has told you, O man, what is good; and what does the LORD require of you but to do justice, and to love kindness, and to walk humbly with your God?',
    reflection:
      'Three verbs, none of them spectacular. The list is short enough to remember on a hard day, which is when it is for.',
    scriptureRefs: [{ book: 'Micah', chapter: 6, reference: 'Micah 6:8', role: 'primary' }],
  },
  {
    date: '2026-08-12',
    slug: 'strength-made-perfect',
    title: 'Strength Made Perfect',
    author: 'samuel-okoro',
    readingTime: 3,
    reference: '2 Corinthians 12:9',
    translation: 'ESV',
    passage:
      'But he said to me, "My grace is sufficient for you, for my power is made perfect in weakness."',
    reflection:
      'Paul asked three times for the thorn to go. The answer he received was not the removal of the weakness but the sufficiency of grace inside it.',
    scriptureRefs: [
      { book: '2 Corinthians', chapter: 12, reference: '2 Corinthians 12:9', role: 'primary' },
    ],
  },
  {
    date: '2026-08-11',
    slug: 'before-you-ask',
    title: 'Before You Ask',
    author: 'ngozi-umeh',
    readingTime: 2,
    reference: 'Matthew 6:8',
    translation: 'ESV',
    passage: 'Your Father knows what you need before you ask him.',
    reflection:
      'Prayer was never a briefing. It is a relationship conducted in words, with someone already informed.',
    scriptureRefs: [{ book: 'Matthew', chapter: 6, reference: 'Matthew 6:8', role: 'primary' }],
  },
  {
    date: '2026-08-10',
    slug: 'the-lord-is-near',
    title: 'The LORD Is Near',
    author: 'rebecca-hall',
    readingTime: 3,
    reference: 'Psalm 34:18',
    translation: 'ESV',
    passage: 'The LORD is near to the brokenhearted and saves the crushed in spirit.',
    reflection:
      'Nearness is the promise, not repair. The verse does not say the heart is mended first and the nearness follows.',
    scriptureRefs: [{ book: 'Psalms', chapter: 34, reference: 'Psalm 34:18', role: 'primary' }],
  },
]

export function getDevotionalByDate(dateKey) {
  return devotionals.find((devotional) => devotional.date === dateKey)
}

export function getDevotionalBySlug(slug) {
  return devotionals.find((devotional) => devotional.slug === slug)
}

/** Newest first. */
export function devotionalsByDate() {
  return [...devotionals].sort((a, b) => b.date.localeCompare(a.date))
}
