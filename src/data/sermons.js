/**
 * Sermons, all from the "Mark: Servant King" series preached by Samuel Okoro.
 *
 * `media` drives the SCR-PUB-20 variants — a sermon can have audio only, video
 * only, or both plus a transcript, and the page renders what exists rather than
 * showing a disabled player for what doesn't.
 */
export const sermons = [
  {
    slug: 'the-servant-who-serves-first',
    type: 'sermon',
    title: 'The Servant Who Serves First',
    author: 'samuel-okoro',
    series: 'Mark: Servant King',
    part: 6,
    partCount: 8,
    date: '2026-08-09',
    reference: 'Mark 10:45',
    durationLabel: '38 min',
    media: { audio: true, video: true, transcript: true, manuscript: true },
    scriptureRefs: [{ book: 'Mark', chapter: 10, reference: 'Mark 10:45', role: 'primary' }],
    summary:
      'The disciples ask for thrones on either side. Jesus answers with a basin and a towel, and the request never recovers.',
    transcript: [
      { time: '00:00', text: 'Turn with me to Mark chapter ten, and we will begin at verse thirty-five.' },
      {
        time: '04:12',
        text: 'Notice that James and John do not ask badly. They ask clearly. That is what makes the answer so uncomfortable.',
      },
      {
        time: '19:40',
        text: 'The Son of Man came not to be served but to serve, and to give his life as a ransom for many. Every word of that sentence is a correction of something we wanted.',
      },
    ],
  },
  {
    slug: 'when-the-storm-obeys-a-voice',
    type: 'sermon',
    title: 'When the Storm Obeys a Voice',
    author: 'samuel-okoro',
    series: 'Mark: Servant King',
    part: 5,
    partCount: 8,
    date: '2026-08-02',
    reference: 'Mark 4:39',
    durationLabel: '34 min',
    media: { audio: true, video: false, transcript: true, manuscript: false },
    scriptureRefs: [{ book: 'Mark', chapter: 4, reference: 'Mark 4:39', role: 'primary' }],
    summary:
      'The disciples are more frightened after the storm stops than they were during it, and Mark wants you to ask why.',
    transcript: [
      { time: '00:00', text: 'Mark four, verse thirty-five. On that day, when evening had come.' },
      {
        time: '22:05',
        text: 'They feared a great fear — that is the literal phrase. The calm is more terrifying than the wind, because the calm has a cause standing in the boat with them.',
      },
    ],
  },
  {
    slug: 'bread-for-five-thousand',
    type: 'sermon',
    title: 'Bread for Five Thousand',
    author: 'samuel-okoro',
    series: 'Mark: Servant King',
    part: 4,
    partCount: 8,
    date: '2026-07-26',
    reference: 'Mark 6:30–44',
    durationLabel: '31 min',
    media: { audio: true, video: false, transcript: false, manuscript: false },
    scriptureRefs: [{ book: 'Mark', chapter: 6, reference: 'Mark 6:30–44', role: 'primary' }],
    summary:
      'The disciples count the loaves before they count the crowd. Mark wants you to notice which number they reach for first.',
    transcript: [],
  },
]

export function getSermon(slug) {
  return sermons.find((sermon) => sermon.slug === slug)
}

export function sermonsByDate() {
  return [...sermons].sort((a, b) => b.date.localeCompare(a.date))
}
