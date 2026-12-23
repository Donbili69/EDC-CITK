import { Hero } from "@/components/sections/Hero";
import { UpcomingEvents } from "@/components/sections/UpcomingEvents";
import { EcosystemStrip } from "@/components/sections/EcosystemStrip";
import { FinalCta } from "@/components/sections/TeamPreview";
import { getUpcomingEvents } from "@/lib/api/events";
import { getAboutContent } from "@/lib/api/about";
import { getEcosystemNodes } from "@/lib/api/ecosystem";

export default async function HomePage() {
  const [events, about, nodes] = await Promise.all([
    getUpcomingEvents(3),
    getAboutContent(),
    getEcosystemNodes(),
  ]);

  return (
    <>
      <Hero headline={about.headline} intro={about.intro} nextEvent={events[0]} />
      <UpcomingEvents events={events} />
      <EcosystemStrip nodes={nodes} />
      <FinalCta />
    </>
  );
}
