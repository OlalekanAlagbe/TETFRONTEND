/**
 * Articles.
 *
 * Titles, authors, topics and reading times are taken from the design canvases
 * rather than invented, so the app reads as the same publication.
 *
 * `body` is an array of blocks instead of an HTML string. Two reasons: a
 * Scripture quote has structure a <p> can't carry (reference + translation, and
 * it must render through ScriptureBlock to get the rubric treatment), and
 * storing HTML would mean dangerouslySetInnerHTML on content that a real app
 * would receive from an API.
 *
 *   { type: 'p',         text }
 *   { type: 'h2',        text }
 *   { type: 'scripture', text, reference, translation }
 *
 * `scriptureRefs` lists the passages an article touches. The Scripture index
 * (SCR-PUB-15) is built by reading this field across all content, and `role`
 * distinguishes "this chapter is the subject" from "this chapter is cited".
 */
export const articles = [
  {
    slug: 'reading-job-without-rushing-to-answers',
    type: 'article',
    title: 'Reading Job Without Rushing to Answers',
    author: 'david-chen',
    topic: 'Suffering',
    readingTime: 11,
    publishedAt: '2026-08-03',
    updatedAt: '2026-08-10',
    lede: 'The book never tells Job why. It tells him Who — a harder mercy than an explanation would have been.',
    scriptureRefs: [
      { book: 'Job', chapter: 1, reference: 'Job 1:20', role: 'primary' },
      { book: 'Romans', chapter: 8, reference: 'Romans 8:28', role: 'cites' },
    ],
    commentsEnabled: true,
    body: [
      {
        type: 'p',
        text: "Job's friends spend thirty-four chapters trying to close a case that God Himself declines to close. That should unsettle anyone who reaches for a tidy answer before the grieving person has finished speaking.",
      },
      {
        type: 'p',
        text: 'The book never tells Job why. It tells him Who. That is a harder mercy than an explanation would have been, and a truer one.',
      },
      {
        type: 'scripture',
        text: 'Then Job arose and tore his robe and shaved his head and fell on the ground and worshiped.',
        reference: 'Job 1:20',
        translation: 'ESV',
      },
      {
        type: 'p',
        text: 'Worship, here, precedes understanding. That order is the whole argument of the book, and it is the order this article wants to defend.',
      },
      { type: 'h2', text: 'The comfort that arrives too early' },
      {
        type: 'p',
        text: 'Eliphaz is not wrong about everything. He is wrong about timing, and about audience, and about his own standing to speak. A true sentence delivered to a person who is not ready to hear it does not function as truth. It functions as pressure.',
      },
      {
        type: 'p',
        text: 'This is why the pastoral instinct to explain suffering so often wounds the sufferer. The explanation may even be correct. It is still an attempt to end a conversation that God has left open.',
      },
    ],
  },
  {
    slug: 'why-the-resurrection-changes-how-we-grieve',
    type: 'article',
    title: 'Why the Resurrection Changes How We Grieve',
    author: 'rebecca-hall',
    topic: 'Grief',
    readingTime: 7,
    publishedAt: '2026-08-11',
    updatedAt: null,
    lede: 'Grief without hope and grief with hope are not different in degree. They are different in kind.',
    scriptureRefs: [
      { book: '1 Thessalonians', chapter: 4, reference: '1 Thessalonians 4:13', role: 'primary' },
    ],
    commentsEnabled: true,
    body: [
      {
        type: 'p',
        text: 'Paul does not tell the Thessalonians not to grieve. He tells them not to grieve as others do who have no hope — a distinction that changes everything about the shape of Christian mourning.',
      },
      {
        type: 'scripture',
        text: 'For we do not want you to be uninformed, brothers, about those who are asleep, that you may not grieve as others do who have no hope.',
        reference: '1 Thessalonians 4:13',
        translation: 'ESV',
      },
      {
        type: 'p',
        text: 'Hope does not shorten grief. It gives grief a direction. The difference is not that the Christian cries less; it is that the crying is aimed at something.',
      },
    ],
  },
  {
    slug: 'the-doctrine-that-holds-up-a-hospital-room',
    type: 'article',
    title: 'The Doctrine That Holds Up a Hospital Room',
    author: 'blessing-eze',
    topic: 'Suffering',
    readingTime: 10,
    publishedAt: '2026-08-07',
    updatedAt: null,
    lede: 'What a chaplain actually reaches for at two in the morning, and why it is almost never the newest thing she read.',
    scriptureRefs: [{ book: 'Romans', chapter: 8, reference: 'Romans 8:28', role: 'primary' }],
    commentsEnabled: true,
    body: [
      {
        type: 'p',
        text: 'Doctrine is not what you believe when you have time to think. It is what holds when you do not.',
      },
      {
        type: 'scripture',
        text: 'And we know that for those who love God all things work together for good, for those who are called according to his purpose.',
        reference: 'Romans 8:28',
        translation: 'ESV',
      },
      {
        type: 'p',
        text: 'The verse is quoted badly more often than any other in the hospital. Said too early it is a door closing. Said at the right moment, by someone who has stayed, it is the only thing large enough to be worth saying.',
      },
    ],
  },
  {
    slug: 'lament-is-not-the-opposite-of-faith',
    type: 'article',
    title: 'Lament Is Not the Opposite of Faith',
    author: 'rebecca-hall',
    topic: 'Suffering',
    readingTime: 6,
    publishedAt: '2026-07-29',
    updatedAt: null,
    lede: 'A third of the Psalter complains. That is not a defect in the collection.',
    scriptureRefs: [
      { book: 'Psalms', chapter: 13, reference: 'Psalm 13:1', role: 'primary' },
      { book: 'Lamentations', chapter: 3, reference: 'Lamentations 3:22–23', role: 'cites' },
    ],
    commentsEnabled: true,
    body: [
      {
        type: 'p',
        text: 'The complaint psalms were not slipped past an editor. They were given to the congregation to sing, on purpose, which means the community was expected to have something to do with them.',
      },
      {
        type: 'scripture',
        text: 'How long, O LORD? Will you forget me forever? How long will you hide your face from me?',
        reference: 'Psalm 13:1',
        translation: 'ESV',
      },
      {
        type: 'p',
        text: 'Faith that cannot ask that question is not stronger than faith that can. It is only quieter, and usually for worse reasons.',
      },
    ],
  },
  {
    slug: 'what-the-empty-tomb-costs-us',
    type: 'article',
    title: 'What the Empty Tomb Costs Us',
    author: 'rebecca-hall',
    topic: 'Doctrine',
    readingTime: 9,
    publishedAt: '2026-08-14',
    updatedAt: null,
    lede: 'A risen Christ is not only a comfort. He is a claim, and claims have consequences.',
    scriptureRefs: [{ book: 'Mark', chapter: 16, reference: 'Mark 16:6', role: 'primary' }],
    commentsEnabled: false, // SCR-PUB-29 / comments disabled
    body: [
      {
        type: 'p',
        text: "Mark's ending is famously abrupt. Fear and silence, and then — nothing. The reader is left holding a claim that will not let them stay where they were.",
      },
      {
        type: 'scripture',
        text: 'And he said to them, "Do not be alarmed. You seek Jesus of Nazareth, who was crucified. He has risen; he is not here."',
        reference: 'Mark 16:6',
        translation: 'ESV',
      },
      {
        type: 'p',
        text: 'Comfort is the second thing the resurrection is. The first thing is a demand on the life of anyone who believes it happened.',
      },
    ],
  },
  {
    slug: 'prayer-when-you-do-not-feel-like-praying',
    type: 'article',
    title: 'Prayer When You Do Not Feel Like Praying',
    author: 'ngozi-umeh',
    topic: 'Prayer',
    readingTime: 6,
    publishedAt: '2026-08-05',
    updatedAt: null,
    lede: 'The feeling is not the prerequisite. It never was.',
    scriptureRefs: [
      { book: '2 Corinthians', chapter: 12, reference: '2 Corinthians 12:9', role: 'primary' },
    ],
    commentsEnabled: true,
    body: [
      {
        type: 'p',
        text: 'Waiting for the desire to pray before praying is like waiting to feel rested before sleeping. The order is backwards, and the waiting is the thing that makes it worse.',
      },
      {
        type: 'scripture',
        text: 'But he said to me, "My grace is sufficient for you, for my power is made perfect in weakness."',
        reference: '2 Corinthians 12:9',
        translation: 'ESV',
      },
      {
        type: 'p',
        text: 'Weakness is not the obstacle to the practice. In the only sentence Paul got back on the subject, it is the site of it.',
      },
    ],
  },
  {
    slug: 'the-slow-work-of-sanctification',
    type: 'article',
    title: 'The Slow Work of Sanctification',
    author: 'samuel-okoro',
    topic: 'Doctrine',
    readingTime: 5,
    publishedAt: '2026-07-22',
    updatedAt: null,
    lede: 'Nobody is sanctified in a weekend, and the people who promise otherwise are selling something.',
    scriptureRefs: [
      { book: 'Philippians', chapter: 1, reference: 'Philippians 1:6', role: 'primary' },
    ],
    commentsEnabled: true,
    body: [
      {
        type: 'p',
        text: 'Growth that can be measured weekly is usually enthusiasm. Growth that can be measured across a decade is usually grace.',
      },
      {
        type: 'scripture',
        text: 'And I am sure of this, that he who began a good work in you will bring it to completion at the day of Jesus Christ.',
        reference: 'Philippians 1:6',
        translation: 'ESV',
      },
    ],
  },
  {
    slug: 'what-nicodemus-did-not-understand-yet',
    type: 'article',
    title: 'What Nicodemus Did Not Understand Yet',
    author: 'tunde-bakare',
    topic: 'Doctrine',
    readingTime: 8,
    publishedAt: '2026-05-18',
    updatedAt: null,
    lede: 'He came at night, asked the wrong question, and was answered anyway.',
    scriptureRefs: [{ book: 'John', chapter: 3, reference: 'John 3:3', role: 'primary' }],
    commentsEnabled: true,
    body: [
      {
        type: 'p',
        text: 'Nicodemus arrives with a compliment and leaves with a category error corrected. It is one of the few conversations in John where the questioner does not get the last word.',
      },
      {
        type: 'scripture',
        text: 'Jesus answered him, "Truly, truly, I say to you, unless one is born again he cannot see the kingdom of God."',
        reference: 'John 3:3',
        translation: 'ESV',
      },
    ],
  },
  {
    slug: 'the-ordinary-means-of-grace',
    type: 'article',
    title: 'The Ordinary Means of Grace',
    author: 'samuel-okoro',
    topic: 'Doctrine',
    readingTime: 5,
    publishedAt: '2026-08-01',
    updatedAt: null,
    lede: 'Word, sacrament, prayer. Unremarkable, repeatable, and the whole of what the church was told to do.',
    scriptureRefs: [{ book: 'Acts', chapter: 2, reference: 'Acts 2:42', role: 'primary' }],
    commentsEnabled: true,
    body: [
      {
        type: 'p',
        text: 'The means are ordinary by design. A church that needs a remarkable Sunday to sustain it has been formed by something other than these.',
      },
      {
        type: 'scripture',
        text: "And they devoted themselves to the apostles' teaching and the fellowship, to the breaking of bread and the prayers.",
        reference: 'Acts 2:42',
        translation: 'ESV',
      },
    ],
  },
  {
    slug: 'publishing-on-a-3g-budget',
    type: 'article',
    title: 'Publishing on a 3G Budget',
    author: 'ruth-okafor',
    topic: 'Craft',
    readingTime: 8,
    publishedAt: '2026-08-16',
    updatedAt: null,
    lede: 'Most readers are on a mid-range Android phone on a slow connection. Design for them and everyone else is fine.',
    scriptureRefs: [],
    commentsEnabled: true,
    body: [
      {
        type: 'p',
        text: 'A page weight budget is a pastoral document. Every hundred kilobytes is a reader in Lagos deciding whether the article is worth the data.',
      },
    ],
  },
]

export function getArticle(slug) {
  return articles.find((article) => article.slug === slug)
}

/** Newest first — the order every listing uses unless it says otherwise. */
export function articlesByDate() {
  return [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

/** The distinct topics, for the topic filter chips. */
export function allTopics() {
  return [...new Set(articles.map((article) => article.topic))].sort()
}
