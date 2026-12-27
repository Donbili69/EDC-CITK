import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Card } from "@/components/ui/Card";
import { MediaImage } from "@/components/ui/MediaImage";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getGalleryEvents, getGalleryMedia, getGalleryYears } from "@/lib/api/gallery";
import { requireRoute } from "@/lib/config/route-guard";
import { formatAcademicYear, formatDate } from "@/lib/utils/format";

type Props = { params: Promise<{ year: string }> };

export async function generateStaticParams() {
  const years = await getGalleryYears();
  return years.map((year) => ({ year: year.year }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params;
  const availableYears = await getGalleryYears();
  if (!availableYears.some((item) => item.year === year)) {
    return { title: "Gallery year not found" };
  }

  const title = `Gallery ${formatAcademicYear(year)}`;
  const description = `Browse EDC CITK event galleries from the ${formatAcademicYear(year)} academic year.`;
  return {
    title,
    description,
    alternates: { canonical: `/gallery/${year}` },
    openGraph: { title, description, url: `/gallery/${year}` },
  };
}

export default async function GalleryYearPage({ params }: Props) {
  requireRoute("/gallery/[year]");
  const { year } = await params;
  const years = await getGalleryYears();
  const summary = years.find((item) => item.year === year);
  if (!summary) notFound();
  const events = await getGalleryEvents(year);
  const entries = await Promise.all(
    events.map(async (event) => {
      const media = await getGalleryMedia(year, event.slug);
      return { event, cover: media.find((item) => item.type === "photo"), count: media.length };
    }),
  );

  return (
    <article>
      <PageHeader
        title={formatAcademicYear(year)}
        eyebrow="Gallery archive"
        intro={`${summary.eventCount} events · ${summary.mediaCount} media items`}
      />
      <div className="container-page py-8">
        <Breadcrumbs
          items={[
            { label: "Gallery", href: "/gallery" },
            { label: formatAcademicYear(year), href: `/gallery/${year}` },
          ]}
        />
      </div>
      <Section title="Events">
        {entries.length === 0 ? (
          <p className="py-12 text-ink-600" role="status">
            No event galleries are available for this year.
          </p>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {entries.map(({ event, cover, count }) => (
              <li key={event.slug}>
                <Link
                  href={`/gallery/${year}/${event.slug}`}
                  className="block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                >
                  <Card className="h-full p-4 transition-colors hover:border-ink/40">
                    <MediaImage
                      src={cover?.src ?? event.coverImage}
                      alt={`Gallery cover for ${event.title}`}
                      aspect="16/9"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                    <h3 className="mt-4 text-body font-medium">{event.title}</h3>
                    <p className="mt-2 text-small text-ink-600">{formatDate(event.date)}</p>
                    <p className="mt-1 text-micro text-ink-600">{count} media items</p>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </article>
  );
}
