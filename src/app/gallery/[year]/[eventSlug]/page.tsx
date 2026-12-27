import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GalleryLightbox } from "@/components/sections/GalleryLightbox";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import { getGalleryEvents, getGalleryMedia, getGalleryYears } from "@/lib/api/gallery";
import { requireRoute } from "@/lib/config/route-guard";
import { formatAcademicYear } from "@/lib/utils/format";

type Props = { params: Promise<{ year: string; eventSlug: string }> };

async function getGalleryEvent(year: string, eventSlug: string) {
  const availableYears = await getGalleryYears();
  if (!availableYears.some((item) => item.year === year)) return null;
  const events = await getGalleryEvents(year);
  return events.find((event) => event.slug === eventSlug) ?? null;
}

export async function generateStaticParams() {
  const years = await getGalleryYears();
  const entries = await Promise.all(
    years.map(async ({ year }) => {
      const events = await getGalleryEvents(year);
      return events.map((event) => ({ year, eventSlug: event.slug }));
    }),
  );
  return entries.flat();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year, eventSlug } = await params;
  const event = await getGalleryEvent(year, eventSlug);
  if (!event) return { title: "Event gallery not found" };

  const description = `Photos and videos from ${event.title}.`;
  const url = `/gallery/${year}/${event.slug}`;
  return {
    title: event.title,
    description,
    alternates: { canonical: url },
    openGraph: { title: event.title, description, url },
  };
}

export default async function GalleryEventPage({ params }: Props) {
  requireRoute("/gallery/[year]/[eventSlug]");
  const { year, eventSlug } = await params;
  const [event, media] = await Promise.all([
    getGalleryEvent(year, eventSlug),
    getGalleryMedia(year, eventSlug),
  ]);
  if (!event || media.length === 0) notFound();

  return (
    <article>
      <PageHeader title={event.title} eyebrow="Event gallery" />
      <div className="container-page py-8">
        <Breadcrumbs
          items={[
            { label: "Gallery", href: "/gallery" },
            { label: formatAcademicYear(year), href: `/gallery/${year}` },
            { label: event.title, href: `/gallery/${year}/${eventSlug}` },
          ]}
        />
      </div>
      <section className="container-page pb-12 md:pb-16">
        <h2 className="sr-only">Photos and videos</h2>
        <GalleryLightbox media={media} />
      </section>
    </article>
  );
}
