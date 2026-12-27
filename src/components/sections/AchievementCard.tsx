import type { Achievement } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatAcademicYear, formatDate } from "@/lib/utils/format";

interface AchievementCardProps {
  achievement: Achievement;
}

function formatCategory(category: string): string {
  return category
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function AchievementCard({ achievement }: AchievementCardProps) {
  return (
    <Card className="h-full p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge tone="signal">{formatCategory(achievement.category)}</Badge>
        <span className="text-micro text-ink-600">
          {formatAcademicYear(achievement.academicYear)}
        </span>
      </div>
      <h3 className="mt-5 text-display-md font-medium">{achievement.title}</h3>
      <p className="mt-3 text-small text-ink-600">{achievement.description}</p>
      <p className="mt-5 text-micro text-ink-600">
        <time dateTime={achievement.date}>{formatDate(achievement.date)}</time>
      </p>
    </Card>
  );
}
