import { useState } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../../components/layout/EmptyState'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Select from '../../components/ui/Select'
import Table, { Th, Td, Tr } from '../../components/ui/Table'
import { useAuth } from '../../context/AuthContext'
import { useWorkflow } from '../../context/WorkflowContext'
import { authorName, authors } from '../../data/authors'
import { relativeTime } from '../../data/appDate'
import { daysWaiting, isOverdue } from './editorialRules'

/**
 * Review queue (SCR-EDT-02) — populated, empty, sorted by age, SLA breached,
 * assigned to me, unassigned.
 *
 * Oldest-first is the default because a queue sorted newest-first quietly
 * starves the pieces that have been waiting longest — the exact failure the SLA
 * highlight exists to catch. You can flip it, but you have to choose to.
 */

const OWNERSHIP_FILTERS = [
  { id: 'all', label: 'Everything' },
  { id: 'mine', label: 'Assigned to me' },
  { id: 'unassigned', label: 'Unassigned' },
]

export default function ReviewQueuePage() {
  const { user } = useAuth()
  const { byStatus, assignReviewer } = useWorkflow()

  const [sort, setSort] = useState('oldest')
  const [ownership, setOwnership] = useState('all')

  const editors = authors.filter((author) =>
    ['rebecca-hall', 'samuel-okoro'].includes(author.slug)
  )

  const queue = byStatus('review')
    .filter((item) => {
      if (ownership === 'mine') return item.assignedTo === user.authorSlug
      if (ownership === 'unassigned') return !item.assignedTo
      return true
    })
    .sort((a, b) =>
      sort === 'oldest'
        ? a.submittedAt.localeCompare(b.submittedAt)
        : b.submittedAt.localeCompare(a.submittedAt)
    )

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-h2 text-ink lg:text-h2-lg">Review queue</h1>
          <p className="mt-1 font-serif text-caption italic text-ink-secondary">
            {byStatus('review').length} awaiting a decision
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-4">
          <Select
            label="Show"
            options={OWNERSHIP_FILTERS.map((filter) => ({ value: filter.id, label: filter.label }))}
            value={ownership}
            onChange={(event) => setOwnership(event.target.value)}
            className="w-[12rem]"
          />
          <Select
            label="Sort"
            options={[
              { value: 'oldest', label: 'Oldest first' },
              { value: 'newest', label: 'Newest first' },
            ]}
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="w-[10rem]"
          />
        </div>
      </div>

      {queue.length === 0 ? (
        <EmptyState
          title={ownership === 'all' ? 'Nothing waiting for review' : 'Nothing here'}
          action={
            ownership === 'all' ? (
              <Button to="/editorial/content">Browse all content</Button>
            ) : (
              <Button onClick={() => setOwnership('all')}>Show the whole queue</Button>
            )
          }
        >
          {ownership === 'all'
            ? 'New submissions will appear here as contributors send them.'
            : 'Try the whole queue — there may be work waiting on someone else.'}
        </EmptyState>
      ) : (
        <Table>
          <thead>
            <Tr>
              <Th>Title</Th>
              <Th>Author</Th>
              <Th>Waiting</Th>
              <Th>Reviewer</Th>
            </Tr>
          </thead>
          <tbody>
            {queue.map((item) => (
              <Tr key={item.id} hoverable>
                <Td>
                  <Link
                    to={`/editorial/review/${item.id}`}
                    className="font-sans text-ui-base font-semibold text-ink no-underline hover:underline"
                  >
                    {item.title}
                  </Link>
                  {item.dek && (
                    <span className="mt-1 block font-serif text-caption italic text-ink-secondary">
                      {item.dek}
                    </span>
                  )}
                </Td>
                <Td>{authorName(item.author)}</Td>
                <Td>
                  <span className="whitespace-nowrap">{relativeTime(item.submittedAt)}</span>
                  {isOverdue(item) && (
                    <Badge tone="warning" className="ml-2">
                      {daysWaiting(item)}d — overdue
                    </Badge>
                  )}
                </Td>
                <Td>
                  {/* Assignment happens in the queue because that's where you
                      decide who takes what — not one screen deeper. */}
                  <Select
                    label="Reviewer"
                    options={[
                      { value: '', label: 'Unassigned' },
                      ...editors.map((editor) => ({ value: editor.slug, label: editor.name })),
                    ]}
                    value={item.assignedTo ?? ''}
                    onChange={(event) =>
                      assignReviewer(item.id, {
                        to: event.target.value || null,
                        by: user.authorSlug,
                      })
                    }
                    className="w-[11rem] [&_label]:sr-only"
                  />
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  )
}
