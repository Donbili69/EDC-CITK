import { notFound } from "next/navigation";
import { isRouteEnabled } from "@/lib/config/navigation";

// Production returns a 404 for unpublished routes; development stays previewable. The host must set NEXT_PUBLIC_SITE_ENV=production.
export function requireRoute(path: string): void {
  if (process.env.NEXT_PUBLIC_SITE_ENV === "production" && !isRouteEnabled(path)) {
    notFound();
  }
}
