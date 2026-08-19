import { useState } from 'react'
import { useParams } from 'react-router-dom'
import PageShell from '../../components/layout/PageShell'
import ErrorState from '../../components/layout/ErrorState'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Notice from '../../components/ui/Notice'
import ScriptureRef from '../../components/ui/ScriptureRef'
import { ArticleSkeleton } from './components/Skeletons'
import { useMockFetch } from '../../hooks/useMockFetch'
import { getEpisode, getSeries, formatDuration } from '../../data/podcasts'
import { authorName } from '../../data/authors'
import { usePlayer } from '../../context/PlayerContext'
import { formatDate } from '../../data/appDate'

/**
 * Podcast episode page (SCR-PUB-18).
 *
 * States: idle, playing/paused (read from the global player, so the button
 * agrees with the bar at the bottom of the screen), transcript expanded, and
 * transcript unavailable.
 */
export default function PodcastEpisodePage() {
  const { seriesSlug, episodeSlug } = useParams()
  const { track, status, position, load, toggle } = usePlayer()
  const [transcriptOpen, setTranscriptOpen] = useState(false)

  const { data, loading } = useMockFetch(
    () => {
      const episode = getEpisode(episodeSlug)
      return episode ? { episode, series: getSeries(seriesSlug) } : undefined
    },
    [episodeSlug, seriesSlug]
  )

  if (loading) {
    return (
      <PageShell width="reading">
        <ArticleSkeleton />
      </PageShell>
    )
  }

  if (!data) return <ErrorState code={404} />

  const { episode, series } = data
  const isCurrent = track?.path === `/podcasts/${series.slug}/${episode.slug}`

  return (
    <PageShell
      width="reading"
      breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Podcasts', to: '/podcasts' },
        { label: series.title, to: `/podcasts/${series.slug}` },
        { label: `Episode ${episode.number}` },
      ]}
    >
      <h1 className="font-serif text-h1 text-ink lg:text-h1-lg">{episode.title}</h1>
      <p className="mt-2 font-serif text-caption italic text-ink-secondary">
        {formatDate(episode.date)} · {formatDuration(episode.durationSeconds)} · {episode.guests}
      </p>

      <p className="mt-5 font-serif text-lede text-ink-secondary lg:text-lede-lg">
        {episode.summary}
      </p>

      {episode.scriptureRefs.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-4">
          {episode.scriptureRefs.map((ref) => (
            <ScriptureRef
              key={ref.reference}
              reference={ref.reference}
              to={`/scripture/${encodeURIComponent(ref.book)}/${ref.chapter}`}
            />
          ))}
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        {isCurrent ? (
          <Button onClick={toggle}>
            {status === 'playing' ? '❚❚ Pause' : '▶ Resume'}
            {position > 0 && ` · ${formatDuration(position)}`}
          </Button>
        ) : (
          <Button
            onClick={() =>
              load({
                title: episode.title,
                subtitle: `${series.title} · ${authorName(series.host)}`,
                durationSeconds: episode.durationSeconds,
                path: `/podcasts/${series.slug}/${episode.slug}`,
              })
            }
          >
            ▶ Play episode
          </Button>
        )}
        {/* mock: no audio file exists, so there's nothing to download. */}
        <Button variant="secondary">Download</Button>
      </div>

      <section className="mt-8 border-t border-border pt-5">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="font-sans text-ui-md text-ink">Transcript</h2>
          {episode.transcript.length > 0 && (
            <Button
              variant="tertiary"
              size="sm"
              onClick={() => setTranscriptOpen((open) => !open)}
            >
              {transcriptOpen ? 'Collapse' : 'Expand'}
            </Button>
          )}
        </div>

        {episode.transcript.length === 0 ? (
          <Notice tone="info" title="No transcript for this episode yet">
            Transcripts are produced a few days after publication. Every episode gets one.
          </Notice>
        ) : transcriptOpen ? (
          <ul className="flex flex-col gap-4">
            {episode.transcript.map((line) => (
              <li key={line.time} className="flex gap-4">
                <Badge>{line.time}</Badge>
                <p className="flex-1 font-serif text-body text-ink lg:text-body-lg">{line.text}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="font-serif text-caption italic text-ink-secondary">
            {episode.transcript.length} sections available.
          </p>
        )}
      </section>
    </PageShell>
  )
}
