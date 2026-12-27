import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { UpcomingEvents } from "@/components/sections/UpcomingEvents";
import { RecentEvents } from "@/components/sections/RecentEvents";
import { InitiativesSection } from "@/components/sections/InitiativesSection";
import { EcosystemStrip } from "@/components/sections/EcosystemStrip";
import { AchievementPreview } from "@/components/sections/AchievementPreview";
import { AdvisorsPreview } from "@/components/sections/AdvisorsPreview";
import { FinalCta, TeamPreview } from "@/components/sections/TeamPreview";
import { HomeIntroduction } from "@/components/sections/HomeIntroduction";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { JsonLd } from "@/components/ui/JsonLd";
import { getFeaturedAchievements } from "@/lib/api/achievements";
import { getRecentEvents, getUpcomingEvents } from "@/lib/api/events";
import { getAboutContent } from "@/lib/api/about";
import { getEcosystemNodes } from "@/lib/api/ecosystem";
import { getImpactStats } from "@/lib/api/home";
import { getFeaturedInitiatives } from "@/lib/api/initiatives";
import { getAdvisorsPreview, getLeadershipPreview } from "@/lib/api/team";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} — ${siteConfig.fullName}` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.fullName}`,
    description: siteConfig.description,
    url: siteConfig.url,
    type: "website",
  },
};

export default async function HomePage() {
  const [events, recentEvents, initiatives, about, nodes, stats, achievements, team, advisors] =
    await Promise.all([
      getUpcomingEvents(3),
      getRecentEvents(3),
      getFeaturedInitiatives(3),
      getAboutContent(),
      getEcosystemNodes(),
      getImpactStats(),
      getFeaturedAchievements(3),
      getLeadershipPreview(5),
      getAdvisorsPreview(4),
    ]);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: siteConfig.fullName,
          alternateName: siteConfig.name,
          url: siteConfig.url,
          description: siteConfig.description,
          foundingDate: siteConfig.established,
          parentOrganization: {
            "@type": "CollegeOrUniversity",
            name: siteConfig.institute,
          },
        }}
      />
      <Hero headline={about.headline} nextEvent={events[0]} />
      {about.intro.trim() && <HomeIntroduction intro={about.intro} />}
      {stats.length > 0 && <ImpactStats stats={stats} showAboutLink />}
      <InitiativesSection initiatives={initiatives} title="Initiatives" showAllLink />
      <UpcomingEvents events={events} />
      <RecentEvents events={recentEvents} />
      {nodes.length > 0 && <EcosystemStrip nodes={nodes} />}
      <AchievementPreview achievements={achievements} />
      <TeamPreview members={team} />
      <AdvisorsPreview members={advisors} />
      <FinalCta />
    </>
  );
}
