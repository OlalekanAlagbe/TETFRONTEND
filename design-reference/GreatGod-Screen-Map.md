# Screen Map: Christian Publishing & Media Platform (GreatGod)

**Deliverable 02 of the Front-End Specification**
Source: Requirements Specification v1.0, 28 July 2026
Prepared by: Olalekan

---

## 1. Scope statement

This map covers the complete platform: all 33 functional modules, all releases (R1 to R4), and all nine roles defined in the RBAC model.

It is an inventory of **screens and screen states**, not a sitemap. A sitemap lists pages a user can navigate to. A screen map lists every distinct thing a user can be looking at, including states that have no URL of their own: empty results, permission denials, expired sessions, failed payments, offline conditions.

Screens marked **[P]** form the prototype spine (see Section 12).

---

## 2. How to read this map

**Screen ID format:** `SCR-<AREA>-NN`

| Area code | Surface | Primary roles |
|---|---|---|
| PUB | Public reading surface | Guest, all |
| ACC | Reader account | Reader and above |
| GIV | Giving and donations | Guest, Reader, Donor |
| AUTH | Authentication | All |
| WRT | Authoring and contribution | Contributor, Author |
| EDT | Editorial and review | Editor |
| MOD | Moderation | Moderator |
| ADM | Administration | Administrator, Super Admin |
| SYS | System and error states | All |

**State notation:** each screen lists its states. States are drawn from the Session 2 vocabulary: `loading`, `idle`, `empty`, `valid`, `invalid`, `submitting`, `success`, `failure`, `partial`, `denied`, `offline`.

---

## 3. Global states (apply to every screen)

These are not separate screens. They are conditions any screen can enter, and every frame in the prototype should be checked against them. Listing them once here avoids repeating eleven states on ninety screens.

| ID | Global state | Trigger | Requirement anchor |
|---|---|---|---|
| GS-01 | Loading / skeleton | Initial fetch in flight | NFR-PERF-001 |
| GS-02 | Offline | Connection lost | Persona 1, 3G context |
| GS-03 | Slow network (degraded) | TTFB exceeded | NFR-PERF-004 |
| GS-04 | Server error (500) | Backend failure | FR-CMS-011 |
| GS-05 | Not found (404) | Bad or retired URL | FR-CONT-002 |
| GS-06 | Permission denied (403) | Role lacks permission | FR-RBAC-002 |
| GS-07 | Session expired | Idle timeout | FR-CMS-010 |
| GS-08 | Maintenance mode | Admin toggle | FR-SET-009 |
| GS-09 | Reduced motion | OS preference | FR-ACC-009 |
| GS-10 | 200% text zoom | User preference | FR-ACC-005 |
| GS-11 | Dark theme | User preference | FR-USER-005 |

---

## 4. Public reading surface (PUB)

The largest surface by traffic. Persona 1 (Grace, Android on 3G) and Persona 2 (David) live here.

