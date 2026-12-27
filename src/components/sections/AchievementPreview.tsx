import { AchievementCard } from "@/components/sections/AchievementCard";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { isRouteEnabled } from "@/lib/config/navigation";
import type { Achievement } from "@/lib/types";

interface AchievementPreviewProps {
  achievements: Achievement[];
}

export function AchievementPreview({ achievements }: AchievementPreviewProps) {
  if (achievements.length === 0) return null;

  return (
    <Section title="Achievements">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((achievement) => (
          <li key={achievement.id}>
            <AchievementCard achievement={achievement} />
          </li>
        ))}
      </ul>
      {isRouteEnabled("/achievements") && (
        <Button href="/achievements" variant="ghost" className="mt-6 px-0">
          View all achievements
        </Button>
      )}
    </Section>
  );
}
