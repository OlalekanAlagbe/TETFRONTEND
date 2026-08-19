import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageShell from '../../components/layout/PageShell'
import ErrorState from '../../components/layout/ErrorState'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import Notice from '../../components/ui/Notice'
import ScriptureRef from '../../components/ui/ScriptureRef'
import ArticleBody from './components/ArticleBody'
import CommentThread from './components/CommentThread'
import RelatedContent from './components/RelatedContent'
import BookmarkButton from './components/BookmarkButton'
import { ArticleSkeleton } from './components/Skeletons'
import { useMockFetch } from '../../hooks/useMockFetch'
import { useRecordRead } from '../../hooks/useRecordRead'
import { getArticle } from '../../data/articles'
import { getAuthor } from '../../data/authors'
import { allContent } from '../../data/library'
import { formatDate, formatDateShort } from '../../data/appDate'

/**
 * Article page (SCR-PUB-02).
 *
 * States covered: loading, idle, reading-in-progress (the progress bar tracks
 * real scroll position), updated-label, and comments enabled/disabled.
 */
export default function ArticlePage() {
  const { slug } = useParams()
  const { data: article, loading } = useMockFetch(() => getArticle(slug), [slug])
  const progress = useReadingProgress()

  // The normalised version of this article, used by bookmarks, history and
  // related content. Computed before the early returns below, because hooks
  // can't be called conditionally.
  const libraryItem = article
    ? allContent().find((item) => item.path === `/articles/${article.slug}`)
    : null

  useRecordRead(libraryItem)

  if (loading) {
    return (
      <PageShell width="reading">
        <ArticleSkeleton />
      </PageShell>
    )
  }

  if (!article) return <ErrorState code={404} />

  const author = getAuthor(article.author)

  return (
    <>
      {/* Reading-in-progress: a real bar driven by real scroll, not a mockup. */}
      <div
        aria-hidden="true"
        className="sticky top-0 z-10 h-[3px] bg-accent transition-[width]"
        style={{ width: `${progress}%` }}
      />

      <PageShell
        width="reading"
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: article.topic, to: `/articles?topic=${encodeURIComponent(article.topic)}` },
          { label: 'Article' },
        ]}
      >
        <article>
          <Badge tone="accent">{article.topic}</Badge>
          <h1 className="mt-3 font-serif text-h1 text-ink lg:text-h1-lg">{article.title}</h1>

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
                {article.readingTime} min read · {formatDate(article.publishedAt)}
                {article.updatedAt && ` · Updated ${formatDateShort(article.updatedAt)}`}
              </p>
            </div>
          </div>

          {article.scriptureRefs.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-4">
              {article.scriptureRefs.map((ref) => (
                <ScriptureRef
                  key={ref.reference}
                  reference={ref.reference}
                  to={`/scripture/${encodeURIComponent(ref.book)}/${ref.chapter}`}
                />
              ))}
            </div>
          )}

          <div className="mt-6">
            <ArticleBody blocks={article.body} />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {libraryItem && <BookmarkButton item={libraryItem} />}
            <Button variant="tertiary" size="sm" to="/give">
              Support this work
            </Button>
          </div>
        </article>

        {article.updatedAt && (
          <Notice tone="info" className="mt-6" title="This article has been updated">
            Last revised {formatDate(article.updatedAt)}. Earlier versions are not published.
          </Notice>
        )}

        <CommentThread contentSlug={article.slug} enabled={article.commentsEnabled} />

        {libraryItem && <RelatedContent item={libraryItem} />}
      </PageShell>
    </>
  )
}

/**
 * How far down the page you are, 0–100.
 *
 * Listens on scroll and recomputes from document height. Passive listener
 * because this never calls preventDefault, and on a mid-range Android phone a
 * non-passive scroll listener is a visible jank source.
 */
function useReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function handleScroll() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return progress
}