| ID | Screen | States | Anchors |
|---|---|---|---|
| SCR-PUB-01 **[P]** | Homepage | loading, idle, personalised (logged in), generic (guest), devotional slot filled, devotional slot missing | FR-DEV-002, FR-REC-005, FR-SET-006 |
| SCR-PUB-02 **[P]** | Article page | loading, idle, reading-in-progress, updated-label shown, archived label, comments enabled, comments disabled, print view | FR-ART-001 to 011, FR-CONT-009 |
| SCR-PUB-03 | Article page: series member | as above, plus series nav visible, first-in-series, last-in-series | FR-ART-008 |
| SCR-PUB-04 **[P]** | Daily devotional (today) | idle, no devotional scheduled for today, marked read, not marked read | FR-DEV-002, FR-DEV-006 |
| SCR-PUB-05 | Devotional archive (date browse) | idle, month with gaps, empty month, future date blocked | FR-DEV-003 |
| SCR-PUB-06 | Author profile page | idle, no published content yet, guest author (no account), deactivated author, filtered by format | FR-AUTHOR-001 to 007 |
| SCR-PUB-07 **[P]** | Search results | loading, results, zero results, filters applied, filters cleared, partial results (index lag), search timeout | FR-SRCH-009, 011, 015, 016 |
| SCR-PUB-08 | Advanced search | idle, invalid criteria combination, exclusion terms active | FR-SRCH-007 |
| SCR-PUB-09 | Search suggestions (overlay) | typing, no suggestions, suggestion selected | FR-SRCH-010 |
| SCR-PUB-10 | Category listing | idle, empty category, paginated, sorted | FR-TAX-005 |
| SCR-PUB-11 | Tag listing | idle, empty, merged-tag redirect notice | FR-TAX-005, 006 |
| SCR-PUB-12 | Topic hub | idle, curated items present, curation empty (fallback to auto) | FR-TAX-003 |
| SCR-PUB-13 | Series listing | idle, incomplete series, complete series | FR-TAX-004 |
| SCR-PUB-14 **[P]** | Scripture index: book list | idle | FR-SCR-006 |
| SCR-PUB-15 **[P]** | Scripture index: chapter view | idle, no content for passage, primary vs citing content distinguished | FR-SCR-006, 007 |
| SCR-PUB-16 | Scripture reference preview (hover/tap) | loading, loaded, licence restricted (no preview), provider unavailable | FR-SCR-004 |
| SCR-PUB-17 | Podcast series page | idle, no episodes yet, subscribed-links shown | FR-POD-001, 003 |
| SCR-PUB-18 | Podcast episode page | idle, playing, paused, resumed from position, transcript expanded, transcript unavailable, download permitted, download blocked | FR-POD-004 to 008 |
| SCR-PUB-19 | Persistent audio player (global) | hidden, playing, paused, buffering, error, minimised, speed control open | FR-POD-004, 006, 010 |
| SCR-PUB-20 | Sermon page | idle, audio only, video only, audio + video + transcript, manuscript download available, transcript timestamp-linked | FR-SER-001 to 006 |
| SCR-PUB-21 | Sermon archive | idle, filtered, zero results | FR-SER-004 |
| SCR-PUB-22 | Video page / embed | not yet loaded (click to load), loaded, provider blocked, captions on, captions missing, fallback to transcript | FR-VID-002, 003, 005 |
| SCR-PUB-23 | Book detail page | idle, downloads available, email requested before download, email skipped, external purchase link only | FR-BOOK-001 to 007 |
| SCR-PUB-24 | Book online reader | idle, chapter loading, format not readable online | FR-BOOK-003 |
| SCR-PUB-25 | Event page (upcoming) | idle, registration link present, registration closed | FR-EVT-001, 005 |
| SCR-PUB-26 | Event page (archived conference) | idle, sessions listed, sessions incomplete | FR-EVT-002, 003, 004 |
| SCR-PUB-27 | Reading plan catalogue | idle, empty catalogue, enrolled badge shown | FR-PLAN-010 |
| SCR-PUB-28 | Reading plan detail | idle, not enrolled, already enrolled, enrolment limit reached | FR-PLAN-004, 009 |
| SCR-PUB-29 | Comment thread (embedded) | disabled, empty, loaded, pending moderation notice, guest prompt, banned-user state, report dialog open | FR-COMM-001 to 012 |
| SCR-PUB-30 | Related content module | populated, insufficient related items, pinned override active | FR-REC-001, 002 |
| SCR-PUB-31 | Newsletter signup (inline) | idle, submitting, success (check your email), already subscribed, invalid address, suppressed address | FR-NEWS-001, 002, 015 |
| SCR-PUB-32 | Newsletter double opt-in confirmation | success, link expired, already confirmed | FR-NEWS-002 |
| SCR-PUB-33 | Newsletter preference centre (no login) | idle, saved, invalid token, unsubscribed-all | FR-NEWS-004, 005 |
| SCR-PUB-34 | Static page (about, guidelines, privacy, terms, permissions) | idle | FR-SET-002 |
| SCR-PUB-35 | Accessibility statement + feedback | idle, submitting, submitted | FR-ACC-012 |
| SCR-PUB-36 | Cookie / consent banner | first visit, preferences open, consent given, consent refused | FR-ANL-009 |
| SCR-PUB-37 | Contextual giving invitation (inline) | shown, frequency-capped (hidden), dismissed | FR-DON-016 |

