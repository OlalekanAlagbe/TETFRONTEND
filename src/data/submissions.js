/**
 * Everything moving through the editorial workflow: drafts, submissions,
 * scheduled and published pieces.
 *
 * The six statuses are exactly the ones StatusPill renders, which is not a
 * coincidence — the design's pill vocabulary IS the state machine:
 *
 *   draft ──submit──> review ──approve──> scheduled ──(date)──> published
 *     ^                  │                                          │
 *     └──withdraw────────┤                                          │
 *     └──request changes─┘                                    archived
 *
 * Module 5 (authoring) drives the left half, Module 6 (editorial) the right.
 * Both read this same store through WorkflowContext, so a piece David submits
 * appears in Rebecca's queue without anything being copied between them.
 *
 * `body` is one string with blank-line-separated paragraphs rather than the
 * block array used by published articles — that's what a writer actually types.
 * Turning it into blocks is the publish step's job.
 */
export const submissions = [
  {
    id: 'sub-1',
    title: 'On Preaching to Yourself Before You Preach to Others',
    dek: 'The sermon you most need to hear is the one you have not yet believed.',
    author: 'david-chen',
    type: 'Article',
    topic: 'Christian Living',
    status: 'draft',
    updatedAt: '2026-08-17T07:10:00',
    submittedAt: null,
    scheduledFor: null,
    scriptureRefs: [{ book: 'Psalms', chapter: 42, reference: 'Psalm 42:11', role: 'primary' }],
    review: null,
    body: `Martyn Lloyd-Jones asked why we let ourselves talk to us instead of talking to ourselves. The distinction sounds like a word game until you notice which one you did this morning.

The psalmist does both in the space of three verses. He listens to himself long enough to name what is wrong, and then he turns and addresses his own soul directly, in the second person, as though it were someone else in the room.

That turn is the whole discipline. Not the suppression of the complaint, and not the indulgence of it, but the decision about who gets the last word.`,
  },
  {
    id: 'sub-2',
    title: 'Marriage as a Long Obedience',
    dek: '',
    author: 'david-chen',
    type: 'Article',
    topic: '',
    status: 'draft',
    updatedAt: '2026-08-16T16:40:00',
    submittedAt: null,
    scheduledFor: null,
    scriptureRefs: [],
    review: null,
    body: `Most marriage advice assumes the problem is a shortage of feeling. Very little of it assumes the problem is a shortage of stamina.

(Unfinished — needs the section on ordinary Tuesdays.)`,
  },
  {
    id: 'sub-3',
    title: 'The Friends Who Would Not Stop Talking',
    dek: "Job's comforters are the most quoted bad advice in Scripture, and we keep giving it.",
    author: 'david-chen',
    type: 'Article',
    topic: 'Suffering',
    status: 'review',
    // Submitted 4 days before TODAY, so it breaches the 3-day review commitment
    // and the queue's overdue highlight has something to highlight.
    updatedAt: '2026-08-13T11:00:00',
    submittedAt: '2026-08-13T11:00:00',
    scheduledFor: null,
    scriptureRefs: [{ book: 'Job', chapter: 1, reference: 'Job 1:20', role: 'cites' }],
    review: null,
    body: `Thirty-four chapters of confident counsel, and God's verdict on all of it arrives in a single sentence: you have not spoken of me what is right.

It is worth sitting with how much of what Job's friends say is technically true. God is just. Sin has consequences. The universe is morally ordered. Every one of those sentences would survive a doctrine exam.

They are still condemned, and the reason is not the content. It is that they said them to a man on an ash heap who had asked them for nothing but company.`,
  },
  {
    id: 'sub-4',
    title: 'Why the Psalmist Talks to Himself',
    dek: 'Psalm 42 is a man arguing with his own soul, and winning slowly.',
    author: 'david-chen',
    type: 'Article',
    topic: 'Prayer',
    status: 'changes',
    updatedAt: '2026-08-12T09:15:00',
    submittedAt: '2026-08-10T09:00:00',
    scheduledFor: null,
    scriptureRefs: [{ book: 'Psalms', chapter: 42, reference: 'Psalm 42:11', role: 'primary' }],
    review: {
      decidedBy: 'rebecca-hall',
      decidedAt: '2026-08-12T09:15:00',
      decision: 'changes',
      note: "Strong piece. Before this can be published: the Psalm 42 citation needs a translation noted, and paragraph 3 makes a claim about David's authorship that needs a source or softer phrasing.",
      comments: [
        {
          id: 'rc-1',
          by: 'rebecca-hall',
          on: 'Psalm 42:11',
          body: 'Which translation is this from?',
          resolved: false,
        },
        {
          id: 'rc-2',
          by: 'rebecca-hall',
          on: 'paragraph 3',
          body: 'Can you source the Davidic authorship claim?',
          resolved: false,
        },
      ],
    },
    body: `The psalm opens with thirst and closes with a command. In between, the writer does something almost nobody does out loud: he interrupts himself.

Why are you cast down, O my soul? It is a question addressed inward, and it expects an answer.

David wrote this from exile, which explains the geography of verse six — the land of Jordan, the peaks of Hermon.

The turn is not a mood lifting. It is a decision about which voice in the room is allowed to conclude.`,
  },
  {
    // The live article from Module 1's fixtures, as it appears on its author's
    // desk. Published work doesn't leave the dashboard — it's still theirs.
    id: 'sub-9',
    title: 'Reading Job Without Rushing to Answers',
    dek: 'The book never tells Job why. It tells him Who.',
    author: 'david-chen',
    type: 'Article',
    topic: 'Suffering',
    status: 'published',
    updatedAt: '2026-08-10T09:00:00',
    submittedAt: '2026-07-28T09:00:00',
    scheduledFor: null,
    publishedSlug: 'reading-job-without-rushing-to-answers',
    scriptureRefs: [{ book: 'Job', chapter: 1, reference: 'Job 1:20', role: 'primary' }],
    review: {
      decidedBy: 'rebecca-hall',
      decidedAt: '2026-08-02T11:00:00',
      decision: 'approved',
      note: 'Approved — this is the piece the suffering series needed.',
      comments: [],
    },
    body: `Job's friends spend thirty-four chapters trying to close a case that God Himself declines to close.`,
  },
  {
    id: 'sub-5',
    title: 'What the Empty Tomb Costs Us',
    dek: 'A risen Christ is not only a comfort. He is a claim, and claims have consequences.',
    author: 'rebecca-hall',
    type: 'Article',
    topic: 'Doctrine',
    status: 'published',
    updatedAt: '2026-08-14T10:00:00',
    submittedAt: '2026-08-09T10:00:00',
    scheduledFor: null,
    publishedSlug: 'what-the-empty-tomb-costs-us', // links to the live article
    scriptureRefs: [{ book: 'Mark', chapter: 16, reference: 'Mark 16:6', role: 'primary' }],
    review: {
      decidedBy: 'samuel-okoro',
      decidedAt: '2026-08-13T14:00:00',
      decision: 'approved',
      note: 'Publish as is.',
      comments: [],
    },
    body: `Mark's ending is famously abrupt. Fear and silence, and then — nothing.`,
  },
  {
    id: 'sub-6',
    title: 'Lament Is Not the Opposite of Faith',
    dek: 'A third of the Psalter complains. That is not a defect in the collection.',
    author: 'rebecca-hall',
    type: 'Article',
    topic: 'Suffering',
    status: 'scheduled',
    updatedAt: '2026-08-16T12:00:00',
    submittedAt: '2026-08-13T12:00:00',
    scheduledFor: '2026-08-24',
    scriptureRefs: [{ book: 'Psalms', chapter: 13, reference: 'Psalm 13:1', role: 'primary' }],
    review: {
      decidedBy: 'samuel-okoro',
      decidedAt: '2026-08-16T12:00:00',
      decision: 'approved',
      note: 'Approved. Scheduled for the 24th to follow the suffering series.',
      comments: [],
    },
    body: `The complaint psalms were not slipped past an editor. They were given to the congregation to sing.`,
  },
  {
    id: 'sub-7',
    title: 'Publishing on a 3G Budget',
    dek: 'Most readers are on a mid-range Android phone on a slow connection.',
    author: 'ruth-okafor',
    type: 'Article',
    topic: 'Craft',
    status: 'review',
    updatedAt: '2026-08-16T18:00:00',
    submittedAt: '2026-08-16T18:00:00',
    scheduledFor: null,
    scriptureRefs: [],
    review: null,
    body: `A page weight budget is a pastoral document. Every hundred kilobytes is a reader in Lagos deciding whether the article is worth the data.

The tempting move is to design for the newest phone in the room. The honest move is to design for the median phone in the country you publish into.`,
  },
  {
    id: 'sub-8',
    title: 'What Nicodemus Did Not Understand Yet',
    dek: 'He came at night, asked the wrong question, and was answered anyway.',
    author: 'tunde-bakare',
    type: 'Article',
    topic: 'Doctrine',
    status: 'archived',
    updatedAt: '2026-06-02T10:00:00',
    submittedAt: '2026-05-10T10:00:00',
    scheduledFor: null,
    publishedSlug: 'what-nicodemus-did-not-understand-yet',
    scriptureRefs: [{ book: 'John', chapter: 3, reference: 'John 3:3', role: 'primary' }],
    review: {
      decidedBy: 'rebecca-hall',
      decidedAt: '2026-05-15T10:00:00',
      decision: 'approved',
      note: 'Approved.',
      comments: [],
    },
    body: `Nicodemus arrives with a compliment and leaves with a category error corrected.`,
  },
]

/** A blank piece, ready to write into. */
export function emptySubmission(authorSlug) {
  const now = new Date().toISOString()
  return {
    id: `sub-${Date.now()}`,
    title: '',
    dek: '',
    author: authorSlug,
    type: 'Article',
    topic: '',
    status: 'draft',
    updatedAt: now,
    submittedAt: null,
    scheduledFor: null,
    scriptureRefs: [],
    review: null,
    assignedTo: null,
    history: [{ at: now, by: authorSlug, action: 'Draft created' }],
    body: '',
  }
}

/**
 * How long a submission may sit in the queue before it's flagged as overdue.
 * Three working days is the editorial commitment made to contributors — the
 * queue highlights breaches rather than quietly sorting them lower.
 */
export const REVIEW_SLA_DAYS = 3

/** The order the dashboard and the review queue both use. */
export const statusOrder = ['changes', 'draft', 'review', 'scheduled', 'published', 'archived']
