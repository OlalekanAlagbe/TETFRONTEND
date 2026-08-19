import { Outlet } from 'react-router-dom'
import Sidebar from '../../components/layout/Sidebar'
import { useComments } from '../../context/CommentsContext'

/** The moderation desk's frame. */
export default function ModerationLayout() {
  const { queue, reports, bans, rejected } = useComments()

  const items = [
    { label: 'Queue', to: '/moderation', end: true, count: queue().length },
    {
      label: 'Reports',
      to: '/moderation/reports',
      count: reports.filter((report) => report.status === 'open').length,
    },
    { label: 'Bans', to: '/moderation/bans', count: bans.length },
    { label: 'Rejected record', to: '/moderation/rejected', count: rejected().length },
    { label: 'Settings', to: '/moderation/settings' },
  ]

  return (
    <div className="mx-auto flex w-full max-w-[80rem] flex-col gap-6 px-4 py-6 lg:flex-row lg:px-6 lg:py-8">
      <Sidebar title="Moderation" items={items} />
      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  )
}
