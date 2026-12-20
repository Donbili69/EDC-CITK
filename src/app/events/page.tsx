import type { Metadata } from "next";
import { EventsExplorer } from "@/components/sections/EventsExplorer";
import { PageHeader } from "@/components/ui/PageHeader";
import { getEvents, getEventYears, getEventCategories } from "@/lib/api/events";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming, ongoing and past events by EDC CITK, archived by academic year.",
};

export default async function EventsPage() {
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
        <EventsExplorer events={events} years={years} categories={categories} />
      </div>
    </>
  );
}
