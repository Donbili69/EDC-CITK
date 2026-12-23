# EDC CITK Frontend Handoff

Last updated: 2026-12-22

## 1. Project purpose

EDC CITK is the official website and future scalable digital platform for the
Entrepreneurship Development Club (EDC), CITK. This repository is
**frontend-only** and currently uses typed mock data. It does not contain a
backend, database, authentication, RBAC enforcement, real form storage, file
upload handling, notifications, or audit logging.

The source of truth is `docs/COPILOT_BUILD_PROMPT.md`, with
`docs/TODO.md`, `docs/TASKS.md`, and `docs/ROADMAP.md` providing the current
task and delivery view.

## 2. Current repository state

- Branch: `feat/p3-navigation`
- Latest commit: `f786b64 Feat/p2 design cleanup (#13)`
- The branch contains uncommitted navigation and layout work.
- The worktree is modified in:
  - `AGENTS.md`
  - `src/app/events/page.tsx`
  - `src/app/layout.tsx`
  - `src/app/sitemap.ts`
  - `src/components/layout/Footer.tsx`
  - `src/components/layout/Navbar.tsx`
  - `src/components/sections/EventsExplorer.tsx`
  - `src/components/sections/Hero.tsx`
  - `src/components/sections/TeamPreview.tsx`
- The following new files are untracked:
  - `src/components/layout/MobileMenu.tsx`
  - `src/components/layout/NavDropdown.tsx`
  - `src/lib/config/navigation.ts`

These changes implement the P3 navigation direction and should be reviewed,
committed, and opened as a pull request on this branch.

## 3. Technology and architecture

### Stack

- Next.js 16.5.1 using the App Router and Turbopack build
- React 19.3.1
- TypeScript 5.9.3 in strict mode
- Tailwind CSS 3.4.19
- ESLint 9 flat configuration
- Inter and Space Grotesk loaded with `next/font`
- Node 24 is the intended runtime (`.nvmrc`)
- No Framer Motion or new application dependencies

### Data flow

The required direction of data flow is:

1. `src/lib/types/index.ts`
2. `src/lib/mock-data/*.json`
3. `src/lib/api/*.ts`
4. `src/components/sections/*`
5. `src/app/<route>/page.tsx`

API functions are typed `async` functions. Their bodies currently read mock JSON,
but the signatures are intended to remain stable when mock implementations are
later replaced with real HTTP calls.

The navigation source of truth is `src/lib/config/navigation.ts`. Routes are
enabled through `enabled` flags instead of leaving hardcoded routes and links
throughout the layout. `isRouteEnabled()` and `getEnabledPaths()` prevent
disabled routes and dead navigation links from being published or included in
the sitemap.

### Directory responsibilities

- `src/app/*`: Next.js routes, metadata, loading/error/not-found behavior
- `src/components/layout/*`: Navbar, dropdown/mobile menu, and footer
- `src/components/sections/*`: reusable page sections
- `src/components/ui/*`: shared primitives and feedback components
- `src/lib/types/*`: frontend domain contracts
- `src/lib/mock-data/*`: typed JSON-shaped mock content
- `src/lib/api/*`: stable typed data-access functions
- `src/lib/config/*`: site-wide constants and navigation
- `src/lib/utils/format.ts`: date and academic-year formatting

## 4. Key decisions

- Everyday product name: **EDC CITK**
- Formal name: **Entrepreneurship Development Club (EDC), CITK**
- Institute: **Central Institute of Technology Kokrajhar**
- Brand: navy/signal primary, neutral paper surfaces, and sparing spark accent
- Theme implementation: CSS-variable design tokens only
- Alongbar owns UI/UX layout exports, but official screens/Figma exports are not
  yet available
- Server components are the default
- Route `params` and `searchParams` are awaited where used
- Images are currently empty and `MediaImage` provides token-styled placeholders
- Forms remain frontend-only and resolve through placeholder API functions
- Admin UI is Phase 2 and blocked until backend authentication/API exists
- Academic year is data, not a hardcoded component structure
- All future-update content belongs in mock JSON and must be fetched via
  `src/lib/api`; components should not import JSON directly

### Founding-date open item

The blueprint says 30 July 2022 and the club has reportedly indicated 31 July 2022. The repository currently uses `2022-07-30` in both allowed locations:

- `src/lib/config/site.ts`: `siteConfig.established`
- `src/lib/mock-data/timeline.json`: the first timeline milestone

Do not change or duplicate this date elsewhere. The lead must confirm the
correct date before launch copy is finalized.

### Work not allowed

Do not add backend code, database code, authentication/RBAC enforcement, real
API calls, form persistence, file upload handling, notification/audit-log code,
or `/admin` routes.

## 5. Implemented routes

The production build currently generates these enabled routes:

- `/` — Home
- `/about` — About, vision, mission, objectives, what EDC does, and timeline
- `/events` — filterable, paginated event archive
- `/events/[slug]` — 11 static event detail routes
- `/robots.txt`
- `/sitemap.xml`
- `/_not-found`

