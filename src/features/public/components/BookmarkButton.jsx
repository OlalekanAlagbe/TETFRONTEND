import { useNavigate } from 'react-router-dom'
import Button from '../../../components/ui/Button'
import { useAuth } from '../../../context/AuthContext'
import { useReader } from '../../../context/ReaderContext'

/**
 * Bookmark / Saved toggle, for any piece of content.
 *
 * Signed out, it doesn't hide — it sends you to log in and remembers where you
 * were, so you come back to the article you were reading and can save it. A
 * bookmark button that vanishes for guests teaches them nothing about why.
 *
 * The label states the current state ("Saved") rather than the action, and the
 * pressed state is announced with aria-pressed, because this is a toggle.
 */
export default function BookmarkButton({ item, size = 'sm' }) {
  const { signedIn } = useAuth()
  const { isBookmarked, toggleBookmark } = useReader()
  const navigate = useNavigate()

  const saved = isBookmarked(item.path)

  function handleClick() {
    if (!signedIn) {
      navigate('/login', { state: { from: item.path } })
      return
    }
    toggleBookmark(item)
  }

  return (
    <Button
      variant={saved ? 'primary' : 'secondary'}
      size={size}
      onClick={handleClick}
      aria-pressed={signedIn ? saved : undefined}
    >
      {saved ? 'Saved ✓' : 'Bookmark'}
    </Button>
  )
}
