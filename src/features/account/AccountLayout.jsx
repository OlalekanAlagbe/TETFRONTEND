import { Outlet } from 'react-router-dom'
import Sidebar from '../../components/layout/Sidebar'
import { useReader } from '../../context/ReaderContext'

/**
 * The account section's frame: a nav down the left on desktop, a scrolling row
 * of tabs on mobile (Sidebar handles both), and the chosen page beside it.
 *
 * The counts on the nav come from the reader's real state, so the numbers move
 * as you bookmark and read.
 */
export default function AccountLayout() {
  const { bookmarks, history, enrolments, donations } = useReader()

  const items = [
    { label: 'Overview', to: '/account', end: true },
    { label: 'Bookmarks', to: '/account/bookmarks', count: bookmarks.length },
    { label: 'Reading history', to: '/account/history', count: history.length },
    { label: 'Reading plans', to: '/account/plans', count: enrolments.length },
    { label: 'Your giving', to: '/account/donations', count: donations.length },
    { label: 'Profile', to: '/account/profile' },
    { label: 'Reading preferences', to: '/account/preferences' },
    { label: 'Notifications', to: '/account/notifications' },
  ]

  return (
    <div className="mx-auto flex w-full max-w-[80rem] flex-col gap-6 px-4 py-6 lg:flex-row lg:px-6 lg:py-8">
      <Sidebar title="Your account" items={items} />
      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  )
}
