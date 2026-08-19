import PageShell from '../../components/layout/PageShell'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { podcastSeries, episodesForSeries } from '../../data/podcasts'
import { authorName } from '../../data/authors'

/** Podcast series list — the entry point to SCR-PUB-17. */
export default function PodcastListPage() {
  return (
    <PageShell title="Podcasts" width="page">
      <div className="grid gap-4 sm:grid-cols-2">
        {podcastSeries.map((series) => {
          const count = episodesForSeries(series.slug).length
          return (
            <Card key={series.slug} to={`/podcasts/${series.slug}`}>
              <Badge tone={count > 0 ? 'accent' : 'neutral'}>
                {count > 0 ? `${count} episodes` : 'Coming soon'}
              </Badge>
              <h2 className="mb-2 mt-3 font-serif text-h4 text-ink">{series.title}</h2>
              <p className="font-serif text-caption italic text-ink-secondary">
                Hosted by {authorName(series.host)}
              </p>
            </Card>
          )
        })}
      </div>
    </PageShell>
  )
}
