# Prompt for Claude Code — Build GreatGod as a React app

Paste this as your first message in a fresh Claude Code session, opened in this project folder (`GREATGOD APP`). The `design-reference/` folder is already here — read it before writing any code.

---

## Context

GreatGod is a Christian publishing and media platform. A complete design deliverable already exists and is approved — do not redesign anything, implement it:

- `design-reference/GreatGod-Screen-Map.md` — the source inventory: 160 screens, ~567 states, across 9 surfaces (Public reading, Authentication, Reader account, Giving, Authoring, Editorial, Moderation, Administration) plus 11 global states.
- `design-reference/DESIGN-SYSTEM.md` — the palette (with WCAG contrast ratios), type system, spacing/radii/elevation scale, component inventory, and the Scripture-reference "rubric" signature treatment. Read this fully before touching Tailwind config — every design decision in it is deliberate and explained; don't second-guess it.
- `design-reference/tokens.css` — the token values as CSS custom properties. This is your source of truth for exact hex codes, sizes, and spacing when you build `tailwind.config.js`.
- `design-reference/components.html` — every UI component (button, input, card, badge, pill, toast, modal, table row, pagination, tab, audio player, avatar, Scripture reference) in every state, already built in HTML/CSS. Open it in a browser and use it as the visual spec for your React components.
- `design-reference/01-public.html` through `09-global-states.html` — static "canvas" mockups of all 160 screens in all their states, with realistic placeholder content (real article titles, author names, Scripture references — no lorem ipsum). Use these as your content and layout reference for each screen so the app matches what was already designed and approved, rather than inventing new copy or layouts.

**I am learning from this build.** The whole point of this prompt is for me to understand every module as it's built, not to receive a finished app in one shot.

## What you are building

A real, interactive **React application** — not a static mockup this time. It should run (`npm run dev`), navigate between real routes, hold real component state, and let me click through the core user flows end to end.

### Hard constraints

- **React + Vite, plain JavaScript — no TypeScript.** Keep the mental overhead low; I'm learning.
- **Tailwind CSS** for all styling, configured from the tokens in `design-reference/tokens.css` — colors, font families, font sizes, spacing, and radii should all be custom Tailwind theme values with the same names/roles as the tokens (e.g. `bg-paper`, `text-ink`, `text-rubric`, `font-serif`/`font-sans`), not ad hoc Tailwind defaults or arbitrary values sprinkled everywhere. Dark mode uses Tailwind's `dark:` variant, driven by the same light/dark values documented in the design system.
- **React Router** for navigation between screens.
- **No backend, no real API calls, no real payment processor, no real auth server.** This is a frontend-only prototype. Data lives in local mock fixtures (`src/data/*.js`) and behavior is simulated with React state — e.g. a "loading" state is a `setTimeout` before showing mock data, a failed donation is a button that shows the failure UI, login checks against a hardcoded mock user. Be explicit in comments wherever something is mocked and what a real implementation would need instead (e.g. `// mock: a real app would POST to /api/donate here`).
- **No premature abstraction.** Don't build a generic form engine, a design-system npm package, or a state-management library setup for a prototype this size. `useState`/`useContext` is enough. If you reach for something heavier, stop and explain why in plain terms before doing it.
- **Readable over clever.** Small components, one responsibility each, descriptive names, comments on anything non-obvious (why, not what). I should be able to open any file and understand it without reading five other files first.

### Project structure

Use a feature-based structure so each "module" below maps to an obvious folder:

```
src/
  main.jsx
  App.jsx                  route definitions
  styles/index.css          Tailwind entry
  components/ui/            Button, Input, Select, Checkbox, Radio, Card, Badge,
                             StatusPill, Toast, Modal, Table, Pagination, Tabs,
                             AudioPlayer, Avatar, ScriptureRef — one file each,
                             matching design-reference/components.html exactly
  components/layout/        TopBar, Sidebar (for desk-job surfaces), PageShell,
                             ErrorState, EmptyState (generic, reused everywhere)
  context/                  AuthContext (mock session), ThemeContext (light/dark)
  data/                     mock fixtures — articles.js, authors.js, sermons.js,
                             devotionals.js, users.js, etc. — reused across modules
                             so "David Chen" and his articles are consistent everywhere
  features/
    public/                 Module 1
    auth/                   Module 2
    account/                Module 3
    giving/                 Module 4
    authoring/              Module 5
    editorial/              Module 6
    moderation/             Module 7
    admin/                  Module 8
```

