# GreatGod — build progress

Status of the module-by-module build described in `claude-code-react-prompt.md`.

| # | Module | Status | Routes |
|---|---|---|---|
| 0 | Foundation — tokens, Tailwind config, UI library, layout, routing, dark mode | ✅ Done | `/styleguide` |
| 1 | Public reading | ✅ Done | `/`, `/articles`, `/devotionals`, `/sermons`, `/podcasts`, `/scripture`, `/search`, `/authors/:slug` |
| 2 | Authentication | ✅ Done | `/login`, `/login/two-factor`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email` |
| 3 | Reader account | ✅ Done | `/account`, `/bookmarks`, `/history`, `/plans`, `/plans/:plan/:day`, `/profile`, `/preferences`, `/notifications` |
| 4 | Giving | ✅ Done | `/give`, `/give/transparency`, `/account/donations` |
| 5 | Authoring | ✅ Done | `/write`, `/write/:status`, `/write/edit/:id` |
| 6 | Editorial | ✅ Done | `/editorial`, `/queue`, `/review/:id`, `/calendar`, `/content` |
| 7 | Moderation | ✅ Done | `/moderation`, `/comment/:id`, `/reports`, `/bans`, `/rejected`, `/settings` |
| 8 | Administration | ✅ Done | `/admin`, `/users`, `/users/:id`, `/audit`, `/settings` |
| 9 | Polish pass — global states | ✅ Done | route-level + `PrototypePanel` |

**All nine modules complete.**

Routes for unbuilt modules already exist and render a placeholder, so navigation
works end to end from Module 0 onward.

## Module 0 — what shipped

**Config**
- `tailwind.config.js` — the design tokens as Tailwind theme values (see the
  comment at the top of the file for how the mapping works).
- `src/styles/index.css` — the token custom properties, light and dark, copied
  from `design-reference/tokens.css`.

**Shared components** (`src/components/ui/`)
Button · Input · Select · Checkbox · Radio · Card · Badge · StatusPill · Toast ·
Notice · Modal · Table · Pagination · Tabs · Breadcrumb · AudioPlayer · Avatar ·
ScriptureRef (+ ScriptureBlock)

**Layout** (`src/components/layout/`)
PublicLayout · TopBar · Sidebar · PageShell · EmptyState · ErrorState ·
ThemeToggle · ModulePlaceholder

**Context** — `ThemeContext` (light/dark, remembered in localStorage).

**Not yet built, deliberately**
- `AuthContext` — Module 2 owns it.
- `src/data/*` fixtures — Module 1 creates them, so the first screens that need
  data define the shape.
- A toast provider — presentational `Toast` only, until a module needs to fire
  one from more than one place.

## Module 1 — what shipped

**Fixtures** (`src/data/`) — the shared world every later module reuses
`authors.js` (8 people) · `articles.js` (10) · `devotionals.js` (7, with
deliberate gaps) · `sermons.js` (3) · `podcasts.js` (2 series, 3 episodes) ·
`comments.js` · `scripture.js` (book list + licensed chapters) ·
`library.js` (normalises all four content types into one searchable list) ·
`appDate.js` (the app's fixed "today")

**Screens** (`src/features/public/`)
HomePage · ArticleListPage · ArticlePage · DevotionalPage ·
DevotionalArchivePage · AuthorPage · SearchPage · ScriptureIndexPage ·
ScriptureChapterPage · SermonListPage · SermonPage · PodcastListPage ·
PodcastSeriesPage · PodcastEpisodePage

**Shared parts** — ContentRow, ContentCard, ArticleBody, CommentThread,
RelatedContent, Skeletons; `PlayerContext` + `PlayerBar` for the persistent
audio player; `useMockFetch` for loading states.

**Screens deliberately not built** (out of the module's stated scope): books,
events, reading plans, newsletter flows, cookie banner, static pages, advanced
search, search-suggestion overlay.

## Module 2 — what shipped

**Session** — `context/AuthContext.jsx` (login with the three outcomes: signed
in / rejected / needs a second factor), `data/users.js` (7 accounts covering
every login state and all 5 roles), `components/layout/RequireAuth.jsx` (route
guard), `components/layout/AccountMenu.jsx` (role-aware top-bar menu).

**Screens** (`src/features/auth/`)
LoginPage · RegisterPage · TwoFactorPage · ForgotPasswordPage ·
ResetPasswordPage · VerifyEmailPage, all in `AuthShell`.

**Demo accounts** — listed on the login screen behind a "prototype only" label.
Not part of the design; added because a prototype nobody can log into is a
prototype nobody can review. First thing to delete if this ever became real.

| Role | Email | Password |
|---|---|---|
| Reader | grace@example.com | Reader2026! |
| Contributor | david@greatgod.org | Writer2026! |
| Editor (2FA) | rebecca@greatgod.org | Editor2026! |
| Moderator | ngozi@greatgod.org | Moderator2026! |
| Admin | samuel@greatgod.org | Admin2026! |
| Unverified | chidinma@example.com | Reader2026! |
| Locked out | emeka@example.com | Reader2026! |

2FA code: `123456`, or any backup code from `data/users.js`.

**Screens deliberately not built:** social login, re-authentication prompt,
account-locked landing page, new-device alert, active sessions list — all four
depend on infrastructure that doesn't exist in a frontend-only prototype
(OAuth providers, device fingerprints, a session store).

## Module 3 — what shipped

**Reader state** — `context/ReaderContext.jsx` holds bookmarks, reading
history, plan enrolments and preferences, persisted to localStorage per user
id. Empties on logout, because signing in as someone else must never show the
last reader's bookmarks.

**Screens** (`src/features/account/`)
AccountLayout (uses `Sidebar` from Module 0) · AccountOverviewPage ·
BookmarksPage (+ note editor) · ReadingHistoryPage · ReadingPlansPage ·
ReadingPlanDayPage · ProfilePage · ReadingPreferencesPage · NotificationsPage

**Reaching back into Module 1** — `BookmarkButton` and `useRecordRead` are now
on the article, devotional and sermon pages, so bookmarking and history are
driven by real reading, not by seeded data alone.

**Data** — `data/readingPlans.js` (3 plans; days unlock one at a time, which is
why only the reached days are written).

**Screens deliberately not built:** change email, bookmark-collection
management as its own screen (collections are edited inline on the bookmark
note instead), newsletter subscriptions, donations (Module 4 owns those),
giving statement, data export, delete account, notification centre, first-run
onboarding.

## Module 4 — what shipped

**The flow** (`src/features/giving/`) — `GivingPage` holds all five steps in one
route: AmountStep → DonorDetailsStep → PaymentMethodStep → ProcessingStep →
ResultStep, with `GivingSummary` alongside. Steps are internal state, not
separate URLs, so the back button can't re-enter a flow whose card was already
charged (SCR-GIV-07).

**Also** — `TransparencyPage` (SCR-GIV-09), `data/giving.js` (funds,
currencies, fee model, failure outcomes), and `DonationsPage` in the account
(SCR-ACC-14/15) with pause / resume / cancel.

**Failure modes** — six, each with its own copy, because "payment failed"
doesn't tell a donor whether they were charged: card declined, insufficient
funds, provider error, network error (may have gone through), bank timeout (may
still succeed — do not retry), and success.

**Bug found and fixed while testing:** `nextChargeDate` used
`setMonth(getMonth() + 1)`, so a monthly gift set up on 31 January promised its
next charge on 3 March. Now clamps to the last day of the target month; covered
by the smoke test including a leap year.

**Screens deliberately not built:** none from this surface — all nine giving
screens are represented, though the duplicate guard is a 5-minute window notice
rather than a full idempotency-key implementation.

## Module 5 — what shipped

**The workflow store** — `context/WorkflowContext.jsx` holds every draft and
submission plus the transitions between them. Module 5 drives
`submitForReview` / `withdraw`; Module 6 will drive `requestChanges` /
`approve` / `schedule` / `reject` against the same array, so a submitted piece
appears in the review queue with nothing copied between surfaces.

The six `StatusPill` statuses **are** the state machine:
`draft → review → scheduled → published`, with `withdraw` and `requestChanges`
returning to the left, and `archived` off the end.

**Screens** (`src/features/authoring/`)
AuthorLayout (sidebar with live counts) · AuthorDashboardPage (SCR-WRT-01, all
six status filters) · EditorPage (SCR-WRT-02) containing the Scripture tool
(03), unlinked-reference detection (04), live preview (06), version history
(08), the pre-submission checklist (10), submit (11), changes-requested view
(12) and withdraw (13).

**Rules** — `features/authoring/submissionRules.js`: the checklist (required vs
advisory), reference parsing/validation, and unlinked-reference detection. Kept
out of components because the checklist panel and the submit button need the
same answer.

**Bugs found and fixed while testing:** `chapterCount` only listed a dozen
books and defaulted to 1, so the Scripture tool rejected `1 Samuel 3:3` and
`Isaiah 52:13–53:12` as out of range. Full chapter table added; the fallback is
now permissive rather than restrictive, because wrongly rejecting a real
citation is worse than letting an odd one through. Also added David's published
Job article to the workflow store — his dashboard's Published tab was empty
while the article existed publicly.

**Screens deliberately not built:** media picker (no uploads exist), paste
sanitisation, contributor invitation, guidelines gate, first-use guidance,
content import, duplicate-as-draft, own-content analytics, editor lock/conflict
resolution (needs a server to arbitrate).

## Module 6 — what shipped

**Screens** (`src/features/editorial/`)
EditorialLayout · EditorialDashboardPage (SCR-EDT-01) · ReviewQueuePage
(SCR-EDT-02, with reviewer assignment from SCR-EDT-04) · ReviewDetailPage
(SCR-EDT-03 + publish/schedule SCR-EDT-06 + unpublish SCR-EDT-10) ·
EditorialCalendarPage (SCR-EDT-08) · ContentListingPage (SCR-EDT-09) ·
AuditTrail (SCR-EDT-12).

**Rules** — `features/editorial/editorialRules.js`: SLA age, BR-013
self-review block, which decisions require a reason, future-date validation.

**The audit trail is complete by construction.** Every mutation in
`WorkflowContext` goes through one `patch` function that appends the history
entry, so there is no second code path that could move a piece without
recording it.

**Two rules enforced, not just displayed:**
- **BR-013** — an editor cannot review their own submission. The decision panel
  is replaced by the reason, so there's nothing to click and nothing to misread.
- **A reason is required** for "request changes" and "reject", never for
  approve — the author has nothing to act on when the answer is yes.

**Bug found while testing:** nothing in the seeded queue was old enough to
breach the 3-day review SLA, so the overdue highlight could never appear. The
smoke test now asserts the queue contains both an overdue and a fresh item, so
the state stays demonstrable.

**Screens deliberately not built** (22 of 32 — this surface is the largest in
the map and most of it is adjacent tooling rather than the review flow):
doctrinal review step, scheduled-publication failure alert, revision flow,
taxonomy management/merge/health, topic hub curation, series management,
related-content pinning, search tuning, reading plan builder, plan performance,
newsletter composer/performance/segmentation, media library, image crop, SEO
panel, redirect map, broken-link report, editorial analytics,
most-referenced-passages report, devotional date-collision block.

## Module 7 — what shipped

**All 6 screens of this surface** (`src/features/moderation/`)
ModerationQueuePage (SCR-MOD-01) · CommentDetailPage (SCR-MOD-02) ·
ReportsQueuePage (SCR-MOD-03) · BansPage (SCR-MOD-04) · RejectedRecordPage
(SCR-MOD-05) · ModerationSettingsPage (SCR-MOD-06).

**Comments became shared state** — `context/CommentsContext.jsx` now holds
comments, reports and bans, and Module 1's `CommentThread` reads from it.
Approve in the queue and the comment appears under the article; reject and it
vanishes; report from the article and it drops out of the thread into the
queue. Same arrangement as `WorkflowContext`, same reason.

**This closed a Module 1 gap:** SCR-PUB-29's banned-user state now exists,
because there are real bans to be subject to.

**Decisions the screens make explicit**
- Rejection requires a reason; approval doesn't — the reason exists so the
  person on the other end knows what changed.
- Editing someone else's comment is behind a deliberate toggle, records who did
  it, and shows as edited on the public thread. A moderator quietly rewriting a
  comment and leaving it attributed is the worst version of this feature.
- Reporters are told the outcome is not theirs to know.
- Rejected comments are retained 90 days with the expiry shown per row — a
  retention policy nobody can see is indistinguishable from keeping everything.
- Ban duration defaults to nothing, not to Permanent.

## Module 8 — what shipped

Kept lean, as the brief asked: 5 screens out of this surface's 24.

AdminOverviewPage (SCR-ADM-01) · UsersPage (SCR-ADM-02) · UserDetailPage
(SCR-ADM-03) · AuditLogPage (SCR-ADM-08) · SettingsPage (feature flags
SCR-ADM-16 + maintenance mode SCR-ADM-17).

**The audit log is assembled, not stored** — `features/admin/auditLog.js` reads
the records each surface already keeps (workflow history, moderation
rejections and bans, admin actions) and merges them. A fourth list would drift
out of step with the three real ones. The page says plainly that a production
audit log is its own append-only store, written in the same transaction as the
change it describes.

**Bug found while testing:** the last-administrator safeguard could never fire.
Self-role-changes were blocked outright, and that check ran first — so the rule
protecting the site from losing its only admin was unreachable. Narrowing the
self rule (you may step down; you may not suspend yourself) put the real guard
back in play. Both blocks are now demonstrable on `/admin/users/u5`.

**Screens deliberately not built** (19 of 24): content-scoped permissions,
temporary role elevation, emergency takedown, recycle bin, site identity,
editable page content, workflow settings, Scripture provider, donation
settings, navigation layout, integration credentials, executive dashboard,
donation reconciliation, refunds, suspicious transactions, notification
delivery log, storage report, localisation. Almost all are configuration forms
whose values nothing in a frontend-only prototype could read — they'd be
pictures of forms.

## Module 9 — what shipped

**All 11 global states, as behaviour rather than frames.** Handled once in
`PublicLayout` and `GlobalStates.jsx`, because each replaces or wraps the whole
page — fourteen per-page copies would mean fourteen chances to get it wrong.

| State | How it's real now |
|---|---|
| GS-01 loading | `useMockFetch` + skeletons, since Module 1 |
| GS-02 offline | Listens to the browser's real `offline` event — turn off wi-fi and the banner appears. Content still renders, which is exactly the "cached copy" the design describes |
| GS-03 slow network | Sets a 3s fetch delay, so every skeleton in the app visibly lingers |
| GS-04 server error | Route-level 500 **plus** an `ErrorBoundary` catching render crashes |
| GS-05 404 | Unknown routes, missing records, and now unknown statuses |
| GS-06 403 | `RequireAuth` with roles, since Module 2 |
| GS-07 session expired | 20-minute idle timer in `AuthContext` → modal, since a session that can publish or ban shouldn't sit unattended |
| GS-08 maintenance | The admin toggle now serves a real holding page; administrators bypass it |
| GS-09 reduced motion | `prefers-reduced-motion` in the base stylesheet |
| GS-10 200% zoom | rem-based scale throughout + the text-size preference |
| GS-11 dark theme | `ThemeContext`, since Module 0 |

**`PrototypePanel`** (bottom-right) makes the failure states reachable in a
demo. It changes the app's real conditions rather than rendering pictures of
states. First thing to delete before this becomes a real site.

**Bug found and fixed:** `/write/nonsense` crashed — an unknown status was
looked up in the label table and `.toLowerCase()` called on `undefined`. Now a
404 with a message naming the valid statuses.

**Also cleaned up:** deleted `ModulePlaceholder` (every module is built), and
documented the provider order in `main.jsx` — eight providers deep, with three
load-bearing positions that aren't obvious.

## Verification

Every module has a smoke suite over its pure logic (8 suites), and the final
sweep renders **every route as every role** — 492 renders, all clean.

Bugs these caught, that a build never would: the `nextChargeDate` month
overflow, the Scripture chapter table rejecting real citations, a review SLA
that could never be breached, an unreachable last-administrator guard, and the
`/write/:status` crash.

## Mocked behaviour so far

| What | How it's faked | What a real app would need |
|---|---|---|
| All data loading | `useMockFetch` — a 400ms `setTimeout` over local fixtures | `fetch()` / React Query against a real API |
| "Today" | Fixed at 17 Aug 2026 in `appDate.js` | `new Date()`, with content dated by the server |
| Audio playback | `PlayerContext` advances a counter on an interval | An `<audio>` element + Media Session API |
| Comments, reports, bans | `CommentsContext`, in memory, reseeded on reload | A database; moderation decisions stored with the comment |
| Ban enforcement | Checked in the browser before showing the comment form | Enforced server-side — a banned user who edits their own storage must still be unable to post |
| Spam auto-hold | A `heldReason` set in the fixture | A classifier or blocklist running on submission |
| Moderation mode setting | Screen only; every comment is pre-moderated regardless | The setting actually branching the comment path |
| Retention purge | Expiry date computed and displayed; nothing is ever deleted | A scheduled job that deletes at expiry |
| Admin user table | A separate copy from the one `AuthContext` logs against | One user store — though even in production a role change takes effect at next sign-in, since a session carries the permissions it was issued |
| Audit log | Assembled from each surface's own records | Its own append-only store, written in the same transaction as the change |
| Feature flags | Toggling writes to the audit log; nothing reads the flag | Every entry point to the feature checking it |
| Maintenance mode | State only; no holding page is served | A server-level switch, with admin bypass |
| Audit export | Button present, disabled | A signed CSV/JSON export |
| Scripture verse text | 4 chapters hardcoded; others show the licence notice | A licensed Bible API per translation |
| Bookmarks, history, plans, preferences | localStorage per user id (`ReaderContext`) | PUT each change to an API; the context becomes a cache of the server's answer |
| Grace's starting bookmarks/history/plans | Seeded in `seedFor()` so the account screens aren't all empty | Real activity from a real account |
| Profile save, photo upload | Save updates local state; upload is disabled and says so | `PATCH /api/me`; object storage for the image |
| Email change | Read-only field | Re-verification flow (SCR-ACC-03) |
| **Payments** | **No processor, no card field. Outcome picked from a dropdown before submitting.** | **Processor's hosted fields in an iframe (Paystack/Stripe Elements) so card numbers never touch this origin; charge confirmed by a server-side webhook, never by the browser** |
| Amounts | Plain JS numbers | Integer minor units (kobo/cents) — never floats for money |
| Duplicate-charge guard | Notice if a gift completed in the last 5 minutes | Idempotency key per attempt, enforced server-side |
| Recurring gifts | Status flipped in local state | Processor subscription + webhook-driven state |
| Receipts, giving statements | Nothing is sent or generated | Transactional email; PDF statement per tax year |
| Transparency figures | Invented, labelled as such on the page | Generated from audited accounts |
| Submissions store | In memory for the session (`WorkflowContext`), reseeded on reload | A database with an audit trail per transition, enforced server-side |
| Autosave | `setTimeout` after typing stops, then into the store | `PUT /api/drafts/:id`, with a lock so two people can't edit one piece |
| Save failure | "Make autosave fail" checkbox in the editor | A real failed request — the recovery copy is the part that matters |
| Version history | Snapshots of this session's autosaves, lost on reload | Server-side revisions with diff and restore |
| Publishing | `approve` flips a status; the public article list is a separate fixture | One content store feeding both the workflow and the public site |
| Scheduled publishing | Status flips to `scheduled` with a date; nothing ever fires | A job runner that publishes at the appointed time, with the failure/retry alert (SCR-EDT-07) |
| Timezone on scheduling | One fixed zone (WAT), the control is disabled | Store UTC, render in the editor's zone — otherwise publishing lands an hour out twice a year |
| Review SLA | 3 days, measured against the app's fixed TODAY | Working-day arithmetic against real submission timestamps |
| BR-013 self-review block | Enforced in the client | Enforced server-side too — a client check is a courtesy, not a control |
| Related content | Same-topic + shared-book heuristic | A real recommender over reading history |
| Downloads, subscribe links, video | Buttons with no target | Real files, feed URLs, and a click-to-load embed |
| Modal focus management | Escape-to-close, focus on open, scroll lock | A real focus trap (tab escapes the dialog) |
| **Passwords** | **Plaintext in `data/users.js`, compared in the browser** | **POST to an API; server compares an Argon2/bcrypt hash. A password must never reach the client.** |
| Session | A user id in local/sessionStorage | An httpOnly session cookie or short-lived token + refresh |
| Route guards (`RequireAuth`) | Client-side check on client-side state | Server-side authorisation on every request — the client guard is UX only |
| Lockout after 5 attempts | Counted in React state; a refresh resets it | Server-side counter, per account and per IP |
| 2FA | Accepts one constant code (`123456`) | TOTP verified server-side against a shared secret + time window |
| Breached-password check | 5-item hardcoded list | Have I Been Pwned k-anonymity range API |
| Reset / verification links | `?token=expired\|used\|bad` in the query string | Signed, single-use, time-limited tokens the server validates |
| Emails (verify, reset, resend) | Nothing is sent; a button links to the "clicked" state | A transactional email service |
