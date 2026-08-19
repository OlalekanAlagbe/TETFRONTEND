import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageShell from '../../components/layout/PageShell'
import ErrorState from '../../components/layout/ErrorState'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import ScriptureRef from '../../components/ui/ScriptureRef'
import BookmarkButton from './components/BookmarkButton'
import { ArticleSkeleton } from './components/Skeletons'
import { useMockFetch } from '../../hooks/useMockFetch'
import { useRecordRead } from '../../hooks/useRecordRead'
import { getSermon } from '../../data/sermons'
import { allContent } from '../../data/library'
import { getAuthor } from '../../data/authors'
import { usePlayer } from '../../context/PlayerContext'
import { formatDate } from '../../data/appDate'

/**
 * Sermon page (SCR-PUB-20).
 *
 * The design has audio-only, video-only, and audio+video+transcript variants.
 * Rather than three components, the page renders whatever `media` says exists —
 * so a sermon with no transcript simply has no transcript section, instead of a
 * disabled tab that goes nowhere.
 */
export default function SermonPage() {
  const { slug } = useParams()
  const { data: sermon, loading } = useMockFetch(() => getSermon(slug), [slug])
  const { load } = usePlayer()
  const [transcriptOpen, setTranscriptOpen] = useState(false)

  const libraryItem = sermon
    ? allContent().find((item) => item.path === `/sermons/${sermon.slug}`)
    : null

  useRecordRead(libraryItem)

  if (loading) {
    return (
      <PageShell width="reading">
        <ArticleSkeleton />
      </PageShell>
    )
  }

  if (!sermon) return <ErrorState code={404} />

  const author = getAuthor(sermon.author)

  return (
    <PageShell
      width="reading"
      breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Sermons', to: '/sermons' },
        { label: sermon.title },
      ]}
    >
      <p className="font-sans text-ui-sm text-ink-secondary">
        {sermon.series} · Part {sermon.part} of {sermon.partCount}
      </p>
      <h1 className="mt-2 font-serif text-h1 text-ink lg:text-h1-lg">{sermon.title}</h1>

      <div className="mt-5 flex items-center gap-3">
        <Avatar name={author.name} size="md" />
        <div>
          <Link
            to={`/authors/${author.slug}`}
            className="block font-sans text-ui-base font-semibold text-ink no-underline hover:underline"
          >
            {author.name}
          </Link>
          <p className="font-serif text-caption italic text-ink-secondary">
            {formatDate(sermon.date)} · {sermon.durationLabel}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <ScriptureRef
          reference={sermon.reference}
          to={`/scripture/${encodeURIComponent(sermon.scriptureRefs[0].book)}/${sermon.scriptureRefs[0].chapter}`}
        />
      </div>

      <p className="mt-5 font-serif text-lede text-ink-secondary lg:text-lede-lg">
        {sermon.summary}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {sermon.media.audio && (
          <Button
            onClick={() =>
              load({
                title: sermon.title,
                subtitle: `${sermon.series} · ${author.name}`,
                durationSeconds: 38 * 60,
                path: `/sermons/${sermon.slug}`,
              })
            }
          >
            ▶ Play audio
          </Button>
        )}
        {sermon.media.transcript && (
          <Button variant="secondary" onClick={() => setTranscriptOpen((open) => !open)}>
            {transcriptOpen ? 'Hide transcript' : 'Read transcript'}
          </Button>
        )}
        {sermon.media.manuscript && (
          // mock: no file exists. A real app would link to the stored PDF.
          <Button variant="tertiary">Download manuscript</Button>
        )}
        {libraryItem && <BookmarkButton item={libraryItem} size="md" />}
      </div>

      {sermon.media.video && (
        <div className="mt-6 flex aspect-video items-center justify-center rounded-md border border-border-strong bg-ink-tint">
          {/* mock: the design's click-to-load video placeholder. Nothing is
              embedded — a real app loads the provider's iframe on click so the
              third-party script never costs a reader who doesn't watch. */}
          <p className="font-sans text-ui-sm text-ink-secondary">
            ▶ Video · {sermon.durationLabel} · tap to load
          </p>
        </div>
      )}

      {transcriptOpen && sermon.transcript.length > 0 && (
        <section className="mt-6 border-t border-border pt-5">
          <h2 className="mb-4 font-sans text-ui-md text-ink">Transcript</h2>
          <ul className="flex flex-col gap-4">
            {sermon.transcript.map((line) => (
              <li key={line.time} className="flex gap-4">
                <Badge>{line.time}</Badge>
                <p className="flex-1 font-serif text-body text-ink lg:text-body-lg">{line.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </PageShell>
  )
}
