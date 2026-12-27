import type { Metadata } from "next";
import { AchievementsExplorer } from "@/components/sections/AchievementsExplorer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getAchievementCategories, getAchievements } from "@/lib/api/achievements";
import { requireRoute } from "@/lib/config/route-guard";

export const metadata: Metadata = {
  title: "Achievements",
  description: "Explore EDC CITK achievements by category and academic year.",
  alternates: { canonical: "/achievements" },
  openGraph: {
    title: "Achievements",
    description: "Explore EDC CITK achievements by category and academic year.",
    url: "/achievements",
  },
};

export default async function AchievementsPage() {
  requireRoute("/achievements");
  const [achievements, categories] = await Promise.all([
    getAchievements(),
    getAchievementCategories(),
  ]);
  const years = [...new Set(achievements.map((achievement) => achievement.academicYear))].sort(
    (a, b) => b.localeCompare(a),
  );

  return (
    <>
      <PageHeader title="Achievements" intro="Browse achievements by category and academic year." />
      <Section title="EDC CITK achievements">
        <AchievementsExplorer achievements={achievements} categories={categories} years={years} />
      </Section>
    </>
  );
}
