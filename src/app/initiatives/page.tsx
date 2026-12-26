import type { Metadata } from "next";
import { InitiativesSection } from "@/components/sections/InitiativesSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { getInitiatives } from "@/lib/api/initiatives";

export const metadata: Metadata = {
  title: "Initiatives",
  description: "Proposed initiatives from EDC CITK.",
};

export default async function InitiativesPage() {
  const initiatives = await getInitiatives();

  return (
    <>
      <PageHeader title="Initiatives" intro="Proposed initiatives from EDC CITK." />
      <InitiativesSection initiatives={initiatives} title="Proposed initiatives" />
    </>
  );
}
