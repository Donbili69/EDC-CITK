import type { Metadata } from "next";
import { ResourcesExplorer } from "@/components/sections/ResourcesExplorer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getResources } from "@/lib/api/resources";
import { requireRoute } from "@/lib/config/route-guard";

export const metadata: Metadata = {
  title: "Resources",
  description: "Browse EDC CITK documents, guides, templates, and other resources.",
  alternates: { canonical: "/resources" },
  openGraph: {
    title: "Resources",
    description: "Browse EDC CITK documents, guides, templates, and other resources.",
    url: "/resources",
  },
};

export default async function ResourcesPage() {
  requireRoute("/resources");
  const resources = await getResources();

  return (
    <>
      <PageHeader
        title="Resources"
        intro="Browse documents, guides, templates, and other resources."
      />
      <Section title="Resource library">
        <ResourcesExplorer resources={resources} />
      </Section>
    </>
  );
}
