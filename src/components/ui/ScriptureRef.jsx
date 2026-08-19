import { Link } from 'react-router-dom'
import { cx } from '../../utils/cx'

/**
 * ScriptureRef — the signature element of the whole system. See DESIGN-SYSTEM.md §5.
 *
 * Four decisions are load-bearing here, and none of them are decoration:
 *   - Set in the SANS, in small caps: it reads as a label, so it doesn't
 *     compete with the serif reading column it sits inside.
 *   - Coloured `rubric` — a muted oxblood, after the manuscript practice of
 *     rubrication. Nothing else in the app is allowed to use this colour.
 *   - Marked with a left rule, not an underline: Georgia's descenders collide
 *     with underlines, and underlines already mean "ordinary link" here.
 *   - On hover the rule THICKENS instead of the text changing colour, because
 *     a Scripture reference was never a generic link.
 *
 * Props:
 *   reference    'Romans 8:28'
 *   translation  'ESV' — set in normal caps at secondary weight
 *   to           optional route; without it this renders as a plain <span>
 *   bare         drop the left rule (used inside a block quote, where the
 *                quote itself already carries the rubric rule)
 */
export default function ScriptureRef({ reference, translation, to, bare = false, className }) {
  const classes = cx(
    'inline-flex items-baseline gap-2 font-sans text-ui-sm font-semibold no-underline',
    'text-rubric tracking-rubric [font-variant-caps:small-caps]',
    !bare && 'border-l-lg border-rubric pl-2 hover:border-l-[4px] hover:pl-[calc(0.5rem-2px)]',
    className
  )

  const content = (
    <>
      {reference}
      {translation && (
        <span className="font-normal normal-case tracking-normal text-ink-secondary [font-variant-caps:normal]">
          {translation}
        </span>
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    )
  }

  return <span className={classes}>{content}</span>
}

/**
 * ScriptureBlock — a full citation set apart from body prose. Serif, italic,
 * with the rubric rule down the left edge and the reference in its footer.
 */
export function ScriptureBlock({ children, reference, translation, className }) {
  return (
    <blockquote
      className={cx(
        'my-6 border-l-[3px] border-rubric py-2 pl-5',
        'font-serif text-quote italic leading-[1.4] text-ink lg:text-quote-lg',
        className
      )}
    >
      {children}
      {reference && (
        <footer className="mt-3">
          <ScriptureRef reference={reference} translation={translation} bare />
        </footer>
      )}
    </blockquote>
  )
}
