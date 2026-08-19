import { useState } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../../components/layout/EmptyState'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Modal from '../../components/ui/Modal'
import { useReader } from '../../context/ReaderContext'
import { authorName } from '../../data/authors'
import { relativeTime } from '../../data/appDate'
import { cx } from '../../utils/cx'

/**
 * Bookmarks (SCR-ACC-06) plus the note editor (SCR-ACC-08).
 *
 * States: populated, empty, filtered by topic or collection, no results after
 * filtering. Removing a bookmark here removes it everywhere — the article page
 * reads the same state, so its bookmark button flips too.
 */
export default function BookmarksPage() {
  const { bookmarks, collections, toggleBookmark, updateBookmark } = useReader()

  const [topic, setTopic] = useState('All')
  const [collection, setCollection] = useState('All')
  const [editing, setEditing] = useState(null) // the bookmark whose note is open
  const [noteDraft, setNoteDraft] = useState('')

  const topics = ['All', ...new Set(bookmarks.map((bookmark) => bookmark.topic).filter(Boolean))]

  const visible = bookmarks
    .filter((bookmark) => topic === 'All' || bookmark.topic === topic)
    // "Uncollected" is the absence of a collection, not a collection named that.
    .filter((bookmark) =>
      collection === 'All'
        ? true
        : collection === 'Uncollected'
          ? !bookmark.collection
          : bookmark.collection === collection
    )

  const filtered = topic !== 'All' || collection !== 'All'

  function clearFilters() {
    setTopic('All')
    setCollection('All')
  }

  function openNote(bookmark) {
    setEditing(bookmark)
    setNoteDraft(bookmark.note ?? '')
  }

  function saveNote() {
    updateBookmark(editing.path, { note: noteDraft })
    setEditing(null)
  }

  if (bookmarks.length === 0) {
    return (
      <div>
        <h1 className="mb-6 font-serif text-h2 text-ink lg:text-h2-lg">Bookmarks</h1>
        <EmptyState title="No bookmarks yet" action={<Button to="/articles">Browse articles</Button>}>
          Tap Bookmark on any article to save it here for later.
        </EmptyState>
      </div>
    )
  }

  return (
    <div>
      <h1 className="font-serif text-h2 text-ink lg:text-h2-lg">Bookmarks</h1>
      <p className="mt-1 font-serif text-caption italic text-ink-secondary">
        {bookmarks.length} saved
      </p>

      <div className="my-5 flex flex-wrap items-end gap-4">
        <Select
          label="Topic"
          options={topics}
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          className="w-[12rem]"
        />
        <Select
          label="Collection"
          options={['All', ...collections, 'Uncollected']}
          value={collection}
          onChange={(event) => setCollection(event.target.value)}
          className="w-[12rem]"
        />
        {filtered && (
          <Button variant="tertiary" size="sm" onClick={clearFilters}>
            Clear filters
          </Button>
        )}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          title="No bookmarks match this filter"
          action={<Button onClick={clearFilters}>Clear filters</Button>}
        >
          Try a different topic or collection.
        </EmptyState>
      ) : (
        <ul className="border-t border-border">
          {visible.map((bookmark) => (
            <li key={bookmark.path} className="border-b border-border py-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="accent">{bookmark.kindLabel}</Badge>
                    {bookmark.collection && <Badge>{bookmark.collection}</Badge>}
                  </div>
                  <Link
                    to={bookmark.path}
                    className="mt-2 block font-serif text-h4 text-ink no-underline hover:underline"
                  >
                    {bookmark.title}
                  </Link>
                  <p className="mt-1 font-serif text-caption italic text-ink-secondary">
                    {authorName(bookmark.author)} · saved {relativeTime(bookmark.savedAt)}
                  </p>
                  {bookmark.note && (
                    <p className={cx('mt-2 rounded-sm border-l-lg border-accent bg-accent-tint p-3', 'font-sans text-ui-sm text-ink')}>
                      {bookmark.note}
                    </p>
                  )}
                </div>

                <div className="flex flex-none gap-2">
                  <Button size="sm" variant="tertiary" onClick={() => openNote(bookmark)}>
                    {bookmark.note ? 'Edit note' : 'Add note'}
                  </Button>
                  <Button size="sm" variant="tertiary" onClick={() => toggleBookmark(bookmark)}>
                    Remove
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal
        open={editing !== null}
        onClose={() => setEditing(null)}
        title="Bookmark note"
        actions={
          <>
            <Button variant="tertiary" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button onClick={saveNote}>Save note</Button>
          </>
        }
      >
        <Input
          as="textarea"
          label={editing?.title ?? ''}
          hint="Only you can see this."
          value={noteDraft}
          onChange={(event) => setNoteDraft(event.target.value)}
          className="max-w-none"
        />
        <div className="mt-4">
          <Select
            label="Collection"
            options={['Uncollected', ...collections]}
            value={editing?.collection ?? 'Uncollected'}
            onChange={(event) => {
              const value = event.target.value === 'Uncollected' ? null : event.target.value
              updateBookmark(editing.path, { collection: value })
              setEditing((current) => ({ ...current, collection: value }))
            }}
            className="max-w-none"
          />
        </div>
      </Modal>
    </div>
  )
}
