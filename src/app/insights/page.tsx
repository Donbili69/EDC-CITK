import type { Metadata } from "next";
import { InsightsExplorer } from "@/components/sections/InsightsExplorer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getArticleTags, getArticles } from "@/lib/api/articles";
import { isRouteEnabled } from "@/lib/config/navigation";
import { requireRoute } from "@/lib/config/route-guard";

export const metadata: Metadata = {
  title: "Insights",
  description: "Read entrepreneurship articles, EDC CITK updates, and event learnings.",
  alternates: { canonical: "/insights" },
  openGraph: {
    title: "Insights",
    description: "Read entrepreneurship articles, EDC CITK updates, and event learnings.",
    url: "/insights",
  },
};

export default async function InsightsPage() {
  requireRoute("/insights");
  const [articles, tags] = await Promise.all([getArticles(), getArticleTags()]);

  return (
    <>
      <PageHeader title="Insights" intro="Articles, updates, and learnings from EDC CITK." />
      <Section title="Latest insights">
        <InsightsExplorer
          articles={articles}
          tags={tags}
          detailsEnabled={isRouteEnabled("/insights/[slug]")}
        />
      </Section>
    </>
  );
}
