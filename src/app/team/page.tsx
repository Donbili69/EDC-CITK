import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { TeamExplorer } from "@/components/sections/TeamExplorer";
import { getAcademicYears, getCurrentAcademicYear } from "@/lib/api/academic-years";
import { getModules, getTeam } from "@/lib/api/team";
import { isRouteEnabled } from "@/lib/config/navigation";
import { requireRoute } from "@/lib/config/route-guard";

type Props = {
  searchParams: Promise<{
    year?: string | string[];
    module?: string | string[];
  }>;
};

export const metadata: Metadata = {
  title: "Team",
  description: "Explore the EDC CITK team by academic year, role, and module.",
  alternates: { canonical: "/team" },
  openGraph: {
    title: "Team",
    description: "Explore the EDC CITK team by academic year, role, and module.",
    url: "/team",
  },
};

export default async function TeamPage({ searchParams }: Props) {
  requireRoute("/team");
  const params = await searchParams;
  const requestedYear = typeof params.year === "string" ? params.year : "";
  const requestedModule = typeof params.module === "string" ? params.module : "";
  const [years, currentYear, modules] = await Promise.all([
    getAcademicYears(),
    getCurrentAcademicYear(),
    getModules(),
  ]);
  const selectedYear = years.some((year) => year.id === requestedYear)
    ? requestedYear
    : currentYear.id;
  const selectedModule = modules.some((module) => module.slug === requestedModule)
    ? requestedModule
    : "";
  const members = await getTeam(selectedYear);

  return (
    <>
      <PageHeader
        title="Team"
        intro="Meet the EDC CITK team, organized by academic year and responsibility."
      />
      <TeamExplorer
        years={years}
        modules={modules}
        members={members}
        selectedYear={selectedYear}
        selectedModule={selectedModule}
        profileEnabled={isRouteEnabled("/team/[id]")}
      />
    </>
  );
}
