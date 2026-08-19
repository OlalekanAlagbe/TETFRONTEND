import { useState } from 'react'
import { useParams } from 'react-router-dom'
import PageShell from '../../components/layout/PageShell'
import ErrorState from '../../components/layout/ErrorState'
import EmptyState from '../../components/layout/EmptyState'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Notice from '../../components/ui/Notice'
import Tabs from '../../components/ui/Tabs'
import ContentRow from './components/ContentRow'
import { ListSkeleton } from './components/Skeletons'
import { useMockFetch } from '../../hooks/useMockFetch'
import { getAuthor } from '../../data/authors'
import { contentByAuthor } from '../../data/library'

/**
 * Author profile (SCR-PUB-06).
 *
 * States: idle, no published work yet, guest author, deactivated author, and
 * filtered by format. All four come from the author's own `status` field plus
 * what they've actually published — no page-level flags.
 */
export default function AuthorPage() {
  const { slug } = useParams()
  const [format, setFormat] = useState('all')

  const { data, loading } = useMockFetch(
    () => {
      const author = getAuthor(slug)
      return author ? { author, work: contentByAuthor(slug) } : undefined
    },
    [slug]
  )

  if (loading) {
    return (
      <PageShell width="page">
        <ListSkeleton rows={3} />
      </PageShell>
    )
  }

  if (!data) return <ErrorState code={404} />

  const { author, work } = data
  const visible = format === 'all' ? work : work.filter((item) => item.type === format)

  // Only offer a format tab when the author has something in that format.
  const formats = [...new Set(work.map((item) => item.type))]
  const tabs = [
    { id: 'all', label: 'All' },
    ...formats.map((type) => ({
      id: type,
      label: { article: 'Articles', sermon: 'Sermons', devotional: 'Devotionals', podcast: 'Podcasts' }[type],
    })),
  ]

  return (
    <PageShell width="page">
      <header className="mb-6">
        <Avatar name={author.name} size="lg" />
        <h1 className="mt-3 flex flex-wrap items-center gap-3 font-serif text-h2 text-ink lg:text-h2-lg">
          {author.name}
          {author.status === 'guest' && <Badge>Guest contributor</Badge>}
          {author.status === 'inactive' && <Badge>Inactive</Badge>}
        </h1>
        <p className="mt-1 font-serif text-caption italic text-ink-secondary">{author.role}</p>
        {author.bio && (
          <p className="mt-3 max-w-reading font-sans text-ui-base text-ink-secondary">
            {author.bio}
          </p>
        )}
      </header>

      {author.status === 'inactive' && (
        <Notice tone="info" title="This author is no longer active" className="mb-5">
          Their previously published work remains available to read.
        </Notice>
      )}

      {work.length === 0 ? (
        <EmptyState
          title="No published work yet"
          action={<Button to="/articles">Browse other authors</Button>}
        >
          {author.name} has joined GreatGod but hasn't published anything yet.
        </EmptyState>
      ) : (
        <>
          {tabs.length > 2 && (
            <Tabs items={tabs} active={format} onChange={setFormat} className="mb-5" />
          )}
          {visible.map((item) => (
            <ContentRow key={item.path} item={item} />
          ))}
        </>
      )}
    </PageShell>
  )
}
