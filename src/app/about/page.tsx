import type { Metadata } from "next";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getAboutContent, getTimeline } from "@/lib/api/about";
import { getImpactStats } from "@/lib/api/home";
import { requireRoute } from "@/lib/config/route-guard";
import { siteConfig } from "@/lib/config/site";
import { formatDate } from "@/lib/utils/format";

const since = formatDate(siteConfig.established);

export const metadata: Metadata = {
  title: "About",
  description: `About the Entrepreneurship Development Club, CITK: vision, mission, objectives and journey since ${since}.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About EDC CITK",
    description: `About the Entrepreneurship Development Club, CITK: vision, mission, objectives and journey since ${since}.`,
    url: "/about",
    type: "website",
  },
};

export default async function AboutPage() {
  requireRoute("/about");
  const [about, timeline, stats] = await Promise.all([
    getAboutContent(),
    getTimeline(),
    getImpactStats(),
  ]);

  return (
    <>
      <PageHeader eyebrow="About" title={about.headline} intro={about.intro} />
      <ImpactStats stats={stats} />

      <Section title="Aim" layout="split">
        <p className="max-w-prose text-ink-600">{about.aim}</p>
      </Section>

      <Section id="vision-mission" title="Vision and mission" layout="split">
        <div className="space-y-8">
          <div>
            <h3 className="text-body font-medium">Vision</h3>
            <p className="mt-2 max-w-prose text-ink-600">{about.vision}</p>
          </div>
          <div>
            <h3 className="text-body font-medium">Mission</h3>
            <p className="mt-2 max-w-prose text-ink-600">{about.mission}</p>
          </div>
        </div>
      </Section>

      <Section id="objectives" title="Objectives" layout="split">
        <ol className="divide-y divide-line border-y border-line">
          {about.objectives.map((objective, index) => (
            <li key={objective} className="flex gap-5 py-4">
              <span className="text-small tabular-nums text-ink-600">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-ink-600">{objective}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="uniqueness" title="Uniqueness" layout="split">
        <dl className="divide-y divide-line border-y border-line">
          {about.uniqueness.map((item) => (
            <div key={item.title} className="py-4">
              <dt className="font-medium">{item.title}</dt>
              <dd className="mt-1 text-small text-ink-600">{item.description}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="expected-outcomes" title="Expected outcomes" layout="split">
        <dl className="divide-y divide-line border-y border-line">
          {about.expectedOutcomes.map((item) => (
            <div key={item.title} className="py-4">
              <dt className="font-medium">{item.title}</dt>
              <dd className="mt-1 text-small text-ink-600">{item.description}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section
        id="journey"
        title="Our journey"
        intro={`From ${since} to today. Select a milestone to read more.`}
        layout="split"
      >
        <JourneyTimeline milestones={timeline} />
      </Section>
    </>
  );
}
