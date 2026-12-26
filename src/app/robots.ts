import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { siteConfig } from "@/lib/config/site";

export default async function robots(): Promise<MetadataRoute.Robots> {
  await connection();

  if (process.env.NEXT_PUBLIC_SITE_ENV !== "production") {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
