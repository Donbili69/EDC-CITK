# Page template

Use this pattern for new App Router pages. The examples use the existing Events
API and shared UI; replace the route and data functions with the ones for your
page.

## List page

```tsx
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getEvents } from "@/lib/api/events";
import { requireRoute } from "@/lib/config/route-guard";

export const metadata: Metadata = {
  title: "Events",
  description: "Browse events from EDC CITK.",
};

export default async function EventsPage() {
  requireRoute("/events");
  const events = await getEvents();

  return (
    <>
      <PageHeader title="Events" intro="Browse events from EDC CITK." />
      <Section title="Event archive">
        {events.length === 0 ? (
          <p role="status">No events are available yet.</p>
        ) : (
          <ul className="divide-y divide-line border-y border-line">
            {events.map((event) => (
              <li key={event.slug} className="py-4">
                <h3 className="font-medium">{event.title}</h3>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </>
  );
}
```

## Detail page

Dynamic route `params` are promises in Next.js 16. Use the parent route in the
guard so all detail pages follow the parent navigation item's publishing flag.

```tsx
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getEventBySlug, getEvents } from "@/lib/api/events";
import { requireRoute } from "@/lib/config/route-guard";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((event) => ({ slug: event.slug }));
}

export default async function EventDetailPage({ params }: Props) {
  requireRoute("/events");
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  return (
    <article className="container-page py-12 md:py-16">
      <Breadcrumbs items={[{ label: "Events", href: "/events" }, { label: event.title }]} />
      <h1 className="mt-6 text-display-lg font-medium">{event.title}</h1>
      <p className="mt-4 max-w-prose text-ink-600">{event.description}</p>
    </article>
  );
}
```

## Data flow

Keep content in this order:

1. Define or extend its shape in `src/lib/types`.
2. Add typed mock records in `src/lib/mock-data`.
3. Read those records through an async function in `src/lib/api`.
4. Pass data into a reusable `src/components/sections` component.
5. Fetch from and compose that component in `src/app/<route>/page.tsx`.

Pages and components must not import mock JSON directly.

## Publishing a page

1. Build the page with mock data and the shared page patterns.
2. Get the Chief's approval of the real content before publishing it.
3. Flip the route's `enabled` flags in `src/lib/config/navigation.ts`.
4. Merge after checks pass.

## Page rules

- Do not enable a page that still contains placeholder text.
- Never add student names, contact details, roll numbers, or student lists.
- Do not hardcode content in JSX; read it through `lib/api`.
- Provide loading and empty states where the page loads or lists data.
- Check the page at mobile, tablet, and desktop widths, and complete a keyboard-only walkthrough.
