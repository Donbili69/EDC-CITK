# Security

## Scope

This is a public, frontend-only repository. The site uses typed mock data and
does not implement a backend, authentication, authorization, database, or
secret-bearing server integrations. Do not add backend routes, credentials,
student records, or private operational data here.

## Response headers

`next.config.js` sets `X-Content-Type-Options`, `X-Frame-Options`,
`Referrer-Policy`, `Permissions-Policy`, and HSTS on all paths. A
Content-Security-Policy-Report-Only policy is added in production so violations
can be observed before any enforcement decision. Review browser console and
deployment reports for legitimate violations before considering enforcement.

HSTS requires HTTPS in production. Confirm the production domain and TLS
configuration before deployment.

## Dependencies

- Avoid adding dependencies unless the lead approves a requirement that cannot
  be met with the existing platform.
- Review dependency update and security alerts before merging updates.
- Run the repository's typecheck, lint, and production build checks for changes.
- Review dependency changes in the manifest and lockfile as a single, deliberate
  update; do not apply automated fixes without reviewing their changes.

## Public data and consent

Never add student names, email addresses, roll numbers, or lists to this
repository. Publish member names or photos only after the lead confirms consent.
Use clearly marked placeholders until content is approved. Check mock data,
documents, screenshots, and generated files before opening a pull request.

## Repository access

- Protect the default branch: require pull requests, passing CI checks, and
  review before merging.
- Require contributors to enable GitHub two-factor authentication.
- Limit repository write access to trusted contributors and review access
  periodically.

## If data or a secret is exposed

1. Notify the project lead immediately and identify the affected file,
   deployment, or commit without reposting the exposed value.
2. For a secret, revoke or rotate it immediately with the service that issued it.
   Check for unauthorized use and replace any dependent deployment configuration.
3. For personal or non-public data, remove it from the published surface as soon
   as possible and ask the repository/platform maintainers to help address
   cached copies and public history.
4. Do not attempt a history rewrite or force-push without explicit direction
   from the repository owner.
5. Record what was exposed, when it was discovered, containment steps, and any
   follow-up required. Do not include the secret or personal data in the report.

## V1 route and form behavior

- Phase 4 routes use typed mock data. Routes with `enabled: false` are hidden by
  the route guard only when the deployment sets `NEXT_PUBLIC_SITE_ENV=production`
  at build time.
- Connect forms perform client-side validation and show a preview-only notice;
  they do not send or save form data. The approved club contact email is still
  pending confirmation.
- Authentication, authorization, rate limiting, CSRF protection, session
  security, and server-side input validation are not implemented here. They
  remain backend work tracked under V2 monolith items BE1–BE8.
