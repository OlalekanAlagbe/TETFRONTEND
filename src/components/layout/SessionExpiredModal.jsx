import { useNavigate } from 'react-router-dom'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { useAuth } from '../../context/AuthContext'

/**
 * GS-07 session expired.
 *
 * A modal rather than a redirect, and deliberately: someone who has been logged
 * out mid-task needs to be told what happened before the page changes under
 * them. Dismissing leaves them where they are, signed out — the public site
 * still works, and whatever needed a session will ask again.
 */
export default function SessionExpiredModal() {
  const { sessionExpired, dismissExpiry } = useAuth()
  const navigate = useNavigate()

  return (
    <Modal
      open={sessionExpired}
      onClose={dismissExpiry}
      title="Your session has expired"
      actions={
        <>
          <Button variant="tertiary" onClick={dismissExpiry}>
            Keep browsing
          </Button>
          <Button
            onClick={() => {
              dismissExpiry()
              navigate('/login')
            }}
          >
            Log in
          </Button>
        </>
      }
    >
      For your security, you've been signed out after a period of inactivity. Log in again to pick
      up where you left off.
    </Modal>
  )
}
