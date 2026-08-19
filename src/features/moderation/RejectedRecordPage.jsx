import EmptyState from '../../components/layout/EmptyState'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Notice from '../../components/ui/Notice'
import Table, { Th, Td, Tr } from '../../components/ui/Table'
import { useComments } from '../../context/CommentsContext'
import { RETENTION_DAYS } from '../../data/comments'
import { formatDate } from '../../data/appDate'
import { daysUntilPurge, retentionExpiry } from './moderationRules'

/**
 * Retained rejected-comment record (SCR-MOD-05).
 *
 * Rejected comments aren't deleted immediately: they're kept for a fixed window
 * so an appeal can be answered with the actual text rather than someone's
 * memory of it. The expiry is shown per row, because a retention policy nobody
 * can see is indistinguishable from keeping everything forever.
 */
export default function RejectedRecordPage() {
  const { rejected, approveComment } = useComments()
  const records = rejected()

  return (
    <div>
      <h1 className="mb-1 font-serif text-h2 text-ink lg:text-h2-lg">Rejected comments</h1>
      <p className="mb-5 font-serif text-caption italic text-ink-secondary">
        Kept for {RETENTION_DAYS} days after rejection, then deleted
      </p>

      <Notice tone="info" title="Why these are still here" className="mb-5">
        A rejected comment is retained so an appeal can be answered against what was actually
        written. After {RETENTION_DAYS} days it's deleted and cannot be recovered.
      </Notice>

      {records.length === 0 ? (
        <EmptyState title="Nothing rejected" action={<Button to="/moderation">Back to the queue</Button>}>
          Comments you reject will be listed here during the retention window.
        </EmptyState>
      ) : (
        <Table>
          <thead>
            <Tr>
              <Th>Comment</Th>
              <Th>Author</Th>
              <Th>Rejected for</Th>
              <Th>Deleted on</Th>
              <Th>Action</Th>
            </Tr>
          </thead>
          <tbody>
            {records.map((comment) => (
              <Tr key={comment.id}>
                <Td>
                  <span className="font-sans text-ui-base text-ink">"{comment.body}"</span>
                </Td>
                <Td>{comment.author}</Td>
                <Td>
                  <Badge tone="danger">{comment.rejectedReason}</Badge>
                </Td>
                <Td>
                  {formatDate(retentionExpiry(comment))}
                  <span className="mt-1 block font-serif text-caption italic text-ink-secondary">
                    in {daysUntilPurge(comment)} days
                  </span>
                </Td>
                <Td>
                  {/* An appeal that succeeds has to be able to put it back. */}
                  <Button size="sm" variant="tertiary" onClick={() => approveComment(comment.id)}>
                    Restore
                  </Button>
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  )
}
