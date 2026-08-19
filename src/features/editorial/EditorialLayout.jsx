import { Outlet } from 'react-router-dom'
import Sidebar from '../../components/layout/Sidebar'
import { useWorkflow } from '../../context/WorkflowContext'

/**
 * The editorial desk's frame.
 *
 * The review-queue count is the only number an editor needs on arrival, so it's
 * the only one in the nav.
 */
export default function EditorialLayout() {
  const { byStatus } = useWorkflow()

  const items = [
    { label: 'Dashboard', to: '/editorial', end: true },
    { label: 'Review queue', to: '/editorial/queue', count: byStatus('review').length },
    { label: 'Calendar', to: '/editorial/calendar' },
    { label: 'All content', to: '/editorial/content' },
  ]

  return (
    <div className="mx-auto flex w-full max-w-[80rem] flex-col gap-6 px-4 py-6 lg:flex-row lg:px-6 lg:py-8">
      <Sidebar title="Editorial" items={items} />
      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  )
}
