import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config/site";
import { getEnabledPaths } from "@/lib/config/navigation";
import { getEvents } from "@/lib/api/events";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const events = await getEvents();
  const routes = [...getEnabledPaths(), ...events.map((event) => `/events/${event.slug}`)];

  return Array.from(new Set(routes)).map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
    lastModified: new Date(),
  }));
}