---

## 5. Authentication (AUTH)

| ID | Screen | States | Anchors |
|---|---|---|---|
| SCR-AUTH-01 **[P]** | Register | idle, validating, weak password, breached password, email in use, submitting, success (verify prompt), rate limited, bot challenge | FR-AUTH-001, 003, 010 |
| SCR-AUTH-02 **[P]** | Log in | idle, invalid credentials, account locked, unverified account, remember-me checked, submitting, rate limited | FR-AUTH-002, 005, 008, 009 |
| SCR-AUTH-03 | Email verification landing | success, link expired, already verified, invalid token | FR-AUTH-002 |
| SCR-AUTH-04 | Forgot password (request) | idle, submitting, sent (neutral message), rate limited | FR-AUTH-006, 010 |
| SCR-AUTH-05 | Reset password (from link) | idle, link expired (60 min), link already used, weak password, success + sessions invalidated notice | FR-AUTH-006, 007 |
| SCR-AUTH-06 | Two-factor challenge | idle, invalid code, code expired, backup code entry, locked out | FR-AUTH-013 |
| SCR-AUTH-07 | Two-factor enrolment | idle, QR shown, verifying, backup codes issued | FR-AUTH-013 |
| SCR-AUTH-08 | Social login (Google / Apple) | redirecting, email matched (linked), email mismatch, provider error, cancelled by user | FR-AUTH-011 |
| SCR-AUTH-09 | Re-authentication prompt | idle, invalid, success, cancelled | FR-AUTH-014 |
| SCR-AUTH-10 | Account locked notice | idle, unlock instructions sent | FR-AUTH-009 |
| SCR-AUTH-11 | New-device login alert (landing from email) | idle, confirmed as me, not me (forced reset) | FR-AUTH-017 |
| SCR-AUTH-12 | Active sessions and devices | idle, empty, revoking, revoked, current session marked | FR-AUTH-012, 016 |

---

## 6. Reader account (ACC)

| ID | Screen | States | Anchors |
|---|---|---|---|
| SCR-ACC-01 | Account overview / activity summary | idle, no activity yet | FR-USER-009 |
| SCR-ACC-02 | Profile edit | idle, dirty (unsaved), saving, saved, image upload failed, image too large | FR-USER-001 |
| SCR-ACC-03 | Change email | idle, re-auth required, verification sent to new address, pending state, reverted | FR-USER-002, FR-AUTH-014 |
| SCR-ACC-04 | Reading preferences (text size, theme, translation) | idle, saved, translation unavailable under licence | FR-USER-004, 005 |
| SCR-ACC-05 | Topic preferences | idle, none selected, saved | FR-USER-003, FR-ONB-002 |
| SCR-ACC-06 **[P]** | Bookmarks | loading, populated, empty, filtered, no results after filter, collection view, archived item labelled | FR-ENG-003, 004, 012 |
| SCR-ACC-07 | Bookmark collections management | idle, empty, creating, renaming, deleting with items | FR-ENG-004 |
| SCR-ACC-08 | Bookmark note editor | idle, saving, saved | FR-ENG-005 |
| SCR-ACC-09 | Reading history | populated, empty, tracking disabled, filtered, cleared confirmation | FR-ENG-006, 008, 009 |
| SCR-ACC-10 | My reading plans | enrolled list, empty, paused plan, completed plan, behind schedule (catch-up offered) | FR-PLAN-005 to 007 |
| SCR-ACC-11 **[P]** | Reading plan day view | idle, complete, incomplete, missed day, plan finished | FR-PLAN-006, 012 |
| SCR-ACC-12 | Notification preferences | idle, saved, transactional locked (cannot disable) | FR-NOTIF-003, 004 |
| SCR-ACC-13 | Newsletter subscriptions (logged in) | idle, subscribed lists, unsubscribed, suppressed address notice | FR-NEWS-004 |
| SCR-ACC-14 | My donations | idle, none, one-off history, recurring active, recurring paused, payment failed banner | FR-USER-010, FR-DON-010, 012 |
| SCR-ACC-15 | Manage recurring donation | idle, amend amount, pause, resume, cancel confirmation, cancelled | FR-DON-010 |
| SCR-ACC-16 | Annual giving statement | available, not available for jurisdiction, generating | FR-DON-020 |
| SCR-ACC-17 | Data export | idle, requested, preparing, ready to download, expired | FR-USER-006, FR-ENG-013 |
| SCR-ACC-18 | Delete account | idle, re-auth required, confirmation, 30-day grace notice, cancellation of deletion | FR-USER-007 |
| SCR-ACC-19 | In-app notification centre | populated, empty, unread badge, marked read | FR-NOTIF-002 |
| SCR-ACC-20 | Reader first-run onboarding | step 1 to n, skipped, dismissed, completed | FR-ONB-001, 007 |

