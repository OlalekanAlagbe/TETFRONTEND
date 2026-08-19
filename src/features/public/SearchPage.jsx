import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageShell from '../../components/layout/PageShell'
import EmptyState from '../../components/layout/EmptyState'
import Button from '../../components/ui/Button'
import ContentRow from './components/ContentRow'
import { ListSkeleton } from './components/Skeletons'
import { allContent } from '../../data/library'
import { cx } from '../../utils/cx'

/**
 * Search (SCR-PUB-07).
 *
 * The filtering is real: it runs over every item in data/library.js, matching
 * the query against title, summary, author and topic, and narrowing by type.
 * Nothing about the result count is faked.
 *
 * The query lives in the URL so a search is shareable and the back button
 * works. Typing updates local state immediately (so the field stays
 * responsive) and writes to the URL after a pause — the debounce below.
 *
 * States: typing/loading, results, zero results, filters applied, filters
 * cleared.
 */

const TYPE_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'article', label: 'Articles' },
  { id: 'sermon', label: 'Sermons' },
  { id: 'devotional', label: 'Devotionals' },
  { id: 'podcast', label: 'Podcasts' },
]

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const type = searchParams.get('type') ?? 'all'

  const [inputValue, setInputValue] = useState(query)
  const [searching, setSearching] = useState(false)

  // Debounce: wait 300ms after the last keystroke before committing the query
  // to the URL. Without it every letter would push a history entry and the back
  // button would walk backwards through the word you just typed.
  useEffect(() => {
    if (inputValue === query) return
    setSearching(true)

    const timer = setTimeout(() => {
      const next = new URLSearchParams(searchParams)
      if (inputValue) next.set('q', inputValue)
      else next.delete('q')
      setSearchParams(next, { replace: true })
      setSearching(false)
    }, 300)

    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputValue])

  // useMemo because this recomputes on every render otherwise, and it runs over
  // the whole library. Small here; the habit matters when the library isn't.
  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return allContent()
      .filter((item) => type === 'all' || item.type === type)
      .filter((item) => needle === '' || item.searchText.includes(needle))
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [query, type])

  function setType(nextType) {
    const next = new URLSearchParams(searchParams)
    if (nextType === 'all') next.delete('type')
    else next.set('type', nextType)
    setSearchParams(next)
  }

  function clearAll() {
    setInputValue('')
    setSearchParams({})
  }

  const filtersApplied = type !== 'all'

  return (
    <PageShell title="Search" width="page">
      <label className="mb-4 flex items-center gap-3 rounded-sm border border-border-strong bg-surface px-4 py-3">
        <span aria-hidden="true" className="text-ink-secondary">
          ⌕
        </span>
        <input
          type="search"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          placeholder="Search articles, sermons, devotionals, podcasts"
          aria-label="Search"
          className="w-full bg-transparent font-sans text-ui-base text-ink placeholder:text-ink-secondary focus:outline-none"
        />
      </label>

      <div className="mb-4 flex flex-wrap gap-2">
        {TYPE_FILTERS.map((filter) => (
          <button
            key={filter.id}
            type="button"
            onClick={() => setType(filter.id)}
            aria-pressed={type === filter.id}
            className={cx(
              'rounded-full border px-3 py-2 font-sans text-ui-sm font-semibold',
              type === filter.id
                ? 'border-transparent bg-accent text-accent-fill-text'
                : 'border-border-strong text-ink hover:bg-ink-tint'
            )}
          >
            {filter.label}
          </button>
        ))}
        {filtersApplied && (
          <button
            type="button"
            onClick={clearAll}
            className="rounded-full px-3 py-2 font-sans text-ui-sm font-semibold text-accent hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {searching ? (
        <ListSkeleton rows={3} />
      ) : results.length === 0 ? (
        <EmptyState
          title={`No results for "${query}"`}
          action={
            <>
              <Button onClick={clearAll} variant="secondary">
                Clear search
              </Button>
              <Button to="/articles">Browse all articles</Button>
            </>
          }
        >
          Check the spelling, try a broader word, or browse by topic instead.
        </EmptyState>
      ) : (
        <>
          <p className="mb-2 font-serif text-caption italic text-ink-secondary">
            {results.length} {results.length === 1 ? 'result' : 'results'}
            {query && ` for "${query}"`}
          </p>
          {results.map((item) => (
            <ContentRow key={item.path} item={item} />
          ))}
        </>
      )}
    </PageShell>
  )
}
