# EDC CITK Frontend Handoff

Last updated: 2026-12-26

## Current state

V1 Phase 4 page groups and the Phase 5 code-level quality pass are implemented
in this frontend against typed mock data. The repository does not implement a
backend, database, authentication, form persistence, or real API calls.

There are 25 `page.tsx` files. The latest production build generated 96 routes,
including mock-data-driven dynamic pages. Newly added routes remain disabled
until real content is approved; do not enable them as a substitute for content
approval.

## Routes

- `/` — Home
- `/about` — About, vision, mission, objectives and journey
- `/achievements` — achievement directory
- `/alumni`, `/alumni/[id]` — alumni directory and profiles
- `/connect` and `/connect/{join,collaborate,invite,mentor,contact}` — local,
  preview-only forms
- `/ecosystem`, `/ecosystem/[topic]` — ecosystem diagram and topic pages
- `/events`, `/events/[slug]` — event archive and details
- `/gallery`, `/gallery/[year]`, `/gallery/[year]/[eventSlug]` — gallery views
- `/initiatives`, `/initiatives/[slug]` — initiative listing and details
- `/insights`, `/insights/[slug]` — article listing and details
- `/resources` — resource library
- `/team`, `/team/[id]` — team directory and profiles
- `/robots.txt`, `/sitemap.xml` — generated metadata routes

Navigation and route publishing flags live in `src/lib/config/navigation.ts`.
About, Events, and the Initiatives listing are enabled. New routes, including
detail routes, are disabled. The production route guard enforces disabled flags
when `NEXT_PUBLIC_SITE_ENV=production`; set this in the production build
environment.

## Architecture and content

Keep the data flow in this order:

1. `src/lib/types`
2. `src/lib/mock-data`
3. `src/lib/api`
4. `src/components/sections`
5. `src/app/<route>/page.tsx`

Page components must not import mock JSON directly. Use the shared UI and
section components documented in `docs/COMPONENTS.md`; follow
`docs/PAGE_TEMPLATE.md` when adding routes. All people, event media, statistics,
and future-facing content remain placeholders until approved. Do not add
student names, contact details, roll numbers, or student lists.

Connect forms validate on the client and show an honest preview-only alert.
They do not send or save data. The approved club contact email has not yet been
confirmed, so the alert currently says it is pending rather than inventing an
address.

## V2 boundary and deferred work

Authentication, authorization, rate limiting, CSRF protection, session
security, server-side input validation, databases, and real API integration
are not implemented here. They are V2 monolith work tracked under BE1–BE8.
T14 event videos/results UI is deferred. The journey timeline redesign and
official design alignment also remain open.

## Verification

Latest final gates passed sequentially:

- `npm run typecheck`
- `npm run lint`
- `npm run build`

The build generated 96 routes. `npm audit --omit=dev` reported zero
vulnerabilities. The source checks for inline HTML injection, direct
`next/image` usage outside `MediaImage`, hardcoded key patterns, student email
domains, and roll-number patterns passed. Responsive browser smoke checks
covered 25 representative page paths at 360, 390, 768, 1024, and 1280px with
no route failures or horizontal overflow.

Keyboard/browser checks covered event-tab navigation, mobile-menu Escape and
focus return, gallery-lightbox Escape and focus return, and Connect form
validation and preview feedback. A human visual review, full keyboard-only
walkthrough, screen-reader/axe review, and Lighthouse run remain outstanding.

## Next steps

1. Obtain approved club copy, images, member consent, and the official contact
   email; resolve the founding-date open item with the lead.
2. Complete visual, keyboard-only, screen-reader/axe, and Lighthouse reviews.
3. Keep new route flags disabled until their content is approved, then review
   each route and its sitemap inclusion before publishing.
4. Keep backend and security implementation in the separate V2 monolith scope.

See `docs/TODO.md` for the current checklist, `docs/SECURITY.md` for frontend
security boundaries, and `docs/LAUNCH_CHECKLIST.md` for launch approvals.
