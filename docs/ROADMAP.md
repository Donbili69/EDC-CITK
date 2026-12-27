# Frontend roadmap

Frontend only. Backend, auth, the database and real API wiring belong to the
backend developer. We build against typed mock data in `lib/mock-data` and swap
the bodies of `lib/api` functions later.

Source of truth: the EDC CITK Website Project Blueprint. If this repo and the
blueprint disagree, the blueprint wins; raise it with the lead.

## V1 implementation status

The Phase 4 page groups and Phase 5 code-level quality pass are implemented
against typed mock data. Newly added routes remain disabled until their real
content is approved. See `docs/TODO.md` for remaining reviews and open content
decisions.

## Done

- Foundation: Next.js, TypeScript, Tailwind, ESLint/Prettier, CI
- UI kit: Button, Card, Badge, Modal, Tabs, Pagination, Input/Textarea/Select
- Layout: Navbar, Footer
- Reference patterns: About (static page), Events listing (list + filters +
  pagination), Event detail (detail page)
- Home: all remaining blueprint sections
- V1 pages: Achievements, Alumni, Initiatives, Resources, Team, Gallery,
  Ecosystem, Connect, and optional Insights
- Route guard and reusable page template for unpublished routes
- Accessibility, metadata/structured data, image/layout-shift and responsive
  code-level reviews; final human audits remain open
- Provisional dark theme on CSS-variable tokens

## Open tasks

See `docs/TODO.md` (master checklist and schedule), `docs/TASKS.md` (task briefs)
and `docs/JUNIOR_INFO.md` (team note).

## Lead-owned

- Align design tokens with the official brand and the Figma designs when
  they arrive (only `tailwind.config.ts` + `globals.css` should change)
- Code review and merges
- Decide ownership of Admin Login / Dashboard screens (blueprint Phase 2)

## Deferred to the end of the project

- Journey timeline redesign (keep the `TimelineMilestone` data contract;
  its first entry uses the approved founding-date source)
- Tailwind 4 migration
- Light/dark toggle (light tokens already exist)
- Filters saved in the URL
- Replace all placeholder copy, numbers and images with real content
  (including confirming the club's full name in the footer)
- Complete the keyboard-only, screen-reader/axe, visual and Lighthouse reviews
- Implement T14 event videos/results if approved; it was deferred from this V1
  work

## Decisions log

- **Brand:** navy blue represents EDC CITK. Default theme is neutral
  background + dark text + navy primary (`--signal`), with amber (`--spark`)
  as the single sparing accent. Dark theme exists but is optional/parked.
- **Design source:** layouts by Alongbar (UI/UX). He does not have the
  official Figma file on the EDC email account. We need his screens or an
  export so pages can be matched to his layout, not guessed.
- **Naming:** "EDC CITK" is the everyday name (institute norms, avoids typos).
  Use "Entrepreneurship Development Club (EDC), CITK" only in formal places.
  Both live in `lib/config/site.ts`.
- **Admin access (policy, not a build order):** Super Admin access for the
  main frontend developer and main backend developer; Admin access for the
  Chief and Asst. Chief Convener. Admin UI and backend auth/API belong to the
  V2 monolith and are not implemented here.
- **OPEN: founding date.** Confirmation is still needed. The only sources are
  `siteConfig.established` and the first entry of
  `lib/mock-data/timeline.json`; do not duplicate the date elsewhere.
