import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config/site";
import { getEnabledPaths, isRouteEnabled } from "@/lib/config/navigation";
import { getEvents } from "@/lib/api/events";
import { getInitiatives } from "@/lib/api/initiatives";
import { getAcademicYears } from "@/lib/api/academic-years";
import { getTeam } from "@/lib/api/team";
import { getGalleryEvents, getGalleryYears } from "@/lib/api/gallery";
import { getEcosystemTopics } from "@/lib/api/ecosystem";
import { getArticles } from "@/lib/api/articles";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [events, initiatives, teamYears, galleryYears] = await Promise.all([
    isRouteEnabled("/events") ? getEvents() : Promise.resolve([]),
    isRouteEnabled("/initiatives/[slug]") ? getInitiatives() : Promise.resolve([]),
    isRouteEnabled("/team/[id]") ? getAcademicYears() : Promise.resolve([]),
    isRouteEnabled("/gallery/[year]") || isRouteEnabled("/gallery/[year]/[eventSlug]")
      ? getGalleryYears()
      : Promise.resolve([]),
  ]);
  const team = (await Promise.all(teamYears.map((year) => getTeam(year.id)))).flat();
  const galleryEvents = isRouteEnabled("/gallery/[year]/[eventSlug]")
    ? (await Promise.all(galleryYears.map((year) => getGalleryEvents(year.year)))).flat()
    : [];
  const ecosystemTopics = (await getEcosystemTopics()).filter((topic) =>
    isRouteEnabled(`/ecosystem/${topic.slug}`),
  );
  const articles = isRouteEnabled("/insights/[slug]") ? await getArticles() : [];
  const routes = [
    ...getEnabledPaths(),
    ...events.map((event) => `/events/${event.slug}`),
    ...initiatives.map((initiative) => `/initiatives/${initiative.slug}`),
    ...team.map((member) => `/team/${member.id}`),
    ...(isRouteEnabled("/gallery/[year]")
      ? galleryYears.map((year) => `/gallery/${year.year}`)
      : []),
    ...galleryEvents.map((event) => `/gallery/${event.academicYear}/${event.slug}`),
    ...ecosystemTopics.map((topic) => `/ecosystem/${topic.slug}`),
    ...articles.map((article) => `/insights/${article.slug}`),
  ];

  return Array.from(new Set(routes)).map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
    lastModified: new Date(),
  }));
}
