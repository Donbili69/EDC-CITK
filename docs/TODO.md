# EDC CITK Frontend: master to-do list

Scope: **frontend only, on mock data.** Backend, database, auth and real API
wiring belong to the planned V2 monolith and are out of scope here.
Source of truth: the EDC CITK Website Project Blueprint.

Legend: `[x]` done, `[ ]` open. `T#` = task brief in `docs/TASKS.md`.
Owner: **Lead** = frontend lead, **Dev A / B / C** = junior slots (names in
`docs/JUNIOR_INFO.md`).

---

## 0. Team setup (everyone, Week 1)

- [ ] Install Node 24, clone the repo, `npm install`, `cp .env.example .env.local`
- [ ] `npm run dev`, `npm run typecheck`, `npm run lint` all pass locally
- [ ] Read `README.md`, `docs/TASKS.md`, `docs/JUNIOR_INFO.md`
- [ ] Protect `main` on GitHub: pull request + passing CI + 1 review required
- [ ] Branch naming: `feat/<task-id>-<short-name>` (example: `feat/t1-achievements`)
- [ ] Create a GitHub Project board with one card per task
- [ ] Weekly 30-minute frontend sync (demo, blockers, next tasks)

## 1. Foundation (Lead)

- [x] Next.js + TypeScript + Tailwind, ESLint/Prettier, CI, husky hooks
- [x] Mock-data layer: `lib/types` -> `lib/mock-data` -> `lib/api`
- [x] UI kit: Button, Card, Badge, Modal, Tabs, Pagination, Input/Textarea/Select
- [x] Layout shell: Navbar (mobile menu), Footer
- [x] Error, loading and 404 pages; sitemap and robots
- [x] Navy brand theme on CSS-variable tokens
- [x] Central site config (`lib/config/site.ts`)
- [x] **L1** Add production route guard and standard page template
- [ ] Align layouts and tokens to the approved designs (screens/exports still needed)
- [x] **L2** Build shared `Alert`, `Search` input and `Skeleton` components (needed by T2, T4)
- [x] **L3** Add types + mock data for: Resource, Article, EcosystemTopic, Module, Announcement (so juniors are not blocked)
- [ ] **L4** Confirm the founding date with the lead; update only `siteConfig` and the first `timeline.json` entry
- [ ] **L5** Collect real content from the Chief/Asst. Chief: vision, mission, objectives, team structure, stats, photos
- [ ] **L6** Review pull requests within 24 hours

## 2. Pages, in sitemap order

### Home (T11)

- [x] Hero / EDC identity
- [x] Impact statistics (static)
- [x] Upcoming events
- [x] EDC ecosystem strip
- [x] Team preview
- [x] Final CTA (Join / Collaborate / Connect)
- [x] Short introduction
- [x] Featured initiatives (needs T3)
- [x] Recent / past events
- [x] Achievements preview (needs T1)
- [x] Advisors / faculty mentors preview (needs T8)

### About

- [x] About, Vision, Mission, Objectives, What EDC does
- [x] Journey timeline (current version, starts with the founding date)
- [ ] Replace placeholder copy with real text (L5)

### Events

- [x] Listing: Upcoming / Ongoing / Past tabs, year + category filters, pagination
- [x] Event detail: banner, date/venue, description, organizers, speakers, schedule, registration link, photos, report, related events
- [ ] **T14** Add videos and winners/results sections (type + mock data + UI) — deferred; no Phase 4 group was assigned to T14
- [ ] Past events stay reachable as an archive (verify after real data arrives)

### Initiatives (T3)

- [x] Listing page
- [x] Detail page: description, objective, activities, related events, impact, gallery, related resources

### Ecosystem

- [x] **T10** Interactive diagram: Students -> Ideas -> EDC -> Mentorship -> Competitions -> Industry -> Startups -> Alumni
- [x] **T13** Sub-pages: Students, Ideas & Innovation, Mentorship, Industry Connect, Alumni, Entrepreneurship

### Team (T8)

- [x] Hierarchy: Advisors -> Chief & Asst. Chief Convener -> Conveners & In-charges -> Coordinators
- [x] Faculty Mentors and Club's Advisors sections
- [x] Academic-year selector (reusable `AcademicYearSwitcher`)
- [x] Module/team filter (leadership stays visible)
- [x] Member card and member profile page
- [x] Optional LinkedIn / social links

### Alumni (T2)

- [x] Directory with search and graduation-year filter
- [x] Alumni profile page
- [x] Supports adding future batches (data-driven, no hardcoding)

### Achievements (T1)

- [x] Category filters + academic-year filter
- [x] Achievement card

### Resources (T5)

- [x] Categories: Documents, Guides, Templates, Other
- [x] Resource card with download link to placeholder file

