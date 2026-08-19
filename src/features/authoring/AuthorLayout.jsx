import { Outlet } from 'react-router-dom'
import Sidebar from '../../components/layout/Sidebar'
import { useAuth } from '../../context/AuthContext'
import { useWorkflow } from '../../context/WorkflowContext'

/**
 * The writing desk's frame.
 *
 * The counts in the nav are the point of this screen: a contributor's first
 * question every morning is "is anything waiting on me?", and "Changes
 * requested 1" answers it before they click anything.
 */
export default function AuthorLayout() {
  const { user } = useAuth()
  const { submissionsBy } = useWorkflow()

  const mine = submissionsBy(user.authorSlug)
  const count = (status) => mine.filter((item) => item.status === status).length

  // Status lives in the path, not a query string: NavLink decides "am I active?"
  // by pathname, so query-string filters would light up every item at once.
  const items = [
    { label: 'All work', to: '/write', end: true, count: mine.length },
    { label: 'Changes requested', to: '/write/changes', count: count('changes') },
    { label: 'Drafts', to: '/write/draft', count: count('draft') },
    { label: 'In review', to: '/write/review', count: count('review') },
    { label: 'Scheduled', to: '/write/scheduled', count: count('scheduled') },
    { label: 'Published', to: '/write/published', count: count('published') },
  ]

  return (
    <div className="mx-auto flex w-full max-w-[80rem] flex-col gap-6 px-4 py-6 lg:flex-row lg:px-6 lg:py-8">
      <Sidebar title="Writing desk" items={items} />
      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  )
}
