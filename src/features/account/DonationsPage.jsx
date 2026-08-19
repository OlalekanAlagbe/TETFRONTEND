import { useState } from 'react'
import EmptyState from '../../components/layout/EmptyState'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Card from '../../components/ui/Card'
import Modal from '../../components/ui/Modal'
import Notice from '../../components/ui/Notice'
import Toast from '../../components/ui/Toast'
import { useReader } from '../../context/ReaderContext'
import { formatMoney, getFund } from '../../data/giving'
import { formatDate } from '../../data/appDate'

/**
 * My donations (SCR-ACC-14) and manage recurring (SCR-ACC-15).
 *
 * States: none, one-off history, recurring active, recurring paused, cancelled.
 *
 * Cancelling uses the destructive confirmation from components.html — including
 * its copy, which is the right copy: it states exactly when the giving stops
 * ("after this month's charge") and that it can be restarted. A confirmation
 * that only says "are you sure?" makes the donor guess.
 */
export default function DonationsPage() {
  const { donations, updateDonation } = useReader()
  const [cancelling, setCancelling] = useState(null)
  const [toast, setToast] = useState(null)

  const recurring = donations.filter((donation) => donation.frequency === 'monthly')
  const oneOff = donations.filter((donation) => donation.frequency === 'once')

  function setStatus(donation, status, message) {
    updateDonation(donation.id, { status, ...(status === 'cancelled' ? { nextChargeOn: null } : {}) })
    setToast(message)
    setCancelling(null)
  }

  if (donations.length === 0) {
    return (
      <div>
        <h1 className="mb-6 font-serif text-h2 text-ink lg:text-h2-lg">Your giving</h1>
        <EmptyState title="No gifts yet" action={<Button to="/give">Give to GreatGod</Button>}>
          Gifts you make while signed in will be listed here with their receipts.
        </EmptyState>
      </div>
    )
  }

  return (
    <div>
      <h1 className="mb-5 font-serif text-h2 text-ink lg:text-h2-lg">Your giving</h1>

      {toast && (
        <Toast tone="success" title={toast} className="mb-5" onClose={() => setToast(null)} />
      )}

      {recurring.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 font-sans text-ui-md text-ink">Recurring gifts</h2>
          <ul className="flex flex-col gap-4">
            {recurring.map((donation) => (
              <li key={donation.id}>
                <Card>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <Badge
                        tone={
                          donation.status === 'active'
                            ? 'success'
                            : donation.status === 'paused'
                              ? 'warning'
                              : 'neutral'
                        }
                      >
                        {donation.status}
                      </Badge>
                      <p className="mt-3 font-serif text-h4 text-ink">
                        {formatMoney(donation.amount, donation.currency)} monthly
                      </p>
                      <p className="mt-1 font-serif text-caption italic text-ink-secondary">
                        {getFund(donation.fund)?.name} · started {formatDate(donation.createdAt.slice(0, 10))}
                      </p>
                      {donation.status === 'active' && donation.nextChargeOn && (
                        <p className="mt-2 font-sans text-ui-sm text-ink-secondary">
                          Next charge {formatDate(donation.nextChargeOn)}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {donation.status === 'active' && (
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => setStatus(donation, 'paused', 'Monthly gift paused')}
                        >
                          Pause
                        </Button>
                      )}
                      {donation.status === 'paused' && (
                        <Button
                          size="sm"
                          onClick={() => setStatus(donation, 'active', 'Monthly gift resumed')}
                        >
                          Resume
                        </Button>
                      )}
                      {donation.status !== 'cancelled' && (
                        <Button size="sm" variant="tertiary" onClick={() => setCancelling(donation)}>
                          Cancel
                        </Button>
                      )}
                    </div>
                  </div>

                  {donation.status === 'cancelled' && (
                    <Notice tone="info" title="This gift has been cancelled" className="mt-4">
                      Nothing further will be charged. You can start a new monthly gift any time.
                    </Notice>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        </section>
      )}

      {oneOff.length > 0 && (
        <section>
          <h2 className="mb-3 font-sans text-ui-md text-ink">One-time gifts</h2>
          <ul className="border-t border-border">
            {oneOff.map((donation) => (
              <li
                key={donation.id}
                className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border py-3"
              >
                <span className="font-serif text-h4 text-ink">
                  {formatMoney(donation.amount, donation.currency)}
                </span>
                <span className="font-sans text-ui-sm text-ink-secondary">
                  {getFund(donation.fund)?.name}
                  {donation.anonymous && ' · anonymous'}
                </span>
                <span className="font-serif text-caption italic text-ink-secondary">
                  {formatDate(donation.createdAt.slice(0, 10))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-6 font-sans text-ui-sm text-ink-secondary">
        {/* mock: no receipts or statements exist to download. */}
        Annual giving statements aren't available in this prototype. A real account would generate
        one per tax year.
      </p>

      <Modal
        open={cancelling !== null}
        onClose={() => setCancelling(null)}
        title="Cancel recurring donation?"
        destructive
        actions={
          <>
            <Button variant="tertiary" onClick={() => setCancelling(null)}>
              Keep giving
            </Button>
            <Button
              variant="destructive"
              onClick={() => setStatus(cancelling, 'cancelled', 'Monthly gift cancelled')}
            >
              Cancel donation
            </Button>
          </>
        }
      >
        {cancelling && (
          <>
            Your {formatMoney(cancelling.amount, cancelling.currency)} monthly gift to the{' '}
            {getFund(cancelling.fund)?.name} will stop after this month's charge. You can restart it
            any time.
          </>
        )}
      </Modal>
    </div>
  )
}
