# Launch checklist

## Content and approval

- [ ] Confirm all public copy, initiative descriptions, event information, and
      media are approved.
- [ ] Keep unapproved details clearly marked as placeholders or omit them.
- [ ] Confirm the founding date with the lead. Update it only in
      `src/lib/config/site.ts` and the first entry of
      `src/lib/mock-data/timeline.json`.
- [ ] Confirm consent before publishing any member name or photo.
- [ ] Confirm no student names, emails, roll numbers, or lists are present in
      source, documents, screenshots, or build artifacts.

## Environment, domain, and transport

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin.
- [ ] Set `NEXT_PUBLIC_SITE_ENV=production` only for the public production site.
- [ ] Configure the approved domain and verify HTTPS and certificate renewal.
- [ ] Confirm canonical metadata, sitemap URLs, and redirects use the canonical
      HTTPS domain.

## Security checks

- [ ] Deploy to a staging or preview environment and inspect headers with
      `curl -I https://<deployment-host>/`.
- [ ] Verify `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
      `Permissions-Policy`, HSTS, and production CSP Report-Only are present.
- [ ] Review browser console and CSP reports for violations before enforcing a
      Content Security Policy.
- [ ] Verify `robots.txt` disallows indexing outside production and permits
      crawling with a sitemap in production.

## Quality checks

- [ ] Run `pnpm typecheck`, `pnpm lint`, and `pnpm build`.
- [ ] Run Lighthouse for Home and Events; resolve launch-blocking findings.
- [ ] Complete a keyboard-only walkthrough of every enabled route.
- [ ] Check the site on a phone-sized viewport and verify there is no horizontal
      overflow, blocked navigation, or unreadable content.
- [ ] Verify all page metadata, links, loading/error/empty states, and sitemap
      entries.

## Deploy and rollback

- [ ] Deploy the reviewed release to the production hosting environment.
- [ ] Smoke-test Home, About, Events, event details, Initiatives, `robots.txt`,
      and `sitemap.xml` over HTTPS.
- [ ] After approval, create the `v0.1.0` release tag.
- [ ] Document the currently deployed release and rollback target.
- [ ] If a launch issue occurs, redeploy the last known-good release and verify
      the rollback over HTTPS.
