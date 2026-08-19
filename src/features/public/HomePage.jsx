import { Link } from 'react-router-dom'
import PageShell from '../../components/layout/PageShell'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Notice from '../../components/ui/Notice'
import ScriptureRef from '../../components/ui/ScriptureRef'
import ContentRow from './components/ContentRow'
import { ListSkeleton } from './components/Skeletons'
import { useMockFetch } from '../../hooks/useMockFetch'
import { contentByDate } from '../../data/library'
import { getDevotionalByDate } from '../../data/devotionals'
import { TODAY, toDateKey } from '../../data/appDate'

/**
 * Homepage (SCR-PUB-01).
 *
 * Two states worth having: the devotional slot filled, and the devotional slot
 * missing. Which one you see depends on whether a devotional exists for today's
 * date in the fixtures — the same check the real app would make — rather than a
 * flag someone has to remember to flip.
 */
export default function HomePage() {
  const { data, loading } = useMockFetch(() => ({
    devotional: getDevotionalByDate(toDateKey(TODAY)),
    latest: contentByDate().slice(0, 8),
  }))

  return (
    <PageShell width="page">
      {loading ? (
        <ListSkeleton rows={5} />
      ) : (
        <>
          <section className="mb-8">
            {data.devotional ? (
              <Card to={`/devotionals/${data.devotional.date}`}>
                <Badge tone="accent">Today's devotional</Badge>
                <h1 className="mb-3 mt-3 font-serif text-h2 text-ink lg:text-h2-lg">
                  {data.devotional.title}
                </h1>
                <ScriptureRef
                  reference={data.devotional.reference}
                  translation={data.devotional.translation}
                />
                <p className="mt-4 font-serif text-body text-ink lg:text-body-lg">
                  {data.devotional.reflection}
                </p>
              </Card>
            ) : (
              <Notice
                tone="info"
                title="No devotional scheduled today"
                action={
                  <Button to="/devotionals" size="sm" variant="secondary">
                    Browse the archive
                  </Button>
                }
              >
                Today's reading will be published shortly — check back this afternoon.
              </Notice>
            )}
          </section>

          <section>
            <div className="mb-2 flex items-baseline justify-between">
              <h2 className="font-sans text-ui-md text-ink">Latest from GreatGod</h2>
              <Link to="/articles" className="font-sans text-ui-sm text-accent hover:underline">
                All articles
              </Link>
            </div>
            <div>
              {data.latest.map((item) => (
                <ContentRow key={item.path} item={item} />
              ))}
            </div>
          </section>
        </>
      )}
    </PageShell>
  )
}
