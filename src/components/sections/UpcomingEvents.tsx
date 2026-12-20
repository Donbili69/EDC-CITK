import type { EventSummary } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { EventCard } from "@/components/sections/EventCard";
import { Section } from "@/components/ui/Section";

export function UpcomingEvents({ events }: { events: EventSummary[] }) {
  if (events.length === 0) return null;

  return (
    <Section>
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-display-md font-medium">Upcoming events</h2>
          <Button href="/events" variant="ghost" className="hidden px-0 md:inline-flex">
            View all events
          </Button>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </div>

        <Button href="/events" variant="ghost" className="mt-6 w-full md:hidden">
          View all events
        </Button>
      </div>
    </Section>
  );
}
