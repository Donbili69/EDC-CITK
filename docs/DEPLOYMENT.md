# Deployment

## Build

Use the Node major recorded in `.nvmrc` (24). From the repository root, install
the locked dependencies and build the production output:

```sh
npm ci
npm run build
```

Run `npm run typecheck` and `npm run lint` before the build in CI or a manual
release check.

## Environment variables

The repository's [.env.example](../.env.example) lists the expected environment
variable names and placeholders. Copy that file to a local ignored environment
file when a variable is needed, and configure the same variable names in the
deployment platform. Do not place real values in `.env.example` or source
control. The application currently uses typed mock data, so future backend
variables are not required for the current build.

Set `NEXT_PUBLIC_SITE_ENV=production` in the production build environment. The
route guard returns 404 for routes whose navigation flags are disabled when
this value is exactly `production`. Leave it unset in development and previews
that need to show unpublished pages; those environments must not be treated as
the public production site.

## Pull request previews

Each pull request can run the same install, typecheck, lint and build steps,
then publish the build as a preview. The preview is intended to be read-only:
forms remain local placeholders and no backend service is required. Preview
configuration should use placeholder-safe environment values.

## Hosting shape

The current build is a Next.js server build, not a static export. Use a
Node-capable platform that supports the App Router, the generated
`robots.txt` and `sitemap.xml` routes, and the production image optimizer. This
document does not select or recommend a provider.

## Rollback

Redeploy the previous known-good build artifact or revert the merge commit and
run the normal build again. Confirm the same Node major and environment variable
names during rollback.

## Static hosting caveat

`npm run build` produces a Next.js server build (`.next/`), not a folder of
plain static files. Hosting on a static-only platform would require enabling
`output: "export"` in `next.config.js`, a frozen file that needs the lead's
approval. Static export also has constraints for dynamic routes and the
default `next/image` optimizer. Gallery and team pages are implemented, but
their media remains placeholder content; choose and verify the hosting model
before production deployment.
