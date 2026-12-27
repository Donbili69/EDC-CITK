import type { ImpactStat } from "@/lib/types";
import { StatCounter } from "@/components/sections/StatCounter";
import { Button } from "@/components/ui/Button";
import { isRouteEnabled } from "@/lib/config/navigation";

interface ImpactStatsProps {
  stats: ImpactStat[];
  showAboutLink?: boolean;
}

export function ImpactStats({ stats, showAboutLink = false }: ImpactStatsProps) {
  return (
    <section aria-label="Impact statistics" className="border-b border-line">
      <div className="container-page">
        <div className="grid grid-cols-2 md:grid-cols-4 md:divide-x md:divide-line">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-t border-line py-8 md:border-t-0 md:px-8 md:py-10"
            >
              <div className="font-display text-display-lg font-medium tabular-nums">
                <StatCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1 text-small text-ink-600">{stat.label}</div>
            </div>
          ))}
        </div>
        {showAboutLink && isRouteEnabled("/about") && (
          <Button href="/about" variant="ghost" className="mb-6 px-0">
            Learn about the club
          </Button>
        )}
      </div>
    </section>
  );
}
