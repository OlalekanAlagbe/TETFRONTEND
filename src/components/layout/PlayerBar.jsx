import AudioPlayer from '../ui/AudioPlayer'
import { usePlayer } from '../../context/PlayerContext'
import { formatDuration } from '../../data/podcasts'

/**
 * The persistent player, docked to the bottom of every public page (SCR-PUB-19).
 *
 * It renders nothing until something is playing — that's the "hidden" state.
 * Because it lives in the layout and reads from PlayerContext, navigating
 * between routes doesn't interrupt playback.
 */
export default function PlayerBar() {
  const { track, status, position, toggle, close } = usePlayer()

  if (!track) return null

  const subtitle =
    status === 'buffering'
      ? 'Buffering…'
      : `${formatDuration(position)} / ${formatDuration(track.durationSeconds)} · ${track.subtitle}`

  return (
    <div className="sticky bottom-0 z-20 shadow-2">
      <AudioPlayer
        title={track.title}
        subtitle={subtitle}
        status={status}
        progress={(position / track.durationSeconds) * 100}
        onToggle={toggle}
      />
      <button
        type="button"
        onClick={close}
        aria-label="Close player"
        className="absolute right-2 top-2 font-sans text-ui-sm text-ink-secondary hover:text-ink"
      >
        ✕
      </button>
    </div>
  )
}
