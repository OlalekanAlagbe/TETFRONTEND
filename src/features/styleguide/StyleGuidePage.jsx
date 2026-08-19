import { useState } from 'react'
import PageShell from '../../components/layout/PageShell'
import EmptyState from '../../components/layout/EmptyState'
import ErrorState from '../../components/layout/ErrorState'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Checkbox from '../../components/ui/Checkbox'
import Radio from '../../components/ui/Radio'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import StatusPill from '../../components/ui/StatusPill'
import Toast from '../../components/ui/Toast'
import Notice from '../../components/ui/Notice'
import Modal from '../../components/ui/Modal'
import Table, { Th, Td, Tr } from '../../components/ui/Table'
import Pagination from '../../components/ui/Pagination'
import Tabs from '../../components/ui/Tabs'
import AudioPlayer from '../../components/ui/AudioPlayer'
import Avatar from '../../components/ui/Avatar'
import ScriptureRef, { ScriptureBlock } from '../../components/ui/ScriptureRef'

/**
 * The React answer to design-reference/components.html: every shared component,
 * in its real states, on one page.
 *
 * It exists so the library can be checked against the design spec in a browser —
 * side by side with components.html — and so later modules can be built from
 * components that are known to be right. It isn't part of the product; it's the
 * bench the product is assembled on.
 */
