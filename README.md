# GreatGod — React App (build in progress)

This is the **real, interactive build** of GreatGod, separate from the static design deliverable in `GREATGOD ASSIGNMENT`. That project is the approved design spec and stays frozen and deployed as-is — nothing in this folder touches it or its GitHub repo/Vercel project.

## What's here right now

- `claude-code-react-prompt.md` — the build prompt. Paste this as your **first message** in a fresh Claude Code session opened in this folder.
- `design-reference/` — copies of the approved design system, screen map, and static HTML canvases from `GREATGOD ASSIGNMENT`, kept here so a Claude session building this app has everything it needs without touching the original project.

Nothing else exists yet — the prompt above scaffolds the actual Vite/React/Tailwind project from scratch, module by module.

## How to use this

1. Open a new Claude Code session with this folder (`GREATGOD APP`) as the working directory.
2. Paste the contents of `claude-code-react-prompt.md` as your first message.
3. Claude builds **Module 0 (foundation)** first and stops for you to review before continuing — see the module table in the prompt for the full build order.
4. Review, ask questions, say "go" (or similar) to continue to the next module.

## Keeping this separate from the design deliverable

- Different folder, different git repo, different Vercel project — pushing here will never redeploy the design canvases.
- When you're ready to put this on GitHub: create a **new, empty repo** on GitHub (don't reuse `TETASSIGNMENT`), then:
  ```bash
  git remote add origin https://github.com/<your-username>/<new-repo-name>.git
  git push -u origin main
  ```
- When you're ready to deploy: create a **new** Vercel (or Netlify) project pointed at that new repo. Framework preset should auto-detect as Vite once the app exists.

## Status

**All nine modules are built.** See `PROGRESS.md` for what shipped in each, and
for the full table of what's mocked and what a real backend would replace.

```bash
npm install
npm run dev     # http://localhost:5173
```

### Where to start

| | |
|---|---|
| `/` | The reading experience — homepage, articles, devotionals, sermons, podcasts, Scripture index, search |
| `/login` | Demo accounts are listed on the page. Click one to fill the form |
| `/styleguide` | Every shared component in every state — the React counterpart of `design-reference/components.html` |
| Prototype controls | Bottom-right of any page: simulate offline, slow connections, server errors and session expiry |

### Demo accounts

| Role | Email | Password |
|---|---|---|
| Reader | grace@example.com | `Reader2026!` |
| Contributor | david@greatgod.org | `Writer2026!` |
| Editor (2FA `123456`) | rebecca@greatgod.org | `Editor2026!` |
| Moderator | ngozi@greatgod.org | `Moderator2026!` |
| Admin | samuel@greatgod.org | `Admin2026!` |

Grace is the one seeded with bookmarks, history, reading plans and giving.

### The flows worth clicking

- **Write → review → publish.** Submit a draft as David, log in as Rebecca, act
  on it in `/editorial/queue`. Both read one store.
- **Comment → moderate → appear.** Comment as Grace, approve it as Ngozi, watch
  it show up under the article.
- **Give.** `/give` — the payment step has a dropdown of simulated outcomes, one
  screen per failure mode.
