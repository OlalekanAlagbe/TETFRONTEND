import Button from '../ui/Button'
import { cx } from '../../utils/cx'

/**
 * ErrorState — the full-page 404 / 403 / 500 treatment from 09-global-states.html.
 *
 * The copy rules from the brief are baked into the defaults: say what happened,
 * say whether it's the reader's fault ("This isn't you"), and give one clear way
 * forward. Module 9 wires these to real routes and permission checks.
 */

const presets = {
  404: {
    title: "This page doesn't exist",
    message: 'It may have been moved or retired. Try searching, or head back to the homepage.',
  },
  403: {
    title: "You don't have access to this page",
    message:
      'This area is limited to Editors and above. If you think this is a mistake, contact your administrator.',
  },
  500: {
    title: 'Something broke on our end',
    message: "This isn't you — our server hit an error. We've been notified automatically.",
  },
}

export default function ErrorState({ code = 500, title, message, action, className }) {
  const preset = presets[code] || presets[500]

  return (
    <div className={cx('px-6 py-9 text-center', className)}>
      <div className="font-serif text-[3rem] font-bold leading-none text-border-strong">{code}</div>
      <h1 className="mb-2 mt-3 font-serif text-h3 text-ink lg:text-h3-lg">{title || preset.title}</h1>
      <p className="mx-auto max-w-reading font-sans text-ui-base text-ink-secondary">
        {message || preset.message}
      </p>
      <div className="mt-5 flex justify-center">
        {action || <Button to="/">Go to homepage</Button>}
      </div>
    </div>
  )
}
