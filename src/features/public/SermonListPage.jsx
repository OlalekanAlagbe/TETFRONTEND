import { useState } from 'react'
import PageShell from '../../components/layout/PageShell'
import EmptyState from '../../components/layout/EmptyState'
import Button from '../../components/ui/Button'
import Select from '../../components/ui/Select'
import ContentRow from './components/ContentRow'
import { ListSkeleton } from './components/Skeletons'
import { useMockFetch } from '../../hooks/useMockFetch'
import { sermonsByDate } from '../../data/sermons'
import { allContent } from '../../data/library'

/**
 * Sermon archive (SCR-PUB-21) — idle, filtered, zero results.
 *
 * The series filter is a plain <select> rather than chips because the real
 * archive has dozens of series; chips stop working somewhere around eight.
 */
export default function SermonListPage() {
  const [series, setSeries] = useState('All series')
  const { data: items, loading } = useMockFetch(() => {
    const sermonSlugs = new Set(
      sermonsByDate()
        .filter((sermon) => series === 'All series' || sermon.series === series)
        .map((sermon) => sermon.slug)
    )
    return allContent().filter((item) => item.type === 'sermon' && sermonSlugs.has(item.slug))
  }, [series])

  const seriesOptions = ['All series', ...new Set(sermonsByDate().map((sermon) => sermon.series))]

  return (
    <PageShell
      title="Sermons"
      lede="Preached at Grace Covenant Church and published here with audio, video and transcripts where available."
      width="page"
    >
      <Select
        label="Series"
        options={seriesOptions}
        value={series}
        onChange={(event) => setSeries(event.target.value)}
        className="mb-5"
      />

      {loading ? (
        <ListSkeleton rows={3} />
      ) : items.length === 0 ? (
        <EmptyState
          title="No sermons in this series yet"
          action={<Button onClick={() => setSeries('All series')}>Show all sermons</Button>}
        >
          Recordings are published the week after they're preached.
        </EmptyState>
      ) : (
        items.map((item) => <ContentRow key={item.path} item={item} />)
      )}
    </PageShell>
  )
}