---

## 7. Giving (GIV)

Closest analogue to the Session 2 payment journey. Note FR-DON-017: no content is ever gated by donation status, so no paywall screens exist.

| ID | Screen | States | Anchors |
|---|---|---|---|
| SCR-GIV-01 **[P]** | Donation landing / amount selection | idle, preset selected, custom amount, below minimum, currency switched, one-off vs recurring toggle, fund designation open | FR-DON-001 to 007 |
| SCR-GIV-02 **[P]** | Donor details | idle, guest, prefilled (logged in), anonymous toggle, invalid email, fee-cover toggle effect shown | FR-DON-019, 007 |
| SCR-GIV-03 **[P]** | Payment method selection | card, bank transfer, mobile money, method unavailable in region | FR-DON-004 |
| SCR-GIV-04 **[P]** | Payment processing | submitting, provider redirect, polling, timeout, user returned early | FR-DON-008 |
| SCR-GIV-05 **[P]** | Donation success | success, receipt sending, receipt delayed | FR-DON-009 |
| SCR-GIV-06 **[P]** | Donation failure | declined, insufficient funds, provider error, network error, retry offered | FR-DON-012 |
| SCR-GIV-07 | Duplicate / already-processed guard | already submitted, back-button re-entry, refresh during processing | Session 2 edge cases |
| SCR-GIV-08 | Recurring setup confirmation | idle, first charge date shown, advance-notice consent | FR-DON-002, 011 |
| SCR-GIV-09 | Financial transparency page | idle | FR-DON-018 |

---

## 8. Authoring surface (WRT) — Contributor, Author

| ID | Screen | States | Anchors |
|---|---|---|---|
| SCR-WRT-01 **[P]** | Contributor dashboard | drafts, in review, changes requested, scheduled, published, empty state | FR-CMS-002 |
| SCR-WRT-02 **[P]** | Content editor | idle, typing, autosaving, saved, save failed, offline buffer, recovered draft, locked by another user, conflict resolution, unsaved-changes warning | FR-EDIT-002 to 004, 011 |
| SCR-WRT-03 | Editor: Scripture insertion tool | idle, validating, valid reference, invalid reference, multi-chapter range, apocrypha disabled | FR-EDIT-005, FR-SCR-002, 010, 012 |
| SCR-WRT-04 | Editor: unlinked Scripture detection prompt | detected, confirmed, dismissed | FR-SCR-009 |
| SCR-WRT-05 | Editor: media picker | library loading, empty, uploading, upload rejected (type/size), malware flagged, alt text required, alt text missing block | FR-EDIT-006, FR-MED-003, 009 |
| SCR-WRT-06 | Editor: live preview | desktop preview, mobile preview, preview out of sync | FR-EDIT-007 |
| SCR-WRT-07 | Editor: paste sanitisation notice | shown after paste, dismissed | FR-EDIT-008 |
| SCR-WRT-08 | Editor: version history | list, empty, side-by-side compare, restore confirmation | FR-EDIT-010, FR-CONT-008 |
| SCR-WRT-09 | Editor: inline reviewer comments | none, open comments, resolved, resolving | FR-EDIT-012 |
| SCR-WRT-10 **[P]** | Pre-submission checklist | all passed, mandatory failures (blocked), advisory warnings, submitting | FR-EDIT-013, FR-TAX-011 |
| SCR-WRT-11 | Submit for review confirmation | idle, submitted, submission rejected by validation | FR-WF-003 |
| SCR-WRT-12 **[P]** | Changes requested view | reason displayed, comments listed, resubmit action, resubmitting | FR-WF-005, BR-004 |
| SCR-WRT-13 | Withdraw submission | idle, confirmed, withdrawn to draft | State machine: In Review to Draft |
| SCR-WRT-14 | Author profile edit (own) | idle, saved, bio change pending editorial approval | FR-AUTHOR-008 |
| SCR-WRT-15 | Contributor invitation acceptance | invited, expired invite, profile completion, guidelines acknowledgement required | FR-ONB-003, 006 |
| SCR-WRT-16 | Guidelines acknowledgement gate | unacknowledged (blocks first submission), acknowledged | FR-ONB-006 |
| SCR-WRT-17 | Editor first-use contextual guidance | shown, dismissed | FR-ONB-004 |
| SCR-WRT-18 | Content import (migration) | idle, file selected, parsing, partial success with warnings, failed | FR-EDIT-016 |
| SCR-WRT-19 | Duplicate item as new draft | confirm, created | FR-CONT-016 |
| SCR-WRT-20 | Own-content analytics | populated, insufficient data | FR-ANL-006 (own content only) |

