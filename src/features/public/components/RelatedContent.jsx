import ContentCard from './ContentCard'
import { relatedTo } from '../../../data/library'

/**
 * "Related content" (SCR-PUB-30).
 *
 * The design has an "insufficient related items" state; the heuristic in
 * library.js can't currently produce one because the fixture set is small
 * enough that everything relates to something. Rather than fake a shortage,
 * the section simply doesn't render when there's nothing to show.
 */
export default function RelatedContent({ item }) {
  const related = relatedTo(item)
  if (related.length === 0) return null

  return (
    <section className="mt-9 border-t border-border pt-6">
      <h2 className="mb-4 font-sans text-ui-md text-ink">Related reading</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((relatedItem) => (
          <ContentCard key={relatedItem.path} item={relatedItem} />
        ))}
      </div>
    </section>
  )
}
