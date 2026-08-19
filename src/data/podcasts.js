/**
 * Podcast series and their episodes.
 *
 * "A Table for Two" exists with no episodes on purpose — it's the announced-but-
 * unpublished series from SCR-PUB-17, and it's what the empty state on a series
 * page is for.
 *
 * `durationSeconds` is what the persistent player counts against; the canvases
 * show the same figures as mm:ss (34:20, 41:02, 29:47).
 */
export const podcastSeries = [
  {
    slug: 'suffering-well',
    title: 'Suffering Well',
    host: 'rebecca-hall',
    description:
      'A weekly conversation on lament, endurance, and the theology of hard providence, hosted by Rebecca Hall.',
    subscribeLinks: [
      { label: 'Apple Podcasts', url: '#' },
      { label: 'Spotify', url: '#' },
      { label: 'RSS', url: '#' },
    ],
  },
  {
    slug: 'a-table-for-two',
    title: 'A Table for Two: Marriage Conversations',
    host: 'samuel-okoro',
    description:
      'Announced for later this year: a short series on the ordinary work of staying married well.',
    subscribeLinks: [],
  },
]

export const episodes = [
  {
    slug: 'the-waiting-room',
    type: 'podcast',
    series: 'suffering-well',
    number: 14,
    title: 'Suffering Well — Episode 14: The Waiting Room',
    date: '2026-08-14',
    durationSeconds: 2060, // 34:20
    guests: 'with Rebecca Hall & Samuel Okoro',
    summary:
      'What to do with the months between the diagnosis and the answer, when nothing is happening and everything is.',
    scriptureRefs: [{ book: 'Psalms', chapter: 27, reference: 'Psalm 27:14', role: 'cites' }],
    transcript: [
      { time: '00:00', text: 'Welcome back to Suffering Well. I am Rebecca Hall.' },
      {
        time: '08:30',
        text: 'The waiting room is not a pause in the story. For most people it turns out to have been the story.',
      },
    ],
  },
  {
    slug: 'what-jobs-friends-got-wrong',
    type: 'podcast',
    series: 'suffering-well',
    number: 13,
    title: "Suffering Well — Episode 13: What Job's Friends Got Wrong",
    date: '2026-08-07',
    durationSeconds: 2462, // 41:02
    guests: 'with Rebecca Hall & David Chen',
    summary:
      'Thirty-four chapters of confident counsel, and God\'s verdict on all of it in a single sentence.',
    scriptureRefs: [{ book: 'Job', chapter: 1, reference: 'Job 1:20', role: 'cites' }],
    transcript: [],
  },
  {
    slug: 'lament-as-liturgy',
    type: 'podcast',
    series: 'suffering-well',
    number: 12,
    title: 'Suffering Well — Episode 12: Lament as Liturgy',
    date: '2026-07-31',
    durationSeconds: 1787, // 29:47
    guests: 'with Rebecca Hall',
    summary:
      'The complaint psalms were given to a congregation to sing together. What happens to a church that stops singing them.',
    scriptureRefs: [{ book: 'Psalms', chapter: 13, reference: 'Psalm 13:1', role: 'cites' }],
    transcript: [],
  },
]

export function getSeries(slug) {
  return podcastSeries.find((series) => series.slug === slug)
}

export function getEpisode(slug) {
  return episodes.find((episode) => episode.slug === slug)
}

export function episodesForSeries(seriesSlug) {
  return episodes
    .filter((episode) => episode.series === seriesSlug)
    .sort((a, b) => b.number - a.number)
}

/** 2060 -> '34:20' */
export function formatDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = Math.floor(totalSeconds % 60)
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}