---

## 9. Editorial surface (EDT) — Editor

| ID | Screen | States | Anchors |
|---|---|---|---|
| SCR-EDT-01 **[P]** | Editorial dashboard | outstanding actions, queue depth, empty, system health warnings | FR-CMS-002, 007 |
| SCR-EDT-02 **[P]** | Review queue | populated, empty, sorted by age, SLA breached (highlighted), assigned to me, unassigned | FR-WF-004, FR-CMS-005 |
| SCR-EDT-03 **[P]** | Review detail / decision | reading, approve, request changes (reason required), reject (reason required), reason empty (blocked), reviewer equals author (blocked, BR-013), submitting | FR-WF-005, BR-013 |
| SCR-EDT-04 | Reviewer assignment | idle, assigned, reassigned | FR-WF-014 |
| SCR-EDT-05 | Doctrinal review step | pending, passed, failed with reason, not applicable to type | FR-WF-011 |
| SCR-EDT-06 **[P]** | Publish or schedule | publish now, schedule (date/time/timezone), past date invalid, scheduled confirmation, embargo set | FR-WF-008, FR-CONT-011 |
| SCR-EDT-07 | Scheduled publication failure alert | failed, retrying, retries exhausted, manual publish | FR-WF-010 |
| SCR-EDT-08 **[P]** | Editorial calendar | month, week, day, gap warning, devotional calendar low (under 14 days) | FR-CMS-004, FR-DEV-009 |
| SCR-EDT-09 | Content listing (all statuses) | filtered, empty, bulk selection, bulk action confirmation, bulk partial failure | FR-CMS-003, FR-WF-016 |
| SCR-EDT-10 | Unpublish | reason required, confirmed, returned to draft, returned to archived | FR-WF-012 |
| SCR-EDT-11 | Published-item revision flow | revision created, live version unchanged notice, revision awaiting approval | FR-WF-017, RBAC note 1 |
| SCR-EDT-12 | Workflow history / audit trail per item | populated | FR-WF-015 |
| SCR-EDT-13 | Taxonomy management | list with usage counts, create, rename, merge (target required), delete blocked (in use), redirect issued | FR-TAX-006, 007, 008 |
| SCR-EDT-14 | Tag review and merge queue | pending author-created tags, merged, rejected | FR-TAX-002 |
| SCR-EDT-15 | Topic hub curation | idle, featured items selected, empty hub | FR-TAX-003 |
| SCR-EDT-16 | Series management | ordered list, reorder, item removed | FR-TAX-004 |
| SCR-EDT-17 | Taxonomy health report | populated, clean | FR-TAX-010 |
| SCR-EDT-18 | Related-content pin / exclude | idle, pinned, excluded | FR-REC-002 |
| SCR-EDT-19 | Search tuning (synonyms, best bets) | idle, saved | FR-SRCH-013 |
| SCR-EDT-20 | Reading plan builder | idle, day entries, gap in sequence, publish plan | FR-PLAN-001 to 003 |
| SCR-EDT-21 | Plan performance report | populated, drop-off chart | FR-PLAN-011 |
| SCR-EDT-22 | Newsletter campaign composer | draft, preview, test send, test send failed, scheduled, sending, sent | FR-NEWS-008 |
| SCR-EDT-23 | Campaign performance | populated, in flight, bounced/complaint detail | FR-NEWS-011 |
| SCR-EDT-24 | Segmentation builder | idle, segment size preview, segment empty | FR-NEWS-009 |
| SCR-EDT-25 | Media library (full) | grid, list, filtered, empty, asset in use (delete blocked), usage list, bulk upload progress | FR-MED-001, 002, 008, 011 |
| SCR-EDT-26 | Image crop / focal point | idle, adjusted, saved | FR-MED-010 |
| SCR-EDT-27 | SEO panel per item | defaults generated, overridden, URL change warning | FR-SEO-001, 014 |
| SCR-EDT-28 | Redirect map management | list, add, conflict detected | FR-SEO-007 |
| SCR-EDT-29 | Broken link / orphan report | populated, clean | FR-SEO-012 |
| SCR-EDT-30 | Editorial analytics dashboard | by item, author, topic, format, period selector, export | FR-ANL-006, 008 |
| SCR-EDT-31 | Most-referenced passages report | populated | FR-SCR-011 |
| SCR-EDT-32 | Devotional date-collision block | conflict detected, resolved | FR-DEV-008 |

