/**
 * One list of everything publishable, in one shape.
 *
 * Articles, devotionals, sermons and podcast episodes each have their own
 * fields, but search, the Scripture index, author pages and "related content"
 * all want the same five things: what is it, what's it called, who wrote it,
 * when, and where does it link to. Normalising once here means those four
 * features share one implementation instead of four nearly-identical ones.
 *
 *   { type, slug, title, author, date, kindLabel, meta, path, topic, scriptureRefs, searchText }
 *
 * This is a derived view, not a fifth fixture file — change an article in
 * articles.js and it changes here.
 */
import { articles } from './articles'
import { devotionals } from './devotionals'
import { sermons } from './sermons'
import { episodes, formatDuration } from './podcasts'
import { authorName } from './authors'

export function allContent() {
  return [
    ...articles.map((article) => ({
      type: 'article',
      slug: article.slug,
      title: article.title,
      author: article.author,
      date: article.publishedAt,
      kindLabel: article.topic,
      meta: `${article.readingTime} min read`,
      path: `/articles/${article.slug}`,
      topic: article.topic,
      scriptureRefs: article.scriptureRefs,
      searchText: [article.title, article.lede, authorName(article.author), article.topic]
        .join(' ')
        .toLowerCase(),
    })),

    ...devotionals.map((devotional) => ({
      type: 'devotional',
      slug: devotional.slug,
      title: devotional.title,
      author: devotional.author,
      date: devotional.date,
      kindLabel: 'Devotional',
      meta: `${devotional.readingTime} min read`,
      path: `/devotionals/${devotional.date}`,
      topic: 'Devotional',
      scriptureRefs: devotional.scriptureRefs,
      searchText: [
        devotional.title,
        devotional.reflection,
        devotional.passage,
        authorName(devotional.author),
      ]
        .join(' ')
        .toLowerCase(),
    })),

    ...sermons.map((sermon) => ({
      type: 'sermon',
      slug: sermon.slug,
      title: sermon.title,
      author: sermon.author,
      date: sermon.date,
      kindLabel: 'Sermon',
      meta: `${sermon.series} · ${sermon.durationLabel}`,
      path: `/sermons/${sermon.slug}`,
      topic: 'Sermon',
      scriptureRefs: sermon.scriptureRefs,
      searchText: [sermon.title, sermon.summary, sermon.series, authorName(sermon.author)]
        .join(' ')
        .toLowerCase(),
    })),

    ...episodes.map((episode) => ({
      type: 'podcast',
      slug: episode.slug,
      title: episode.title,
      author: 'rebecca-hall',
      date: episode.date,
      kindLabel: 'Podcast',
      meta: formatDuration(episode.durationSeconds),
      path: `/podcasts/${episode.series}/${episode.slug}`,
      topic: 'Podcast',
      scriptureRefs: episode.scriptureRefs,
      searchText: [episode.title, episode.summary, episode.guests].join(' ').toLowerCase(),
    })),
  ]
}

/** Newest first. */
export function contentByDate() {
  return allContent().sort((a, b) => b.date.localeCompare(a.date))
}

export function contentByAuthor(authorSlug) {
  return contentByDate().filter((item) => item.author === authorSlug)
}

/**
 * Everything that references a chapter, split into the two groups
 * SCR-PUB-15 distinguishes: content the chapter is ABOUT, and content that
 * merely cites it.
 */
export function contentForChapter(book, chapter) {
  const matches = contentByDate().filter((item) =>
    item.scriptureRefs?.some((ref) => ref.book === book && ref.chapter === Number(chapter))
  )

  const roleOf = (item) =>
    item.scriptureRefs.find((ref) => ref.book === book && ref.chapter === Number(chapter)).role

  return {
    primary: matches.filter((item) => roleOf(item) === 'primary'),
    citing: matches.filter((item) => roleOf(item) !== 'primary'),
  }
}

/** Every book/chapter pair that any content references, for the index. */
export function referencedChapters(book) {
  const chapters = new Set()
  allContent().forEach((item) => {
    item.scriptureRefs?.forEach((ref) => {
      if (ref.book === book) chapters.add(ref.chapter)
    })
  })
  return [...chapters].sort((a, b) => a - b)
}

/** Books that have at least one reference, so the index can mark them. */
export function booksWithContent() {
  const books = new Set()
  allContent().forEach((item) => {
    item.scriptureRefs?.forEach((ref) => books.add(ref.book))
  })
  return books
}

/**
 * Related content (SCR-PUB-30): same topic first, then anything sharing a
 * Scripture book, never the item you're already reading.
 *
 * mock: a real recommender would use reading history and engagement. This is a
 * deliberately dumb heuristic — it just has to be plausible and never empty.
 */
export function relatedTo(item, limit = 3) {
  const pool = contentByDate().filter((candidate) => candidate.path !== item.path)
  const books = new Set(item.scriptureRefs?.map((ref) => ref.book) ?? [])

  const scored = pool.map((candidate) => {
    let score = 0
    if (candidate.topic === item.topic) score += 2
    if (candidate.scriptureRefs?.some((ref) => books.has(ref.book))) score += 1
    return { candidate, score }
  })

  return scored
    .sort((a, b) => b.score - a.score || b.candidate.date.localeCompare(a.candidate.date))
    .slice(0, limit)
    .map((entry) => entry.candidate)
}
