import { useState } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../../components/layout/EmptyState'
import Button from '../../components/ui/Button'
import Select from '../../components/ui/Select'
import StatusPill, { statusLabels } from '../../components/ui/StatusPill'
import Table, { Th, Td, Tr } from '../../components/ui/Table'
import { useWorkflow } from '../../context/WorkflowContext'
import { authorName, authors } from '../../data/authors'
import { relativeTime } from '../../data/appDate'
import { statusOrder } from '../../data/submissions'

/**
 * Content listing, all statuses (SCR-EDT-09).
 *
 * The one screen that shows everything regardless of state — where an editor
 * goes to find a piece they can't remember the status of, which is most of the
 * time.
 */
export default function ContentListingPage() {
  const { items } = useWorkflow()
  const [status, setStatus] = useState('all')
  const [author, setAuthor] = useState('all')

  const visible = items
    .filter((item) => status === 'all' || item.status === status)
    .filter((item) => author === 'all' || item.author === author)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))

  const contributingAuthors = authors.filter((candidate) =>
    items.some((item) => item.author === candidate.slug)
  )

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-h2 text-ink lg:text-h2-lg">All content</h1>
          <p className="mt-1 font-serif text-caption italic text-ink-secondary">
            {visible.length} of {items.length} items
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-4">
          <Select
            label="Status"
            options={[
              { value: 'all', label: 'Every status' },
              ...statusOrder.map((id) => ({ value: id, label: statusLabels[id] })),
            ]}
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="w-[12rem]"
          />
          <Select
            label="Author"
            options={[
              { value: 'all', label: 'Everyone' },
              ...contributingAuthors.map((candidate) => ({
                value: candidate.slug,
                label: candidate.name,
              })),
            ]}
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
            className="w-[12rem]"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          title="Nothing matches those filters"
          action={
            <Button
              onClick={() => {
                setStatus('all')
                setAuthor('all')
              }}
            >
              Clear filters
            </Button>
          }
        >
          Try a wider status or a different author.
        </EmptyState>
      ) : (
        <Table>
          <thead>
            <Tr>
              <Th>Title</Th>
              <Th>Author</Th>
              <Th>Updated</Th>
              <Th>Status</Th>
            </Tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <Tr key={item.id} hoverable>
                <Td>
                  <Link
                    to={`/editorial/review/${item.id}`}
                    className="font-sans text-ui-base font-semibold text-ink no-underline hover:underline"
                  >
                    {item.title || 'Untitled draft'}
                  </Link>
                  {item.publishedSlug && (
                    <Link
                      to={`/articles/${item.publishedSlug}`}
                      className="mt-1 block font-sans text-ui-xs text-accent no-underline hover:underline"
                    >
                      View live article →
                    </Link>
                  )}
                </Td>
                <Td>{authorName(item.author)}</Td>
                <Td>{relativeTime(item.updatedAt)}</Td>
                <Td>
                  <StatusPill status={item.status} />
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  )
}
