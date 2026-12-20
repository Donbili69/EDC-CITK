import { Hero } from "@/components/sections/Hero";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { UpcomingEvents } from "@/components/sections/UpcomingEvents";
import { EcosystemStrip } from "@/components/sections/EcosystemStrip";
import { TeamPreview, FinalCta } from "@/components/sections/TeamPreview";
import { getUpcomingEvents } from "@/lib/api/events";
import { getAboutContent } from "@/lib/api/about";
import { getImpactStats } from "@/lib/api/home";
import { getEcosystemNodes } from "@/lib/api/ecosystem";
import { getLeadershipPreview } from "@/lib/api/team";

export default async function HomePage() {
  const [stats, events, about, nodes, team] = await Promise.all([
    getImpactStats(),
    getUpcomingEvents(3),
    getAboutContent(),
    getEcosystemNodes(),
    getLeadershipPreview(4),
  ]);

  return (
    <>
      <Hero headline={about.headline} intro={about.intro} nextEvent={events[0]} />
      <ImpactStats stats={stats} />
      <UpcomingEvents events={events} />
      <EcosystemStrip nodes={nodes} />
      <TeamPreview members={team} />
      <FinalCta />
    </>
  );
}
