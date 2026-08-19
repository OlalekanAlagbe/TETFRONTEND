import { useState } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../../components/layout/EmptyState'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Table, { Th, Td, Tr } from '../../components/ui/Table'
import { useAdmin } from '../../context/AdminContext'
import { roleLabels } from '../../data/users'

/**
 * User management list (SCR-ADM-02) — populated, filtered, empty.
 *
 * Search matches name and email, because an administrator looking someone up
 * has one or the other and rarely both.
 */
export default function UsersPage() {
  const { users } = useAdmin()
  const [query, setQuery] = useState('')
  const [role, setRole] = useState('all')

  const needle = query.trim().toLowerCase()
  const visible = users
    .filter((user) => role === 'all' || user.role === role)
    .filter(
      (user) =>
        needle === '' ||
        user.name.toLowerCase().includes(needle) ||
        user.email.toLowerCase().includes(needle)
    )

  return (
    <div>
      <h1 className="mb-1 font-serif text-h2 text-ink lg:text-h2-lg">Users</h1>
      <p className="mb-5 font-serif text-caption italic text-ink-secondary">
        {visible.length} of {users.length} accounts
      </p>

      <div className="mb-5 flex flex-wrap items-end gap-4">
        <Input
          label="Search"
          type="search"
          placeholder="Name or email"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-[16rem]"
        />
        <Select
          label="Role"
          options={[
            { value: 'all', label: 'Every role' },
            ...Object.entries(roleLabels).map(([value, label]) => ({ value, label })),
          ]}
          value={role}
          onChange={(event) => setRole(event.target.value)}
          className="w-[12rem]"
        />
      </div>

      {visible.length === 0 ? (
        <EmptyState
          title="No accounts match"
          action={
            <Button
              onClick={() => {
                setQuery('')
                setRole('all')
              }}
            >
              Clear filters
            </Button>
          }
        >
          Try a different name, email or role.
        </EmptyState>
      ) : (
        <Table>
          <thead>
            <Tr>
              <Th>Name</Th>
              <Th>Email</Th>
              <Th>Role</Th>
              <Th>Status</Th>
            </Tr>
          </thead>
          <tbody>
            {visible.map((user) => (
              <Tr key={user.id} hoverable>
                <Td>
                  <Link
                    to={`/admin/users/${user.id}`}
                    className="font-sans text-ui-base font-semibold text-ink no-underline hover:underline"
                  >
                    {user.name}
                  </Link>
                </Td>
                <Td>{user.email}</Td>
                <Td>{roleLabels[user.role]}</Td>
                <Td>
                  <span className="flex flex-wrap gap-2">
                    {user.suspended && <Badge tone="danger">Suspended</Badge>}
                    {!user.verified && <Badge tone="warning">Unverified</Badge>}
                    {user.locked && <Badge tone="warning">Locked out</Badge>}
                    {user.twoFactorEnabled && <Badge tone="success">2FA</Badge>}
                    {user.verified && !user.suspended && !user.locked && (
                      <Badge tone="neutral">Active</Badge>
                    )}
                  </span>
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  )
}
