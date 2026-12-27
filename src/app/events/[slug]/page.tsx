import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { MediaImage } from "@/components/ui/MediaImage";
import { EventCard } from "@/components/sections/EventCard";
import { EventStatusBadge } from "@/components/sections/EventStatusBadge";
import { requireRoute } from "@/lib/config/route-guard";
import { siteConfig } from "@/lib/config/site";
import { getEvents, getEventBySlug, getRelatedEvents } from "@/lib/api/events";
import { formatAcademicYear, formatDate } from "@/lib/utils/format";

// Next 15+/16: route params arrive as a Promise and must be awaited.
type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: "Event not found" };
  const description = event.description.slice(0, 160);
  const url = `/events/${event.slug}`;
  return {
    title: event.title,
    description,
    alternates: { canonical: url },
    openGraph: { title: event.title, description, url, type: "website" },
  };
}

function DetailSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-8">
      <h2 className="text-display-md font-medium">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default async function EventDetailPage({ params }: Props) {
  requireRoute("/events");
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const related = await getRelatedEvents(event.relatedEventSlugs);
  const canRegister = event.registrationUrl && event.status !== "past";

  return (
    <article className="container-page py-12 md:py-16">
      <Breadcrumbs
        items={[
          { label: "Events", href: "/events" },
          { label: event.title, href: `/events/${event.slug}` },
        ]}
      />
      <MediaImage
        src={event.coverImage}
        alt={`Banner for ${event.title}`}
        aspect="16/9"
        className="mt-6 md:max-w-3xl"
      />

      <header className="mt-8">
        <div className="flex flex-wrap gap-2">
          <EventStatusBadge status={event.status} />
          <Badge tone="signal">{event.category}</Badge>
        </div>
        <h1 className="mt-4 max-w-[24ch] break-words text-display-lg font-medium">{event.title}</h1>

        <dl className="mt-6 grid gap-4 text-small sm:grid-cols-3">
          <div>
            <dt className="text-ink-600">Date</dt>
            <dd className="mt-0.5 font-medium">
              {event.endDate
                ? `${formatDate(event.date)}–${formatDate(event.endDate)}`
                : formatDate(event.date)}
            </dd>
          </div>
          {event.venue && (
            <div>
              <dt className="text-ink-600">Venue</dt>
              <dd className="mt-0.5 font-medium">{event.venue}</dd>
            </div>
          )}
          <div>
            <dt className="text-ink-600">Academic year</dt>
            <dd className="mt-0.5 font-medium">{formatAcademicYear(event.academicYear)}</dd>
          </div>
        </dl>

        {canRegister && event.registrationUrl && (
          <Button href={event.registrationUrl} className="mt-6">
            Register
          </Button>
        )}
      </header>

      <div className="mt-10">
        <DetailSection title="About this event">
          <p className="max-w-prose text-ink-600">{event.description}</p>
        </DetailSection>

        {event.schedule.length > 0 && (
          <DetailSection title="Schedule">
            <ol className="divide-y divide-line border border-line">
              {event.schedule.map((s) => (
                <li key={s.time} className="flex gap-6 px-4 py-3 text-small">
                  <span className="w-24 shrink-0 font-medium">{s.time}</span>
                  <span className="min-w-0 break-words text-ink-600">{s.item}</span>
                </li>
              ))}
            </ol>
          </DetailSection>
        )}

        {event.speakers.length > 0 && (
          <DetailSection title="Speakers & guests">
            <ul className="grid gap-4 sm:grid-cols-2">
              {event.speakers.map((s) => (
                <li key={s.name} className="border border-line p-4">
                  <div className="font-medium">{s.name}</div>
                  <div className="text-small text-ink-600">{s.role}</div>
                </li>
              ))}
            </ul>
          </DetailSection>
        )}

        {event.organizers.length > 0 && (
          <DetailSection title="Organizers">
            <p className="text-ink-600">{event.organizers.join(", ")}</p>
          </DetailSection>
        )}

        {event.gallery.length > 0 && (
          <DetailSection title="Photos">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {event.gallery.map((src, index) => (
                <MediaImage
                  key={`${index}-${src}`}
                  src={src}
                  alt={`Photo ${index + 1} from ${event.title}`}
                  aspect="4/3"
                />
              ))}
            </div>
          </DetailSection>
        )}

        {event.report && (
          <DetailSection title="Event report">
            <p className="max-w-prose text-ink-600">{event.report}</p>
          </DetailSection>
        )}

        {related.length > 0 && (
          <DetailSection title="Related events">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((e) => (
                <EventCard key={e.slug} event={e} showStatus />
              ))}
            </div>
          </DetailSection>
        )}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: event.title,
          description: event.description,
          startDate: event.date,
          endDate: event.endDate ?? event.date,
          eventStatus:
            event.status === "past"
              ? "https://schema.org/EventCompleted"
              : "https://schema.org/EventScheduled",
          url: new URL(`/events/${event.slug}`, siteConfig.url).toString(),
          ...(event.venue ? { location: { "@type": "Place", name: event.venue } } : {}),
          ...(event.coverImage.startsWith("/")
            ? { image: new URL(event.coverImage, siteConfig.url).toString() }
            : {}),
        }}
      />
    </article>
  );
}