---

## 10. Moderation (MOD)

| ID | Screen | States | Anchors |
|---|---|---|---|
| SCR-MOD-01 | Moderation queue | pending, empty, auto-held (blocklist/spam), reported by users, SLA breach highlighted | FR-COMM-004, 006, BO-28 |
| SCR-MOD-02 | Comment detail and action | approve, reject (reason), edit, escalate | FR-COMM-004 |
| SCR-MOD-03 | User reports queue | open, resolved, dismissed | FR-COMM-005 |
| SCR-MOD-04 | Suspend or ban user | reason required, duration selector, confirmed, active bans list | FR-COMM-010 |
| SCR-MOD-05 | Retained rejected-comment record | populated, retention expiry shown | FR-COMM-011 |
| SCR-MOD-06 | Moderation mode config per type | pre, post, auto-approve, saved | FR-COMM-003 |

---

## 11. Administration (ADM)

| ID | Screen | States | Anchors |
|---|---|---|---|
| SCR-ADM-01 | Admin dashboard | health indicators green, failed jobs, integration down, error rate elevated | FR-CMS-007 |
| SCR-ADM-02 | User management list | populated, filtered, empty | FR-RBAC-003 |
| SCR-ADM-03 | User detail and role assignment | idle, role changed, last Super Admin block, suspension, sessions terminated | FR-RBAC-004, 005, 008 |
| SCR-ADM-04 | Content-scoped permission config | idle, saved | FR-RBAC-006 |
| SCR-ADM-05 | Temporary role elevation | granted, expiry set, expired | FR-RBAC-007 |
| SCR-ADM-06 | Emergency takedown | reason mandatory, confirmed, executed | FR-WF-013, BR-018 |
| SCR-ADM-07 | Soft-delete recycle bin | items listed, days remaining, restore, purge (Super Admin only), window expired | FR-CONT-010, BR-009 |
| SCR-ADM-08 | Audit log viewer | populated, filtered, empty result, export, immutability notice | FR-AUD-004, 006 |
| SCR-ADM-09 | Site identity settings | idle, saved, logo upload failed | FR-SET-001 |
| SCR-ADM-10 | Editable page content settings | idle, saved | FR-SET-002 |
| SCR-ADM-11 | Workflow settings (SLA, approval steps) | idle, saved | FR-SET-003 |
| SCR-ADM-12 | Scripture provider settings | idle, saved, provider unreachable | FR-SET-004 |
| SCR-ADM-13 | Donation settings | presets, currencies, frequencies, designations, saved | FR-SET-005 |
| SCR-ADM-14 | Navigation and homepage layout | idle, reordered, saved, preview | FR-SET-006 |
| SCR-ADM-15 | Integration credentials | idle, entered, masked after save, test connection failed | FR-SET-007 |
| SCR-ADM-16 | Feature flags | list, toggled, saved | FR-SET-008 |
| SCR-ADM-17 | Maintenance mode | off, on (branded holding page), admin bypass active | FR-SET-009 |
| SCR-ADM-18 | Executive dashboard | populated against BO targets, data lag notice | FR-ANL-007 |
| SCR-ADM-19 | Donation reporting and reconciliation | populated, export, filtered by channel | FR-ANL-012, FR-DON-014 |
| SCR-ADM-20 | Refund initiation | reason mandatory, confirmed, provider failure | FR-DON-015 |
| SCR-ADM-21 | Suspicious transaction flags | populated, cleared, escalated | FR-DON-021 |
| SCR-ADM-22 | Notification delivery log | sends, bounces, complaints, suppression list | FR-NOTIF-009, 010 |
| SCR-ADM-23 | Storage and unused asset report | populated | FR-MED-012 |
| SCR-ADM-24 | Localisation and translation management | source, translations, awaiting human review, machine-only blocked, fallback notice | FR-LOC-005, 009, 010 |

