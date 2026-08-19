import { useState } from 'react'
import EmptyState from '../../components/layout/EmptyState'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Notice from '../../components/ui/Notice'
import Select from '../../components/ui/Select'
import Table, { Th, Td, Tr } from '../../components/ui/Table'
import { useAdmin } from '../../context/AdminContext'
import { useWorkflow } from '../../context/WorkflowContext'
import { useComments } from '../../context/CommentsContext'
import { authorName } from '../../data/authors'
import { relativeTime, formatDate } from '../../data/appDate'
import { buildAuditLog, AUDIT_SOURCES } from './auditLog'

/**
 * Audit log viewer (SCR-ADM-08) — populated, filtered, empty result, export,
 * immutability notice.
 *
 * The immutability notice is not decoration. An audit log that an administrator
 * can edit is not an audit log, so the screen states plainly that entries can't
 * be changed or deleted here — and, in this prototype, admits what it actually
 * is instead.
 */
export default function AuditLogPage() {
  const { adminLog } = useAdmin()
  const { items } = useWorkflow()
  const { comments, bans } = useComments()

  const [source, setSource] = useState('all')
  const [query, setQuery] = useState('')

  const log = buildAuditLog({ submissions: items, comments, bans, adminLog })

  const needle = query.trim().toLowerCase()
  const visible = log
    .filter((entry) => source === 'all' || entry.source === source)
    .filter(
      (entry) =>
        needle === '' ||
        [entry.action, entry.target, entry.note, authorName(entry.by)]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(needle)
    )

  return (
    <div>
      <h1 className="mb-1 font-serif text-h2 text-ink lg:text-h2-lg">Audit log</h1>
      <p className="mb-5 font-serif text-caption italic text-ink-secondary">
        {visible.length} of {log.length} entries
      </p>

      <Notice tone="info" title="Entries can't be edited or deleted" className="mb-5">
        {/* Honest about what this is: assembled from the records each surface
            keeps, not an append-only store of its own. */}
        This view is assembled from the editorial, moderation and administration
        records — it can only show what those kept. A production audit log is its own
        append-only store, written in the same transaction as the change it describes.
      </Notice>

      <div className="mb-5 flex flex-wrap items-end gap-4">
        <Input
          label="Search"
          type="search"
          placeholder="Action, person or item"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-[18rem]"
        />
        <Select
          label="Source"
          options={AUDIT_SOURCES.map((entry) => ({ value: entry.id, label: entry.label }))}
          value={source}
          onChange={(event) => setSource(event.target.value)}
          className="w-[12rem]"
        />
        {/* mock: no file is produced. A real export is a signed CSV or JSON. */}
        <Button variant="secondary" size="sm" disabled>
          Export (not in prototype)
        </Button>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          title="Nothing matches"
          action={
            <Button
              onClick={() => {
                setQuery('')
                setSource('all')
              }}
            >
              Clear filters
            </Button>
          }
        >
          Try a broader search, or a different source.
        </EmptyState>
      ) : (
        <Table>
          <thead>
            <Tr>
              <Th>When</Th>
              <Th>Who</Th>
              <Th>Action</Th>
              <Th>Item</Th>
            </Tr>
          </thead>
          <tbody>
            {visible.map((entry, index) => (
              <Tr key={`${entry.at}-${index}`}>
                <Td>
                  <span className="whitespace-nowrap">{relativeTime(entry.at)}</span>
                  <span className="mt-1 block font-serif text-caption italic text-ink-secondary">
                    {formatDate(entry.at.slice(0, 10))}
                  </span>
                </Td>
                <Td>{authorName(entry.by)}</Td>
                <Td>
                  <span className="block font-sans text-ui-base text-ink">{entry.action}</span>
                  <Badge tone="neutral" className="mt-1">
                    {entry.source}
                  </Badge>
                </Td>
                <Td>
                  <span className="block font-sans text-ui-base text-ink">{entry.target}</span>
                  {entry.note && (
                    <span className="mt-1 block font-sans text-ui-sm text-ink-secondary">
                      "{entry.note}"
                    </span>
                  )}
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  )
}
