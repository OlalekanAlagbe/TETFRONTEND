import { Link, useParams } from 'react-router-dom'
import PageShell from '../../components/layout/PageShell'
import EmptyState from '../../components/layout/EmptyState'
import Notice from '../../components/ui/Notice'
import Button from '../../components/ui/Button'
import ContentRow from './components/ContentRow'
import { ListSkeleton } from './components/Skeletons'
import { useMockFetch } from '../../hooks/useMockFetch'
import { getChapterText } from '../../data/scripture'
import { contentForChapter, referencedChapters } from '../../data/library'

/**
 * Scripture index — chapter view (SCR-PUB-15).
 *
 * The screen's real distinction is between content the chapter is ABOUT and
 * content that merely cites it. That's `role` on each scriptureRef, and it's
 * the reason the two lists below are separate rather than one sorted list.
 *
 * States: verses available, verse text unavailable (licence), content present,
 * no content for the passage.
 */
export default function ScriptureChapterPage() {
  const { book, chapter } = useParams()

  const { data, loading } = useMockFetch(
    () => ({
      verses: getChapterText(book, Number(chapter)),
      content: contentForChapter(book, chapter),
      siblings: referencedChapters(book),
    }),
    [book, chapter]
  )

  if (loading) {
    return (
      <PageShell width="page">
        <ListSkeleton rows={3} />
      </PageShell>
    )
  }

  const total = data.content.primary.length + data.content.citing.length

  return (
    <PageShell
      width="page"
      breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Scripture Index', to: '/scripture' },
        { label: book, to: `/scripture/${encodeURIComponent(book)}/${data.siblings[0] ?? 1}` },
        { label: String(chapter) },
      ]}
      title={`${book} ${chapter}`}
    >
      <p className="mb-5 font-serif text-caption italic text-ink-secondary">
        {data.verses ? `${data.verses.length} verses · ` : ''}
        {total} {total === 1 ? 'item references' : 'items reference'} this chapter
      </p>

      {data.siblings.length > 1 && (
        <nav className="mb-6 flex flex-wrap gap-2">
          {data.siblings.map((siblingChapter) => (
            <Link
              key={siblingChapter}
              to={`/scripture/${encodeURIComponent(book)}/${siblingChapter}`}
              className={
                Number(chapter) === siblingChapter
                  ? 'rounded-sm bg-accent px-3 py-2 font-sans text-ui-sm font-semibold text-accent-fill-text no-underline'
                  : 'rounded-sm border border-border-strong px-3 py-2 font-sans text-ui-sm text-ink no-underline hover:bg-ink-tint'
              }
            >
              {book} {siblingChapter}
            </Link>
          ))}
        </nav>
      )}

      {data.verses ? (
        <ol className="mb-8 max-w-reading">
          {data.verses.map((verse, index) => (
            <li key={index} className="mb-3 font-serif text-body text-ink lg:text-body-lg">
              <span className="mr-2 font-sans text-ui-xs text-ink-secondary">{index + 1}</span>
              {verse}
            </li>
          ))}
        </ol>
      ) : (
        <Notice tone="info" title="Verse text isn't available for this passage" className="mb-8">
          {/* mock: no Bible API is wired up. The licence-restricted state from
              SCR-PUB-16 looks exactly like this, which is why the page treats
              "no text" as normal rather than as an error. */}
          GreatGod's licence doesn't cover displaying this chapter in full. The references below
          still work.
        </Notice>
      )}

      <section className="mb-8">
        <h2 className="mb-3 font-sans text-ui-md text-ink">
          Primary text (this chapter is the subject)
        </h2>
        {data.content.primary.length > 0 ? (
          data.content.primary.map((item) => <ContentRow key={item.path} item={item} />)
        ) : (
          <p className="font-serif text-caption italic text-ink-secondary">
            Nothing published takes this chapter as its subject yet.
          </p>
        )}
      </section>

      <section>
        <h2 className="mb-3 font-sans text-ui-md text-ink">Cites this chapter</h2>
        {data.content.citing.length > 0 ? (
          data.content.citing.map((item) => <ContentRow key={item.path} item={item} />)
        ) : total === 0 ? (
          <EmptyState
            title="No published content references this chapter yet"
            action={<Button to="/scripture">Back to the index</Button>}
          >
            Contributors can suggest this passage from the editor.
          </EmptyState>
        ) : (
          <p className="font-serif text-caption italic text-ink-secondary">
            Nothing else cites this chapter.
          </p>
        )}
      </section>
    </PageShell>
  )
}