---

## 12. Prototype spine

Twenty-four screens marked **[P]** above. They were chosen so that three complete journeys are clickable end to end, each crossing a role boundary. This is what makes the prototype demonstrate the system rather than a set of pages.

**Journey A: Guest to engaged reader.**
Homepage → Search results (including zero-results) → Article → Scripture index → Bookmark attempt as guest → Register → Log in → Bookmark completed → Bookmarks page → Reading plan day view.

**Journey B: Contribution to publication.**
Contributor dashboard → Content editor (with autosave and conflict states) → Pre-submission checklist (blocked and passing) → Review queue as Editor → Review decision → Changes requested back to author → Resubmit → Publish or schedule → Editorial calendar.

**Journey C: Giving.**
Donation landing → Donor details → Payment method → Processing → Success and Failure branches.

Journey B is the one to build most carefully. It is the only journey where the same content item is seen by three different roles in three different states, and demonstrating that is worth more than another twenty polished reader frames.

---

## 13. Screen count summary

| Surface | Screens | Distinct states (approx.) |
|---|---|---|
| Public reading (PUB) | 37 | 148 |
| Authentication (AUTH) | 12 | 44 |
| Reader account (ACC) | 20 | 71 |
| Giving (GIV) | 9 | 34 |
| Authoring (WRT) | 20 | 72 |
| Editorial (EDT) | 32 | 108 |
| Moderation (MOD) | 6 | 22 |
| Administration (ADM) | 24 | 68 |
| **Total** | **160** | **~567** |

Plus 11 global states applicable to all screens.

---

## 14. Notes and open questions for the BA

Items where the specification does not fully determine the screen. Raising these is part of the deliverable.

1. **FR-WF-017** makes revision-on-publish configurable per content type. Whether the reader sees any indication that a newer unapproved revision exists is unspecified. Assumed not.
2. **FR-CONT-009** states archived items remain in search results labelled as archived, but FR-REC-006 forbids recommending them. A reader can therefore reach an archived item from search but not from related content. Confirm intended.
3. **FR-DON-001** permits guest donation, and FR-DON-010 requires self-service management of recurring gifts. A guest recurring donor has no account to manage from. Assumed: recurring giving requires an account, or a tokenised management link is emailed.
4. **FR-SCR-004** makes passage preview licence-dependent, so the same screen has two layouts depending on translation. Both are mapped; which is default is unspecified.
5. **FR-PLAN-012** requires streaks "without shaming language," which is a content constraint on the missed-day state rather than a layout constraint. Copy needs editorial sign-off, not design.
