import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { MediaImage } from "@/components/ui/MediaImage";
import { getGalleryEvents, getGalleryMedia, getGalleryYears } from "@/lib/api/gallery";
import { requireRoute } from "@/lib/config/route-guard";
import { formatAcademicYear } from "@/lib/utils/format";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse EDC CITK event photos and videos by academic year.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery",
    description: "Browse EDC CITK event photos and videos by academic year.",
    url: "/gallery",
  },
};

export default async function GalleryPage() {
  requireRoute("/gallery");
  const years = await getGalleryYears();
  const entries = await Promise.all(
    years.map(async (year) => {
      const events = await getGalleryEvents(year.year);
      const allMedia = (
        await Promise.all(events.map((event) => getGalleryMedia(year.year, event.slug)))
      ).flat();
      return {
        year,
        cover: allMedia.find((media) => media.type === "photo"),
      };
    }),
  );

  return (
    <>
      <PageHeader title="Gallery" intro="Explore EDC CITK event media by academic year." />
      <Section title="Academic year archive">
        {entries.length === 0 ? (
          <p className="py-12 text-ink-600" role="status">
            No gallery media is available yet.
          </p>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {entries.map(({ year, cover }) => (
              <li key={year.year}>
                <Link
                  href={`/gallery/${year.year}`}
                  className="block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                >
                  <Card className="h-full p-4 transition-colors hover:border-ink/40">
                    <MediaImage
                      src={cover?.src}
                      alt={`Gallery cover for ${formatAcademicYear(year.year)}`}
                      aspect="16/9"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                    <h3 className="mt-4 text-display-md font-medium">
                      {formatAcademicYear(year.year)}
                    </h3>
                    <p className="mt-2 text-small text-ink-600">
                      {year.eventCount} events · {year.mediaCount} media items
                    </p>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </>
  );
}
