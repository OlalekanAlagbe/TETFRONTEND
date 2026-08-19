import { cx } from '../../utils/cx'

/**
 * Avatar — a person's picture, or their initials when there isn't one.
 *
 * Initials are derived from the name rather than stored, so every fixture that
 * has a name gets a usable avatar for free.
 */

const sizes = {
  sm: 'h-[1.75rem] w-[1.75rem] text-ui-xs',
  md: 'h-7 w-7 text-ui-sm', // 2.5rem
  lg: 'h-9 w-9 text-ui-lg', // 4rem
}

export default function Avatar({ name = '', src, size = 'md', className }) {
  return (
    <span
      className={cx(
        'inline-flex flex-none items-center justify-center overflow-hidden rounded-full',
        'bg-accent-tint font-sans font-semibold text-accent',
        sizes[size],
        className
      )}
    >
      {src ? (
        <img src={src} alt="" className="h-full w-full object-cover" />
      ) : (
        <span aria-hidden="true">{initials(name)}</span>
      )}
    </span>
  )
}

/** 'Samuel Okoro' -> 'SO'. First and last word only, so long names stay two letters. */
function initials(name) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return '?'
  if (words.length === 1) return words[0][0].toUpperCase()
  return (words[0][0] + words[words.length - 1][0]).toUpperCase()
}
