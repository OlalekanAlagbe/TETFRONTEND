import { useSearchParams } from 'react-router-dom'
import PageShell from '../../components/layout/PageShell'
import EmptyState from '../../components/layout/EmptyState'
import Button from '../../components/ui/Button'
import Pagination from '../../components/ui/Pagination'
import ContentRow from './components/ContentRow'
import { ListSkeleton } from './components/Skeletons'
import { useMockFetch } from '../../hooks/useMockFetch'
import { articlesByDate, allTopics } from '../../data/articles'
import { allContent } from '../../data/library'
import { cx } from '../../utils/cx'

const PER_PAGE = 6

/**
 * Article listing, doubling as the category/topic listing (SCR-PUB-10/12).
 *
 * The topic filter and the page number live in the URL, not in component state.
 * That's deliberate: it makes a filtered list shareable and the back button
 * behave the way a reader expects. useSearchParams is react-router's hook for
 * exactly this.
 */
export default function ArticleListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const topic = searchParams.get('topic') ?? 'All'
  const page = Number(searchParams.get('page') ?? 1)

  const { data: items, loading } = useMockFetch(() => {
    const slugs = new Set(articlesByDate().map((article) => article.slug))
    return allContent()
      .filter((item) => slugs.has(item.slug) && item.type === 'article')
      .filter((item) => topic === 'All' || item.topic === topic)
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [topic])

  function setTopic(nextTopic) {
    // Changing the filter resets to page 1 — staying on page 3 of a shorter
    // list is the classic way to land a reader on an empty page.
    setSearchParams(nextTopic === 'All' ? {} : { topic: nextTopic })
  }

  function setPage(nextPage) {
    const next = new URLSearchParams(searchParams)
    next.set('page', String(nextPage))
    setSearchParams(next)
  }

  const pageCount = items ? Math.ceil(items.length / PER_PAGE) : 0
  const visible = items?.slice((page - 1) * PER_PAGE, page * PER_PAGE) ?? []

  return (
    <PageShell title="Articles" width="page">
      <div className="mb-5 flex flex-wrap gap-2">
        {['All', ...allTopics()].map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setTopic(option)}
            aria-pressed={topic === option}
            className={cx(
              'rounded-full border px-3 py-2 font-sans text-ui-sm font-semibold',
              topic === option
                ? 'border-transparent bg-accent text-accent-fill-text'
                : 'border-border-strong text-ink hover:bg-ink-tint'
            )}
          >
            {option}
          </button>
        ))}
      </div>

      {loading ? (
        <ListSkeleton />
      ) : visible.length === 0 ? (
        <EmptyState
          title="Nothing published under this topic yet"
          action={<Button onClick={() => setTopic('All')}>Show all articles</Button>}
        >
          Articles filed under "{topic}" will appear here as they're published.
        </EmptyState>
      ) : (
        <>
          <p className="mb-2 font-serif text-caption italic text-ink-secondary">
            {items.length} {items.length === 1 ? 'article' : 'articles'}
          </p>
          {visible.map((item) => (
            <ContentRow key={item.path} item={item} />
          ))}
          <Pagination page={page} pageCount={pageCount} onChange={setPage} className="mt-6" />
        </>
      )}
    </PageShell>
  )
}