export default function StyleGuidePage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [tab, setTab] = useState('drafts')
  const [checked, setChecked] = useState(true)
  const [method, setMethod] = useState('card')
  const [audioStatus, setAudioStatus] = useState('paused')

  return (
    <PageShell
      width="wide"
      title="Component library"
      lede="Every shared component, in every state that changes behaviour. Toggle the theme in the top bar to check both palettes."
    >
      <Section title="Scripture reference" note="The signature element. Nothing else uses the rubric colour.">
        <div className="flex flex-wrap items-center gap-6">
          <ScriptureRef reference="Romans 8:28" />
          <ScriptureRef reference="Psalm 23:1" translation="NIV" />
          <ScriptureRef reference="Isaiah 52:13–53:12" />
          <ScriptureRef reference="Lamentations 3:22–23" to="/scripture" />
        </div>
        <ScriptureBlock reference="1 Thessalonians 4:13" translation="ESV">
          "For we do not want you to be uninformed, brothers, about those who are asleep, that you
          may not grieve as others do who have no hope."
        </ScriptureBlock>
      </Section>

      <Section title="Type" note="Serif for what you read, sans for what you operate. One rule, no exceptions.">
        <h1 className="font-serif text-h1 text-ink lg:text-h1-lg">
          Why the Resurrection Changes How We Grieve
        </h1>
        <p className="mt-3 font-serif text-lede text-ink-secondary lg:text-lede-lg">
          Grief without hope and grief with hope are not different in degree. They are different in
          kind.
        </p>
        <div className="prose-reading mt-4">
          <p>
            Paul does not tell the Thessalonians not to grieve. He tells them not to grieve{' '}
            <em>as others do who have no hope</em> — a distinction that changes everything about the
            shape of Christian mourning.
          </p>
        </div>
        <p className="mt-4 font-serif text-caption italic text-ink-secondary">
          Photograph: Chinedu Okafor, used by permission.
        </p>
      </Section>

      <Section title="Button">
        <div className="flex flex-wrap items-center gap-4">
          <Button>Publish</Button>
          <Button variant="secondary">Save draft</Button>
          <Button variant="tertiary">Cancel</Button>
          <Button variant="destructive">Delete account</Button>
          <Button size="sm">Bookmark</Button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <Button loading>Publish</Button>
          <Button disabled>Publish</Button>
          <Button error>Publish</Button>
          <Button to="/">Link that looks like a button</Button>
        </div>
      </Section>

      <Section title="Input, select, checkbox, radio" note="Errors are always text. Never colour alone.">
        <div className="flex flex-wrap gap-5">
          <Input label="Email" placeholder="you@example.com" />
          <Input label="Email" defaultValue="grace.adeyemi@gmail.com" valid />
          <Input
            label="Email"
            defaultValue="grace.adeyemi@"
            error="Enter a complete email address, like name@example.com."
          />
          <Input label="Email" defaultValue="grace.adeyemi@gmail.com" disabled />
          <Select
            label="Translation"
            options={['English Standard Version', 'New International Version']}
          />
        </div>
        <div className="mt-5 flex flex-col gap-3">
          <Checkbox
            label="Email me new devotionals"
            checked={checked}
            onChange={(event) => setChecked(event.target.checked)}
          />
          <Checkbox label="Select all on this page" indeterminate readOnly checked={false} />
          <Checkbox label="Transactional emails (required)" checked disabled readOnly />
          <Radio
            name="styleguide-method"
            label="Card"
            checked={method === 'card'}
            onChange={() => setMethod('card')}
          />
          <Radio
            name="styleguide-method"
            label="Bank transfer"
            checked={method === 'transfer'}
            onChange={() => setMethod('transfer')}
          />
        </div>
      </Section>

      <Section title="Card, badge, status pill">
        <div className="flex flex-wrap gap-4">
          <Card className="w-[16rem]">
            <Badge tone="accent">Devotional</Badge>
            <h3 className="mt-3 font-serif text-h4 text-ink">Mercy That Outruns Morning</h3>
            <p className="mt-2 font-serif text-caption italic text-ink-secondary">
              by Pastor Samuel Okoro · 4 min read
            </p>
          </Card>
          <Card to="/styleguide" className="w-[16rem]">
            <Badge tone="accent">Devotional</Badge>
            <h3 className="mt-3 font-serif text-h4 text-ink">Clickable card (hover me)</h3>
            <p className="mt-2 font-serif text-caption italic text-ink-secondary">
              by Pastor Samuel Okoro · 4 min read
            </p>
          </Card>
          <Card selected className="w-[16rem]">
            <Badge tone="accent">Devotional</Badge>
            <h3 className="mt-3 font-serif text-h4 text-ink">Selected</h3>
            <p className="mt-2 font-serif text-caption italic text-ink-secondary">
              by Pastor Samuel Okoro · 4 min read
            </p>
          </Card>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Badge>Neutral</Badge>
          <Badge tone="accent">Featured</Badge>
          <Badge tone="success">New</Badge>
          <Badge tone="warning">Ending soon</Badge>
          <Badge tone="danger">Archived</Badge>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <StatusPill status="draft" />
          <StatusPill status="review" />
          <StatusPill status="changes" />
          <StatusPill status="scheduled" />
          <StatusPill status="published" />
          <StatusPill status="archived" />
        </div>
      </Section>

      <Section title="Toast and notice" note="A toast reports what you did. A notice describes where you are.">
        <div className="flex flex-wrap gap-4">
          <Toast tone="success" title="Bookmark saved">
            Added to "Sermon prep" collection.
          </Toast>
          <Toast tone="error" title="Payment failed" onClose={() => {}}>
            Your card was declined. No amount was charged.
          </Toast>
        </div>
        <div className="mt-4 flex max-w-[32rem] flex-col gap-3">
          <Notice tone="info" title="No devotional scheduled today">
            Today's reading will be published shortly — check back this afternoon.
          </Notice>
          <Notice tone="warning" title="You're offline">
            Showing content saved for offline reading. New articles and comments won't load until
            you're back online.
          </Notice>
        </div>
      </Section>

      <Section title="Modal">
        <Button variant="destructive" onClick={() => setModalOpen(true)}>
          Cancel recurring donation
        </Button>
        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Cancel recurring donation?"
          destructive
          actions={
            <>
              <Button variant="tertiary" onClick={() => setModalOpen(false)}>
                Keep giving
              </Button>
              <Button variant="destructive" onClick={() => setModalOpen(false)}>
                Cancel donation
              </Button>
            </>
          }
        >
          Your ₦5,000 monthly gift to the General Fund will stop after this month's charge. You can
          restart it any time.
        </Modal>
      </Section>

      <Section title="Table, tabs, pagination">
        <Tabs
          items={[
            { id: 'drafts', label: 'Drafts' },
            { id: 'review', label: 'In review' },
            { id: 'published', label: 'Published' },
            { id: 'archived', label: 'Archived', disabled: true },
          ]}
          active={tab}
          onChange={setTab}
          className="mb-5"
        />
        <Table>
          <thead>
            <Tr>
              <Th>Title</Th>
              <Th>Author</Th>
              <Th>Status</Th>
            </Tr>
          </thead>
          <tbody>
            <Tr hoverable>
              <Td>Mercy That Outruns Morning</Td>
              <Td>Samuel Okoro</Td>
              <Td>
                <StatusPill status="published" />
              </Td>
            </Tr>
            <Tr hoverable>
              <Td>What the Empty Tomb Costs Us</Td>
              <Td>Rebecca Hall</Td>
              <Td>
                <StatusPill status="review" />
              </Td>
            </Tr>
            <Tr selected>
              <Td>Reading Job Without Rushing to Answers</Td>
              <Td>David Chen</Td>
              <Td>
                <StatusPill status="changes" />
              </Td>
            </Tr>
          </tbody>
        </Table>
        <Pagination page={page} pageCount={12} onChange={setPage} className="mt-5" />
      </Section>

      <Section title="Audio player" note="mock: no audio element yet — the play button just flips the state.">
        <div className="flex flex-col gap-4">
          <AudioPlayer
            title="Suffering Well — Episode 14"
            subtitle={audioStatus === 'playing' ? '12:04 / 34:20' : 'Paused · 12:04 / 34:20'}
            status={audioStatus}
            progress={35}
            onToggle={() => setAudioStatus(audioStatus === 'playing' ? 'paused' : 'playing')}
          />
          <AudioPlayer
            title="Suffering Well — Episode 14"
            subtitle="Buffering…"
            status="buffering"
            progress={60}
          />
          <AudioPlayer
            title="Suffering Well — Episode 14"
            subtitle="Couldn't load audio. Check your connection and try again."
            status="error"
          />
        </div>
      </Section>

      <Section title="Avatar">
        <div className="flex items-center gap-4">
          <Avatar name="Grace Adeyemi" size="sm" />
          <Avatar name="Samuel Okoro" size="md" />
          <Avatar name="Rebecca Hall" size="lg" />
        </div>
      </Section>

      <Section title="Empty and error states">
        <EmptyState
          title="No bookmarks yet"
          action={<Button to="/articles">Browse articles</Button>}
        >
          Articles you bookmark will appear here so you can come back to them.
        </EmptyState>
        <div className="mt-5 rounded-md border border-border bg-surface">
          <ErrorState code={404} />
        </div>
      </Section>
    </PageShell>
  )
}

/** Local to this page — one labelled block per component. */
function Section({ title, note, children }) {
  return (
    <section className="mb-9 border-t border-border pt-6">
      <h2 className="font-serif text-h3 text-ink lg:text-h3-lg">{title}</h2>
      {note && <p className="mb-5 mt-2 font-sans text-ui-base text-ink-secondary">{note}</p>}
      <div className={note ? '' : 'mt-5'}>{children}</div>
    </section>
  )
}