Disabled route entries remain configured for future pages, but they are hidden
from navigation and sitemap output until their `enabled` flags are turned on.

## 6. Implemented product surface

### Home

The Home page currently composes:

- Hero identity and next-event content
- Impact statistics
- Upcoming events
- Ecosystem strip
- Leadership/team preview
- Final Join/Collaborate/Connect call-to-action

The page is assembled from typed API functions and section components rather
than hardcoded data.

### About

The About page provides:

- Page header
- Vision and mission
- Objectives
- “What EDC does”
- Interactive journey timeline

The main About copy is in mock data. Later timeline entries are explicitly
placeholder milestones.

### Events

The event listing supports:

- Upcoming, ongoing, and past tabs
- Academic-year filtering
- Category filtering
- Pagination
- Empty-state handling
- Status badges and event cards

The event detail route provides:

- Dynamic metadata
- Breadcrumbs
- Cover image placeholder
- Status/category badges
- Date, venue, and academic year
- Optional registration link
- Description
- Optional schedule
- Optional speakers
- Organizers
- Optional gallery
- Optional report
- Related events

The Event type already includes optional `videos` and `results`, but the detail
page does not currently render them.

### Shared UI

Existing reusable primitives include:

- `Button`
- `Card`
- `Badge`
- `Modal`
- `Tabs`
- `Pagination`
- `Input`
- `SearchInput`
- `Alert`
- `Skeleton`
- `MediaImage`
- `Breadcrumbs`
- `PageHeader`
- `Section`
- `EventCard`
- `EventStatusBadge`

The shared UI is supplemented by a data-driven `About`, `JourneyTimeline`,
`ImpactStats`, `UpcomingEvents`, `EcosystemStrip`, `TeamPreview`, and
`EventsExplorer` section set.

## 7. Navigation implementation

The P3 navigation work currently in the worktree adds:

- Central navigation and footer configuration
- Desktop dropdown menus
- A mobile accordion menu
- Route-current and `aria-current` handling
- Mobile focus containment and Escape-to-close behavior
- Body scroll locking while the mobile menu is open
- A skip-to-main-content link
- Enabled-route filtering for footer, sitemap, and primary navigation

The currently enabled primary navigation items are About and Events. Initiatives,
Ecosystem, Team, Achievements, and Connect remain configured but disabled.
The Join EDC action is also disabled.

Footer groups are only rendered when they contain at least one enabled item.
Navigation data must remain the one place for adding, renaming, or publishing
links.

## 8. Data and mock-content inventory

The mock-data layer contains the following record counts:

| Mock file               | Records |
| ----------------------- | ------: |
| `academic-years.json`   |       5 |
| `achievements.json`     |      14 |
| `alumni.json`           |      15 |
| `announcements.json`    |       2 |
| `articles.json`         |       6 |
| `ecosystem-nodes.json`  |       8 |
| `ecosystem-topics.json` |       6 |
| `events.json`           |      11 |
| `gallery-media.json`    |      24 |
| `initiatives.json`      |       5 |
| `modules.json`          |       8 |
| `resources.json`        |      12 |
| `stats.json`            |       4 |
| `team-preview.json`     |       4 |
| `team.json`             |      30 |
| `timeline.json`         |       4 |

The domain types cover:

- Academic years
- Modules
- Events and event status
- Initiatives
- Members and team tiers
- Resources
- Articles
- Gallery media and gallery years
- Ecosystem topics and nodes
- Announcements
- Alumni profiles
- Achievements
- Impact statistics
- Timeline milestones
- About content
- All five form submission payload shapes

The mocks are intentionally realistic enough for pagination, filters, detail
routes, empty states, and edge cases. Most future-facing content is placeholder
content and must be replaced with approved club content.

## 9. Current copy and content state

Approved/source copy currently includes the broad About/vision/mission
material in `src/lib/mock-data/about.json`.

Examples of known placeholder material:

- Team members are named `Placeholder Member 01` through `Placeholder Member 04`
  in the Home preview
- Initiative, resource, article, ecosystem, achievement, alumni, gallery,
  timeline, and team records use placeholder names or copy
- Event descriptions, reports, speaker roles, and guest names include example
  or placeholder text
- All mock images are empty strings
- The site URL falls back to `https://edc-citk.example.edu`
- Social URLs are empty
- Registration URLs use `https://example.com/register`
- Timeline entries after establishment are placeholders

Real club content is still needed for:

- Vision and mission approval, if final copy differs
- Objectives
- Team hierarchy and member names
- Member photos and profiles
- Real numbers and impact statistics
- Advisor/faculty mentor names
- Initiatives and achievements
- Alumni records
- Event reports and media
- Gallery assets
- Approved resources
- Official domain and social links

## 10. Validation status

Verified on 2026-12-22:

| Command             | Result |
| ------------------- | ------ |
| `npm run typecheck` | Passed |
| `npm run lint`      | Passed |
| `npm run build`     | Passed |

The build:

- Compiled successfully
- Ran TypeScript successfully
- Generated 18 static pages
- Generated the `/`, `/about`, `/events`, 11 event detail pages,
  `/robots.txt`, and `/sitemap.xml`

Visual responsive testing, keyboard-only testing, Lighthouse, and axe audit
have not been recorded as complete in this repository.

## 11. Deviations and documentation mismatches

- `README.md` still describes Next.js 14, while `package.json` and the installed
  framework use Next.js 16.
- `docs/ROADMAP.md` and `docs/TODO.md` include the founding-date wording as
  30 July 2022, while the unresolved confirmation is 30 versus 31 July 2022.
  The actual code currently follows the 30 July 2022 blueprint value.
- The sitemap now derives static enabled paths from navigation and includes all
  event slugs, instead of a hardcoded list.
- The navigation work is uncommitted and therefore not yet represented in the
  branch history or pull request.
- `docs/TODO.md` still has several already-built foundation items checked, but
  live UI and quality items need to be verified manually before final status
  is claimed.

## 12. Next steps

### Immediate

1. Review the uncommitted P3 navigation changes.
2. Commit the navigation work with a conventional commit.
3. Open a pull request for `feat/p3-navigation`.
4. Update `README.md` to reflect Next.js 16 and the current data architecture.
5. Add or update the roadmap/TODO entries for navigation work only after PR
   review.

### Product build order

1. Confirm real club content and the founding date.
2. Collect and place official images and Alongbar's layouts.
3. Build T1 achievements.
4. Build T2 alumni.
5. Build T3 initiatives.
6. Build T4 connect forms.
7. Build T5 resources.
8. Upgrade remaining T6 navigation details and breadcrumbs.
9. Build T7 animated impact stats.
10. Build T8 team hierarchy and academic-year switcher.
11. Build T9 gallery.
12. Build T10 ecosystem diagram.
13. Build T13 ecosystem topic routes.
14. Add T14 event videos/results UI.
15. Complete T11 Home sections with featured initiatives, recent/past events,
    achievements, and advisors.
16. Optionally build T12 insights.
17. Optionally build T15 announcement banner.

### Final quality pass

- Check 360, 390, 768, 1024, 1280, and 1536 px layouts
- Complete keyboard-only walkthroughs and screen-reader spot checks
- Verify contrast and heading order
- Replace all placeholder copy, names, numbers, and images
- Audit Home and Events with Lighthouse and axe
- Add JSON-LD for Organization, Event, Article, and BreadcrumbList where
  applicable
- Ensure every dynamic route appears in the sitemap
- Add loading, empty, error, and not-found behavior for every list/detail route
- Run the full typecheck, lint, and build before each PR
- Do not enable any route until its page and navigation state are complete

### Backend integration, only after endpoints exist

- Meet with the backend lead to confirm endpoints, response shapes,
  pagination, errors, role names, media URLs, CORS, and environment variables
- Replace mock bodies in `src/lib/api/*.ts`
- Add shared fetch/error handling
- Add approved media hosts to Next.js image configuration
- Connect forms to real submit endpoints
- Reassess admin UI only for a later Phase 2 implementation

## 13. Open questions for the lead

1. Is the official founding date 30 July 2022 or 31 July 2022?
2. Are Alongbar's official Figma/screen exports available?
3. Which real About, vision, mission, objectives, and milestone text is approved?
4. Who owns and must approve team, achievements, statistics, and alumni data?
5. What is the official domain and are Instagram, LinkedIn, and Twitter URLs available?
6. Which route should be built next after P3 navigation?
7. Which placeholder names, events, and numbers are safe for development demos
   versus which must remain visibly marked "Placeholder"?
8. Is the P3 navigation implementation complete enough to commit and merge, or
   must desktop/mobile visual details be adjusted first?

## 14. Handoff report

### Files created / changed

The only new handoff file created for this summary is
`docs/HANDOFF.md`. The existing P3 navigation and layout work is in the
uncommitted files listed in section 2.

### Commands run

- `npm run typecheck` — passed
- `npm run lint` — passed
- `npm run build` — passed

### Acceptance and remaining work

The foundation, Home, About, Events listing/detail, typed mock data, shared UI,
layout shell, SEO essentials, and P3 navigation implementation are in place.
Future pages, real club content, responsive sign-off, accessibility audit,
performance audit, and backend integration remain open.

### What I built and why

I preserved a typed mock-data architecture so future EDC teams can replace data
sources without rewriting components. I centralized navigation so routes,
footer links, and sitemap entries cannot drift apart. I built the Home, About,
and Events experience around reusable section and UI primitives. I added
responsive and keyboard-aware navigation while keeping inactive routes disabled.
I documented placeholders and open decisions so the next contributor can avoid
inventing real club facts.