### Content rules

- Reuse the exact people, articles, Scripture references, and copy already established in `design-reference/` — same author names (Samuel Okoro, Rebecca Hall, David Chen, etc.), same article titles, same devotionals — so the app reads as one continuous world, not a re-invented one.
- Buttons name what happens ("Publish", not "Submit"). Errors say what happened and what to do next. Empty states invite an action.

## Module-by-module build plan

Build **one module at a time, in this order. Stop after each one, show me what you built and how to try it, and wait for me to say go before starting the next.** Do not batch multiple modules into one response.

| # | Module | What it covers | Screens it's based on |
|---|---|---|---|
| 0 | **Foundation** | Vite + React + Tailwind scaffold; `tailwind.config.js` built from the design tokens; the shared `components/ui` library (every component, every state, as real React components with props); `PageShell`, `TopBar`, `ErrorState`/`EmptyState`; React Router set up with placeholder routes; dark mode toggle wired to `ThemeContext`. | `DESIGN-SYSTEM.md`, `components.html` |
| 1 | **Public reading** | Homepage, article page, search (with real client-side filtering over mock data), Scripture index, devotional (today + archive), sermon/podcast pages, comment thread (mocked, local state only). This is the largest module — the guest-facing reading experience. | `01-public.html` |
| 2 | **Authentication** | Register, log in, forgot/reset password, 2FA screens — all against a mock `AuthContext` (a hardcoded user list in `data/users.js`). No real password hashing or tokens; this is UI and flow only. | `02-auth.html` |
| 3 | **Reader account** | Profile, bookmarks (real add/remove against local state), reading history, reading plans, notification preferences — gated behind the mock auth context from Module 2. | `03-account.html` |
| 4 | **Giving** | Donation amount → donor details → payment method → processing → success/failure, entirely simulated (a "Simulate failure" toggle is fine for demoing the failure branch). | `04-giving.html` |
| 5 | **Authoring** | Contributor dashboard, content editor (with autosave simulated via `setTimeout` + local state, not real persistence), pre-submission checklist, submit/withdraw flow. | `05-authoring.html` |
| 6 | **Editorial** | Review queue, review decision (approve/request changes/reject against mock submissions from Module 5's data), publish/schedule, editorial calendar. | `06-editorial.html` |
| 7 | **Moderation** | Comment moderation queue, user reports, suspend/ban — operating on the mock comments created in Module 1. | `07-moderation.html` |
| 8 | **Admin** | User management, role assignment, audit log, settings screens — the smallest-value module for a class demo, so keep it lean. | `08-admin.html` |
| 9 | **Polish pass** | Wire the global states (loading, offline, 404, session expired, permission denied) as real route-level and component-level behavior rather than one-off mockups; final pass for consistency and any rough edges from earlier modules. | `09-global-states.html` |

You do not need to implement every one of the ~567 micro-states from the screen map literally — that level of granularity was the job of the static design deliverable. For the working app, implement the states that are real, demonstrable UX: loading, empty, error, and success/primary, for each screen listed. Skip pure edge-case copy variants (e.g. eight slightly different notice-banner wordings) unless they meaningfully change the interaction.

## Working method

1. Start with Module 0 only. Show me the running result and a short explanation of the folder structure and how the Tailwind config maps to the design tokens, before touching Module 1.
2. For every module after that: build it, then explain in plain terms what you built, which files are new, and anything you mocked that a real backend would need to replace.
3. If the screen map or design system leaves something ambiguous, make a reasonable call, note it in your explanation, and keep moving — don't stop to ask unless it's a decision that would be expensive to reverse later.
4. Keep a running `PROGRESS.md` at the project root, checking off each module as it's completed, so I can see status at a glance.

Do not summarize what you're about to build before doing it. Build the module, then report.