### Insights (T12, optional for V1)

- [x] Article listing
- [x] Article detail page

### Gallery (T9)

- [x] Structure: Gallery -> Year -> Event -> Photos/Videos
- [x] Lightbox using `Modal`

### Connect (T4)

- [x] Hub page with five separate CTAs
- [x] Join EDC form (students)
- [x] Collaborate form (organizations / companies)
- [x] Invite / Workshop form (institutions)
- [x] Become a Mentor form
- [x] Contact form
- [x] Client-side validation, error and preview-only not-sent states (no data is sent or saved)

### Navigation and shared UI (T6)

- [x] Navbar dropdowns for nested groups; mobile accordion
- [x] `Breadcrumbs` on detail pages
- [x] Not every page in the main navbar (blueprint note)
- [x] **T15 (optional)** Announcement banner

## 3. Signature elements

- [x] Interactive ecosystem diagram (T10)
- [ ] Team structure as an organization visual (T8)
- [x] Academic-year switcher across Team / Events / Achievements / Gallery (T8, then reuse)
- [x] Animated impact stats, subtle, respects reduced motion (T7)
- [x] Dynamic event system
- [ ] **Journey timeline redesign** (end of project; keep the data contract)

## 4. Quality (continuous, final pass in Week 6)

- [x] Responsive browser smoke check across the built routes at 360, 390, 768, 1024 and 1280px
- [ ] Human visual review at mobile, tablet and desktop
- [ ] Keyboard-only walkthrough of every page; visible focus (selected interactions tested)
- [x] Colour contrast and heading order checked; images have alt text
- [x] Image usage and layout-shift risks reviewed; images go through `MediaImage`
- [ ] Run Lighthouse on Home and Events and review font loading/lazy-loading findings
- [x] SEO: page metadata and sitemap inclusion limited to enabled routes and their dynamic slugs
- [x] Error and empty states on every list and detail page
- [x] README and component notes up to date
- [ ] Analytics: leave a clearly marked spot for the script (final tool chosen with backend lead)
- [ ] Optional, beyond the blueprint: a few smoke tests for the shared UI kit

## 5. Backend integration readiness (frontend side only; blocked until endpoints exist)

- [ ] Meeting with backend lead: endpoints, response shapes, pagination, error format, role names, media URLs, dev API URL, CORS
- [ ] Add a small shared fetch helper with error handling in `lib/api`
- [ ] Replace each `lib/api/*.ts` function body with a real call; signatures stay the same
- [ ] Add the media host to `images.remotePatterns` in `next.config.js`
- [ ] Connect forms to the real submit endpoints

No backend, authentication, database, form persistence, or real network
integration is implemented in this frontend V1. Those items remain V2 monolith
work tracked under BE1–BE8.

- [ ] Admin Login and Dashboard UI (blueprint Phase 2; access: Super Admin for the main frontend and backend developers, Admin for Chief and Asst. Chief)

## 6. Launch prep

- [ ] Alongbar signs off the final look
- [ ] All placeholder copy, numbers and images replaced
- [ ] Decide frontend hosting and who deploys (with the backend lead)
- [ ] Domain, HTTPS, environment variables set
- [ ] Final review by the Chief and Asst. Chief
- [ ] Handover note so the next EDC team can take over

---

## Out of scope for this team

API and server code, database, authentication and RBAC enforcement, file
uploads, form storage, notifications, audit logs, backups.

## Original suggested schedule (planning history only)

This schedule is not the current work status or assignment list. Phase 4 page
work is complete except for deferred T14; use the checklists above for current
work.

| Week | Lead                                                    | Dev A               | Dev B                   | Dev C                 |
| ---- | ------------------------------------------------------- | ------------------- | ----------------------- | --------------------- |
| 1    | Setup, L2, L3, L1                                       | T1 Achievements     | T4 Connect forms        | T6 Navigation         |
| 2    | Reviews, L4/L5                                          | T2 Alumni           | T3 Initiatives          | T7 Animated stats     |
| 3    | Reviews                                                 | T9 Gallery (start)  | T5 Resources            | T14 deferred          |
| 4    | T8 Team (or review it)                                  | T9 Gallery (finish) | T13 Ecosystem sub-pages | T10 Ecosystem diagram |
| 5    | Reviews                                                 | T11 Home completion | Polish + fixes          | Polish + fixes        |
| 6    | Quality pass (section 4)                                | Fixes               | Fixes                   | Fixes                 |
| 7+   | V2 integration planning, timeline redesign, launch prep |                     |                         |                       |

With only two juniors, Dev C's tasks are split between Dev A and Dev B after
Week 3, and the schedule stretches by about two weeks.
