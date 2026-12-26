import { Hero } from "@/components/sections/Hero";
import { UpcomingEvents } from "@/components/sections/UpcomingEvents";
import { RecentEvents } from "@/components/sections/RecentEvents";
import { InitiativesSection } from "@/components/sections/InitiativesSection";
import { EcosystemStrip } from "@/components/sections/EcosystemStrip";
import { FinalCta } from "@/components/sections/TeamPreview";
import { getRecentEvents, getUpcomingEvents } from "@/lib/api/events";
import { getAboutContent } from "@/lib/api/about";
import { getEcosystemNodes } from "@/lib/api/ecosystem";
import { getInitiatives } from "@/lib/api/initiatives";

export default async function HomePage() {
  const [events, recentEvents, initiatives, about, nodes] = await Promise.all([
    getUpcomingEvents(3),
    getRecentEvents(3),
    getInitiatives(),
    getAboutContent(),
    getEcosystemNodes(),
  ]);

  return (
    <>
      <Hero headline={about.headline} intro={about.intro} nextEvent={events[0]} />
      <RecentEvents events={recentEvents} />
      <InitiativesSection initiatives={initiatives} title="Initiatives" showAllLink />
      <UpcomingEvents events={events} />
      <EcosystemStrip nodes={nodes} />
      <FinalCta />
    </>
  );
}
