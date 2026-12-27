import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventCard } from "@/components/sections/EventCard";
import { ResourceCard } from "@/components/sections/ResourceCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { MediaImage } from "@/components/ui/MediaImage";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getRelatedEvents } from "@/lib/api/events";
import { getInitiatives, getInitiativeBySlug } from "@/lib/api/initiatives";
import { getResourcesByIds } from "@/lib/api/resources";
import { requireRoute } from "@/lib/config/route-guard";
import { formatAcademicYear } from "@/lib/utils/format";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const initiatives = await getInitiatives();
  return initiatives.map((initiative) => ({ slug: initiative.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const initiative = await getInitiativeBySlug(slug);
  if (!initiative) return { title: "Initiative not found" };

  const description = initiative.description ?? "Initiative details from EDC CITK.";
  return {
    title: initiative.title,
    description,
    alternates: { canonical: `/initiatives/${initiative.slug}` },
    openGraph: { title: initiative.title, description, url: `/initiatives/${initiative.slug}` },
  };
}

export default async function InitiativeDetailPage({ params }: Props) {
  requireRoute("/initiatives/[slug]");
  const { slug } = await params;
  const initiative = await getInitiativeBySlug(slug);
  if (!initiative) notFound();

  const [relatedEvents, relatedResources] = await Promise.all([
    getRelatedEvents(initiative.relatedEventSlugs ?? []),
    getResourcesByIds(initiative.relatedResourceIds ?? []),
  ]);

  return (
    <article>
      <PageHeader
        title={initiative.title}
        eyebrow={initiative.status === "proposed" ? "Proposed initiative" : "Initiative"}
        intro={initiative.description}
        meta={
          initiative.academicYear
            ? `Academic year ${formatAcademicYear(initiative.academicYear)}`
            : undefined
        }
      />
      <div className="container-page py-8 md:py-12">
        <Breadcrumbs
          items={[
            { label: "Initiatives", href: "/initiatives" },
            { label: initiative.title, href: `/initiatives/${initiative.slug}` },
          ]}
        />

        {initiative.objective && (
          <Section title="Objective" layout="split">
            <p className="max-w-prose text-ink-600">{initiative.objective}</p>
          </Section>
        )}

        {initiative.activities && initiative.activities.length > 0 && (
          <Section title="Activities" layout="split">
            <ul className="divide-y divide-line border-y border-line">
              {initiative.activities.map((activity) => (
                <li key={activity} className="py-3 text-ink-600">
                  {activity}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {initiative.impact && (
          <Section title="Impact" layout="split">
            <p className="max-w-prose text-ink-600">{initiative.impact}</p>
          </Section>
        )}

        {initiative.gallery && initiative.gallery.length > 0 && (
          <Section title="Gallery" layout="split">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {initiative.gallery.map((src, index) => (
                <MediaImage
                  key={`${initiative.slug}-image-${index}`}
                  src={src}
                  alt={`Placeholder image ${index + 1} for ${initiative.title}`}
                  aspect="4/3"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              ))}
            </div>
          </Section>
        )}

        {relatedEvents.length > 0 && (
          <Section title="Related events" layout="split">
            <div className="grid gap-5 sm:grid-cols-2">
              {relatedEvents.map((event) => (
                <EventCard key={event.slug} event={event} showStatus />
              ))}
            </div>
          </Section>
        )}

        {relatedResources.length > 0 && (
          <Section title="Related resources" layout="split">
            <div className="grid gap-5 sm:grid-cols-2">
              {relatedResources.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          </Section>
        )}
      </div>
    </article>
  );
}
