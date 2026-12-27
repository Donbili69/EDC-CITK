import type { Metadata } from "next";
import { EcosystemDiagram } from "@/components/sections/EcosystemDiagram";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getEcosystemNodes } from "@/lib/api/ecosystem";
import { requireRoute } from "@/lib/config/route-guard";

export const metadata: Metadata = {
  title: "Ecosystem",
  description: "Explore the EDC CITK entrepreneurship ecosystem and its connected stages.",
  alternates: { canonical: "/ecosystem" },
  openGraph: {
    title: "Ecosystem",
    description: "Explore the EDC CITK entrepreneurship ecosystem and its connected stages.",
    url: "/ecosystem",
  },
};

export default async function EcosystemPage() {
  requireRoute("/ecosystem");
  const nodes = await getEcosystemNodes();

  return (
    <>
      <PageHeader
        title="The entrepreneurship ecosystem"
        intro="Explore the connected stages of the EDC CITK ecosystem."
      />
      <Section title="From students to alumni" className="overflow-hidden">
        <EcosystemDiagram nodes={nodes} />
      </Section>
    </>
  );
}
