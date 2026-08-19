import { Link } from 'react-router-dom'
import PageShell from '../../components/layout/PageShell'
import { oldTestament, newTestament } from '../../data/scripture'
import { booksWithContent, referencedChapters } from '../../data/library'
import { cx } from '../../utils/cx'

/**
 * Scripture index — book list (SCR-PUB-14).
 *
 * Books that something references are linked and marked with the count; the
 * rest are present but inert, because the index is meant to show the shape of
 * the whole canon, not only the parts this publication has covered.
 *
 * The counts come from the content itself (library.js), so publishing an
 * article that cites Habakkuk would light Habakkuk up with no edit here.
 */
export default function ScriptureIndexPage() {
  const covered = booksWithContent()

  return (
    <PageShell
      title="Scripture Index"
      lede="Every passage referenced across GreatGod's articles, devotionals, sermons and podcasts."
      width="page"
      breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Scripture Index' }]}
    >
      <BookGroup title="Old Testament" books={oldTestament} covered={covered} />
      <BookGroup title="New Testament" books={newTestament} covered={covered} />
    </PageShell>
  )
}

function BookGroup({ title, books, covered }) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 font-sans text-ui-md text-ink">{title}</h2>
      <ul className="flex flex-wrap gap-2">
        {books.map((book) => {
          const chapters = covered.has(book) ? referencedChapters(book) : []

          return (
            <li key={book}>
              {chapters.length > 0 ? (
                <Link
                  to={`/scripture/${encodeURIComponent(book)}/${chapters[0]}`}
                  className="flex items-center gap-2 rounded-sm border border-border-strong bg-surface px-3 py-2 font-sans text-ui-sm text-ink no-underline hover:border-accent hover:bg-accent-tint hover:text-accent"
                >
                  {book}
                  <span className="font-sans text-ui-xs text-ink-secondary">
                    {chapters.length}
                  </span>
                </Link>
              ) : (
                <span
                  className={cx(
                    'block rounded-sm border border-dashed border-border px-3 py-2',
                    'font-sans text-ui-sm text-border-strong'
                  )}
                  title="No published content references this book yet"
                >
                  {book}
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
