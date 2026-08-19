import { cx } from '../../utils/cx'

/**
 * AudioPlayer — the persistent player bar from SCR-PUB-19.
 *
 * mock: there is no audio element here. `status` and `progress` are props, and
 * Module 1 will drive them from React state with a setInterval that pretends
 * to be playback. A real implementation would own an <audio> element and read
 * currentTime/duration/buffered off it, plus the Media Session API so the
 * lock-screen controls work.
 *
 * status: 'paused' | 'playing' | 'buffering' | 'error'
 */

const icons = {
  paused: '▶',
  playing: '❚❚',
  buffering: '…',
  error: '!',
}

export default function AudioPlayer({
  title,
  subtitle,
  status = 'paused',
  progress = 0,
  onToggle,
  className,
}) {
  const isBuffering = status === 'buffering'
  const isError = status === 'error'

  return (
    <div
      className={cx(
        'flex items-center gap-4 border-t bg-surface px-4 py-3',
        isError ? 'border-t-danger' : 'border-t-border',
        className
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        disabled={isBuffering || isError}
        aria-label={status === 'playing' ? 'Pause' : 'Play'}
        className={cx(
          'inline-flex h-7 w-7 flex-none items-center justify-center rounded-full text-ui-sm',
          isBuffering || isError
            ? 'bg-ink-tint text-ink-secondary'
            : 'bg-accent text-accent-fill-text'
        )}
      >
        <span aria-hidden="true">{icons[status]}</span>
      </button>

      <div className="min-w-0 flex-1">
        <div className="truncate font-sans text-ui-base font-semibold text-ink">{title}</div>
        <div className={cx('font-sans text-ui-sm', isError ? 'text-danger' : 'text-ink-secondary')}>
          {subtitle}
        </div>
      </div>

      {/* Progress track. Hidden from screen readers — the time in `subtitle`
          already says the same thing in words. */}
      <div
        aria-hidden="true"
        className="relative hidden h-[4px] w-full flex-[2] overflow-hidden rounded-full bg-border sm:block"
      >
        <span
          className="absolute inset-y-0 left-0 block bg-accent"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </div>
  )
}
