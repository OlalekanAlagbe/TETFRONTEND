import { Link } from 'react-router-dom'
import EmptyState from '../../components/layout/EmptyState'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Table, { Th, Td, Tr } from '../../components/ui/Table'
import { useComments } from '../../context/CommentsContext'
import { getArticle } from '../../data/articles'
import { relativeTime } from '../../data/appDate'
import { heldLabel, hoursWaiting, isOverdue } from './moderationRules'

/**
 * Moderation queue (SCR-MOD-01) — pending, empty, auto-held, reported, SLA
 * breached.
 *
 * Oldest first, always. A comment held for moderation is a person waiting to be
 * heard, and the newest-first habit of most admin tables would leave the
 * earliest ones permanently at the bottom.
 */
export default function ModerationQueuePage() {
  const { queue, reportsFor } = useComments()
  const waiting = queue()

  return (
    <div>
      <div className="mb-5">
        <h1 className="font-serif text-h2 text-ink lg:text-h2-lg">Moderation queue</h1>
        <p className="mt-1 font-serif text-caption italic text-ink-secondary">
          {waiting.length} comment{waiting.length === 1 ? '' : 's'} waiting · oldest first
        </p>
      </div>

      {waiting.length === 0 ? (
        <EmptyState title="Queue is clear" action={<Button to="/moderation/reports">Check reports</Button>}>
          No comments are waiting for moderation.
        </EmptyState>
      ) : (
        <Table>
          <thead>
            <Tr>
              <Th>Comment</Th>
              <Th>Author</Th>
              <Th>On</Th>
              <Th>Held because</Th>
            </Tr>
          </thead>
          <tbody>
            {waiting.map((comment) => {
              const reportCount = reportsFor(comment.id).reduce(
                (total, report) => total + report.reporterCount,
                0
              )
              const held = heldLabel(comment, reportCount)
              const article = getArticle(comment.contentSlug)

              return (
                <Tr key={comment.id} hoverable>
                  <Td>
                    <Link
                      to={`/moderation/comment/${comment.id}`}
                      className="font-sans text-ui-base text-ink no-underline hover:underline"
                    >
                      "{truncate(comment.body)}"
                    </Link>
                    <span className="mt-1 flex flex-wrap items-center gap-2">
                      <span className="font-serif text-caption italic text-ink-secondary">
                        {relativeTime(comment.postedAt)}
                      </span>
                      {isOverdue(comment) && (
                        <Badge tone="warning">SLA breached · {hoursWaiting(comment)}h</Badge>
                      )}
                    </span>
                  </Td>
                  <Td>{comment.author}</Td>
                  <Td>
                    {article ? (
                      <Link
                        to={`/articles/${article.slug}`}
                        className="text-accent no-underline hover:underline"
                      >
                        {article.title}
                      </Link>
                    ) : (
                      comment.contentSlug
                    )}
                  </Td>
                  <Td>
                    <Badge tone={held.tone}>{held.label}</Badge>
                  </Td>
                </Tr>
              )
            })}
          </tbody>
        </Table>
      )}
    </div>
  )
}

function truncate(text, length = 64) {
  return text.length > length ? `${text.slice(0, length).trimEnd()}…` : text
}
