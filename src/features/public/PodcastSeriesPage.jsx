import { Link, useParams } from 'react-router-dom'
import PageShell from '../../components/layout/PageShell'
import ErrorState from '../../components/layout/ErrorState'
import EmptyState from '../../components/layout/EmptyState'
import Button from '../../components/ui/Button'
import { ListSkeleton } from './components/Skeletons'
import { useMockFetch } from '../../hooks/useMockFetch'
import { getSeries, episodesForSeries, formatDuration } from '../../data/podcasts'
import { authorName } from '../../data/authors'
import { usePlayer } from '../../context/PlayerContext'

/**
 * Podcast series page (SCR-PUB-17) — idle, no episodes yet, subscribe links.
 *
 * The play button on a row starts the episode in the persistent player rather
 * than navigating, because that's the behaviour the design's global player
 * implies: you start listening and keep browsing.
 */
export default function PodcastSeriesPage() {
  const { seriesSlug } = useParams()
  const { load } = usePlayer()

  const { data, loading } = useMockFetch(
    () => {
      const series = getSeries(seriesSlug)
      return series ? { series, episodes: episodesForSeries(seriesSlug) } : undefined
    },
    [seriesSlug]
  )

  if (loading) {
    return (
      <PageShell width="page">
        <ListSkeleton rows={3} />
      </PageShell>
    )
  }

  if (!data) return <ErrorState code={404} />

  const { series, episodes: seriesEpisodes } = data

  return (
    <PageShell
      width="page"
      breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Podcasts', to: '/podcasts' },
        { label: series.title },
      ]}
      title={series.title}
      lede={series.description}
    >
      {series.subscribeLinks.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-3">
          {series.subscribeLinks.map((link) => (
            // mock: these go nowhere. A real series has real feed URLs.
            <Button key={link.label} variant="secondary" size="sm">
              {link.label}
            </Button>
          ))}
        </div>
      )}

      {seriesEpisodes.length === 0 ? (
        <EmptyState
          title="First episode coming soon"
          action={<Button to="/podcasts">Browse other series</Button>}
        >
          This series has been announced but no episodes have been published yet.
        </EmptyState>
      ) : (
        <ul className="border-t border-border">
          {seriesEpisodes.map((episode) => (
            <li key={episode.slug} className="flex items-center gap-4 border-b border-border py-4">
              <button
                type="button"
                aria-label={`Play ${episode.title}`}
                onClick={() =>
                  load({
                    title: episode.title,
                    subtitle: `${series.title} · ${authorName(series.host)}`,
                    durationSeconds: episode.durationSeconds,
                    path: `/podcasts/${series.slug}/${episode.slug}`,
                  })
                }
                className="inline-flex h-7 w-7 flex-none items-center justify-center rounded-full bg-accent text-accent-fill-text"
              >
                <span aria-hidden="true">▶</span>
              </button>
              <div className="min-w-0 flex-1">
                <Link
                  to={`/podcasts/${series.slug}/${episode.slug}`}
                  className="block font-serif text-h4 text-ink no-underline hover:underline"
                >
                  {episode.title}
                </Link>
                <p className="font-serif text-caption italic text-ink-secondary">
                  {formatDuration(episode.durationSeconds)} · {episode.guests}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  )
}
