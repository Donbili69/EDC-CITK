import type { Metadata } from "next";
import { AlumniExplorer } from "@/components/sections/AlumniExplorer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getAlumni, getAlumniDepartments, getAlumniGraduationYears } from "@/lib/api/alumni";
import { requireRoute } from "@/lib/config/route-guard";

export const metadata: Metadata = {
  title: "Alumni",
  description: "Explore the EDC CITK alumni directory by graduation year and department.",
  alternates: { canonical: "/alumni" },
  openGraph: {
    title: "Alumni",
    description: "Explore the EDC CITK alumni directory by graduation year and department.",
    url: "/alumni",
  },
};

export default async function AlumniPage() {
  requireRoute("/alumni");
  const [alumni, graduationYears, departments] = await Promise.all([
    getAlumni(),
    getAlumniGraduationYears(),
    getAlumniDepartments(),
  ]);

  return (
    <>
      <PageHeader title="Alumni" intro="Browse alumni by graduation year and department." />
      <Section title="Alumni directory">
        <AlumniExplorer
          alumni={alumni}
          graduationYears={graduationYears}
          departments={departments}
        />
      </Section>
    </>
  );
}
