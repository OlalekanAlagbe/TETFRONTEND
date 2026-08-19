import Card from '../../../components/ui/Card'
import Badge from '../../../components/ui/Badge'
import { authorName } from '../../../data/authors'

/**
 * The grid version of ContentRow — used on wide screens where a card grid
 * reads better than a stack of rows (the 1440px frames in 01-public.html).
 */
export default function ContentCard({ item }) {
  return (
    <Card to={item.path}>
      <Badge tone="accent">{item.kindLabel}</Badge>
      <h3 className="mb-2 mt-3 font-serif text-h4 text-ink">{item.title}</h3>
      <p className="font-serif text-caption italic text-ink-secondary">
        {authorName(item.author)} · {item.meta}
      </p>
    </Card>
  )
}
