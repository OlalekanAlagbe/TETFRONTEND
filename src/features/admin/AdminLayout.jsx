import { Outlet } from 'react-router-dom'
import Sidebar from '../../components/layout/Sidebar'
import { useAdmin } from '../../context/AdminContext'

/** The administration frame. Four screens — this surface is deliberately lean. */
export default function AdminLayout() {
  const { users } = useAdmin()

  const items = [
    { label: 'Overview', to: '/admin', end: true },
    { label: 'Users', to: '/admin/users', count: users.length },
    { label: 'Audit log', to: '/admin/audit' },
    { label: 'Settings', to: '/admin/settings' },
  ]

  return (
    <div className="mx-auto flex w-full max-w-[80rem] flex-col gap-6 px-4 py-6 lg:flex-row lg:px-6 lg:py-8">
      <Sidebar title="Administration" items={items} />
      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  )
}
