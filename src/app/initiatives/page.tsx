import type { Metadata } from "next";
import { InitiativesExplorer } from "@/components/sections/InitiativesExplorer";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAcademicYears } from "@/lib/api/academic-years";
import { getInitiatives } from "@/lib/api/initiatives";
import { isRouteEnabled } from "@/lib/config/navigation";
import { requireRoute } from "@/lib/config/route-guard";

export const metadata: Metadata = {
  title: "Initiatives",
  description: "Explore proposed initiatives from EDC CITK by academic year.",
  alternates: { canonical: "/initiatives" },
  openGraph: {
    title: "Initiatives",
    description: "Explore proposed initiatives from EDC CITK by academic year.",
    url: "/initiatives",
  },
};

export default async function InitiativesPage() {
  requireRoute("/initiatives");
  const [initiatives, academicYears] = await Promise.all([getInitiatives(), getAcademicYears()]);

  return (
    <>
      <PageHeader
        title="Initiatives"
        intro="Explore proposed initiatives from EDC CITK by academic year."
      />
      <div className="container-page py-10 md:py-12">
        <InitiativesExplorer
          initiatives={initiatives}
          years={academicYears.map((year) => year.id)}
          detailsEnabled={isRouteEnabled("/initiatives/[slug]")}
        />
      </div>
    </>
  );
}
