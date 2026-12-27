# EDC CITK Website — Frontend

Next.js ^16.5.3 (App Router) + React ^19.3.1 + TypeScript + Tailwind CSS ^3.4.19.
The project is frontend-only and currently reads typed mock data.

## Setup

```bash
nvm install          # reads .nvmrc, installs/uses Node 24
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Husky and lint-staged run formatting and linting
for staged files during commits.

### Scripts

| Command             | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Start the dev server                  |
| `npm run build`     | Create the optimized production build |
| `npm run start`     | Serve the production build            |
| `npm run lint`      | Run ESLint on the repository          |
| `npm run typecheck` | Run TypeScript without emitting files |
| `npm run format`    | Format repository files with Prettier |
|                     |

### CI

`.github/workflows/ci.yml` runs lint, typecheck, and build on every PR and
push to `main`. A PR with a red check should not be merged — this is the
backstop for mistakes the pre-commit hook didn't catch.

## V1 routes

- `/` — Home
- `/about` — About EDC CITK
- `/achievements` — Achievement directory
- `/alumni` and `/alumni/[id]` — Alumni directory and profiles
- `/connect` and `/connect/{join,collaborate,invite,mentor,contact}` — UI-only contact flows
- `/ecosystem` and `/ecosystem/[topic]` — Ecosystem overview and topic pages
- `/events` — Event archive
- `/events/[slug]` — Event details
- `/initiatives` — Proposed initiatives
- `/initiatives/[slug]` — Initiative details
- `/gallery`, `/gallery/[year]`, and `/gallery/[year]/[eventSlug]` — Gallery archive
- `/insights` and `/insights/[slug]` — Articles
- `/resources` — Resource library
- `/team` and `/team/[id]` — Team directory and profiles
- `/robots.txt` and `/sitemap.xml` — generated metadata routes

Routes built in Phase 4 remain disabled by default and return 404 in production
until their `enabled` flags are approved in `src/lib/config/navigation.ts`.
Pages use placeholder mock content until the club approves real copy and media.
Connect forms validate locally and do not send or save submissions; the
approved club contact email is still pending confirmation.

## How this project is organized

```
src/
  app/                 App Router pages, layouts, error/loading and metadata routes
  components/
    ui/                Shared primitives: Button, Card, Badge, Modal, Tabs,
                       Pagination, inputs, images, skeletons, and section layout
    layout/            Shared Navbar, mobile menu, dropdown, and Footer
    sections/          Home, About, Events, and Initiatives page building blocks
  lib/
    types/              Shared TypeScript domain contracts
    mock-data/          JSON fixtures shaped like future API responses
    api/                Typed async data-access functions for mock fixtures
    config/             Site-wide settings and centralized navigation
    utils/              Shared formatting and utility functions
```

`src/app/loading.tsx`, `src/app/error.tsx`, and `src/app/not-found.tsx` provide
shared route-segment feedback. `src/app/sitemap.ts` and `src/app/robots.ts`
generate the sitemap and robots metadata.
The shared component props and usage examples are documented in
[`docs/COMPONENTS.md`](docs/COMPONENTS.md).

The current data flow for page content is:

```
src/lib/types -> src/lib/mock-data -> src/lib/api
  -> src/components/sections -> src/app/<route>/page.tsx
```

Initiatives are proposal-stage mock content. The `/initiatives` route lists
proposed items only. Initiative detail pages are implemented but remain hidden
until their route-only flag is enabled.

## The one rule that matters most

**Never hardcode content inside a component.** If a page needs events,
team members, achievements, etc. — add it to `lib/mock-data`, fetch it
through a typed function in `lib/api`, and pass it into your component as a
prop. This is what lets us swap mock data for the real backend in Phase 2
without rewriting every page. Real backend integration is V2 monolith work.
Look at `app/page.tsx` for the pattern.

## Building a new page

1. Look at `src/app/about/page.tsx` — that's the minimal reference pattern.
2. If the page needs dynamic data, add types to `lib/types`, a JSON file to
   `lib/mock-data`, and a fetch function to `lib/api` — in that order.
3. Compose the page out of `components/sections/*` pieces. If a section
   will be reused elsewhere, build it as its own component; if it's truly
   one-off, it can live inline in the page file.
4. Use only `components/ui/*` for buttons, cards, and badges. If you need a
   variant that doesn't exist, add it to the shared component — don't
   fork a styled copy.

## Publishing a page

Follow [`docs/PAGE_TEMPLATE.md`](docs/PAGE_TEMPLATE.md) when building a page.
In production, the route guard hides pages whose `enabled` flag is `false`;
the deployment host must set `NEXT_PUBLIC_SITE_ENV=production` at build time
to enforce this. With the variable unset, unfinished pages remain available
for development and preview.

## Design tokens

Colors, type scale, and spacing all live in `tailwind.config.ts` and
`app/globals.css`. Don't introduce hex values or font sizes outside of
these files — extend them instead so the whole site stays consistent.

- `ink` — near-black text/background
- `paper` — warm neutral background
- `signal` — primary accent (links, primary actions)
- `spark` — secondary accent, used sparingly for highlights only
- `.bracket` (in globals.css) — the corner-accent motif, reserved for
  genuinely featured content, not applied to every card

## Before opening a PR

- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] Built and checked at mobile width first, then tablet/desktop
- [ ] No hardcoded content — data comes from `lib/api`
- [ ] Reused `components/ui` primitives rather than one-off styles
- [ ] Keyboard-tab through the page — focus state should always be visible
- [ ] Keep the route disabled until its real content is approved
