import type { Metadata } from "next";
import { Suspense } from "react";
import { EventsExplorer } from "@/components/sections/EventsExplorer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { getEvents, getEventYears, getEventCategories } from "@/lib/api/events";
import { requireRoute } from "@/lib/config/route-guard";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming, ongoing and past events by EDC CITK, archived by academic year.",
  alternates: { canonical: "/events" },
  openGraph: {
    title: "Events",
    description: "Upcoming, ongoing and past events by EDC CITK, archived by academic year.",
    url: "/events",
    type: "website",
  },
};

export default async function EventsPage() {
  requireRoute("/events");
  const [events, years, categories] = await Promise.all([
    getEvents(),
    getEventYears(),
    getEventCategories(),
  ]);

  return (
    <>
      <PageHeader
        title="Events"
        intro="Upcoming, ongoing and past events, archived by academic year."
      />
      <div className="container-page py-10 md:py-12">
        <Suspense
          fallback={
            <div aria-busy="true" className="space-y-6">
              <Skeleton className="h-11 w-full" />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <Skeleton className="h-64" />
                <Skeleton className="h-64" />
                <Skeleton className="h-64" />
              </div>
            </div>
          }
        >
          <EventsExplorer events={events} years={years} categories={categories} />
        </Suspense>
      </div>
    </>
  );
}
