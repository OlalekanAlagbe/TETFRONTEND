import { Link } from 'react-router-dom'
import Badge from '../../../components/ui/Badge'
import { authorName } from '../../../data/authors'
import { cx } from '../../../utils/cx'

/**
 * One row in a list of content — the `.article-row` from the canvases.
 *
 * Takes a normalised library item (see data/library.js), so the same row
 * renders an article, a devotional, a sermon or a podcast episode without
 * knowing which it is.
 *
 * The thumbnail is a plain tinted block: the design treats images as content,
 * never as atmosphere, and this prototype has no images to show.
 */
export default function ContentRow({ item, showThumb = true, className }) {
  return (
    <Link
      to={item.path}
      className={cx(
        'flex gap-4 border-b border-border py-4 no-underline last:border-b-0',
        'hover:bg-ink-tint',
        className
      )}
    >
      {showThumb && (
        <span aria-hidden="true" className="h-8 w-8 flex-none rounded-sm bg-ink-tint" />
      )}
      <span className="min-w-0 flex-1">
        <Badge tone="accent">{item.kindLabel}</Badge>
        <span className="mt-2 block font-serif text-h4 text-ink">{item.title}</span>
        <span className="mt-1 block font-serif text-caption italic text-ink-secondary">
          {authorName(item.author)} · {item.meta}
        </span>
      </span>
    </Link>
  )
}
