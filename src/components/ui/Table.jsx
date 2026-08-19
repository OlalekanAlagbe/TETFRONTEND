import { cx } from '../../utils/cx'

/**
 * Table — a real <table> with the design system's rules applied.
 *
 * Used by every "desk job" surface (editorial queue, moderation queue, user
 * admin). Exported as four thin pieces rather than one component that takes a
 * `columns` config, because a config-driven table is exactly the kind of
 * abstraction that costs more to read than the markup it replaces.
 *
 *   <Table>
 *     <thead><Tr><Th>Title</Th></Tr></thead>
 *     <tbody><Tr selected><Td>…</Td></Tr></tbody>
 *   </Table>
 *
 * The wrapper scrolls horizontally on narrow screens so a wide table never
 * forces the whole page sideways.
 */
export default function Table({ className, children, ...props }) {
  return (
    <div className="w-full overflow-x-auto">
      <table
        className={cx('w-full border-collapse font-sans text-ui-base', className)}
        {...props}
      >
        {children}
      </table>
    </div>
  )
}

export function Th({ className, children, ...props }) {
  return (
    <th
      className={cx(
        'border-b-md border-border-strong px-4 py-3 text-left',
        'font-sans text-ui-sm font-semibold text-ink-secondary',
        className
      )}
      {...props}
    >
      {children}
    </th>
  )
}

export function Td({ className, children, ...props }) {
  return (
    <td className={cx('border-b border-border px-4 py-3 align-middle', className)} {...props}>
      {children}
    </td>
  )
}

export function Tr({ selected = false, hoverable = false, className, children, ...props }) {
  return (
    <tr
      className={cx(
        selected && '[&>td]:bg-accent-tint',
        hoverable && 'hover:[&>td]:bg-ink-tint',
        className
      )}
      {...props}
    >
      {children}
    </tr>
  )
}
