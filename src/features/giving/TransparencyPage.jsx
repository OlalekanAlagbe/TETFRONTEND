import PageShell from '../../components/layout/PageShell'
import Button from '../../components/ui/Button'
import Table, { Th, Td, Tr } from '../../components/ui/Table'
import { formatMoney } from '../../data/giving'

/**
 * Financial transparency (SCR-GIV-09).
 *
 * mock: every figure below is invented. On a real site this page is generated
 * from audited accounts and is the single most load-bearing page in the giving
 * flow — a donor who can't see where the money goes has no reason to trust the
 * ask on the previous screen.
 */

const YEAR = 2025
const TOTAL = 48_600_000

const spending = [
  { label: 'Writers and editors', amount: 21_400_000, note: 'Commissions, staff editors, translation reviewers' },
  { label: 'Bible translation partners', amount: 12_100_000, note: 'Restricted gifts, passed through in full' },
  { label: 'Hosting and bandwidth', amount: 5_800_000, note: 'Serving 1.2m article reads, mostly on mobile data' },
  { label: 'Payment processing', amount: 2_900_000, note: 'Card and transfer fees, net of donor-covered fees' },
  { label: 'Administration', amount: 4_200_000, note: 'Accounting, audit, legal, insurance' },
  { label: 'Held in reserve', amount: 2_200_000, note: 'Roughly six weeks of running costs' },
]

export default function TransparencyPage() {
  return (
    <PageShell
      width="page"
      title="Where the money goes"
      lede={`Every naira given to GreatGod in ${YEAR}, and what it paid for.`}
      breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Give', to: '/give' }, { label: 'Transparency' }]}
    >
      <p className="mb-6 max-w-reading font-sans text-ui-base text-ink-secondary">
        GreatGod publishes its accounts because asking for money without showing what happens to it
        is not a reasonable thing to do. Restricted gifts — Bible translation, building — are passed
        to their designated use in full and never subsidise anything else.
      </p>

      <Table>
        <thead>
          <Tr>
            <Th>What it paid for</Th>
            <Th>Amount</Th>
            <Th>Share</Th>
          </Tr>
        </thead>
        <tbody>
          {spending.map((row) => (
            <Tr key={row.label}>
              <Td>
                <span className="block font-sans text-ui-base text-ink">{row.label}</span>
                <span className="block font-serif text-caption italic text-ink-secondary">
                  {row.note}
                </span>
              </Td>
              <Td>{formatMoney(row.amount, 'NGN')}</Td>
              <Td>{Math.round((row.amount / TOTAL) * 100)}%</Td>
            </Tr>
          ))}
          <Tr>
            <Td>
              <strong className="font-sans font-semibold text-ink">Total received</strong>
            </Td>
            <Td>
              <strong className="font-sans font-semibold text-ink">
                {formatMoney(TOTAL, 'NGN')}
              </strong>
            </Td>
            <Td>100%</Td>
          </Tr>
        </tbody>
      </Table>

      <p className="mt-5 font-serif text-caption italic text-ink-secondary">
        Prototype figures — invented for this build, not real accounts.
      </p>

      <div className="mt-6">
        <Button to="/give">Give to GreatGod</Button>
      </div>
    </PageShell>
  )
}
