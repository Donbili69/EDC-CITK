import type { ImpactStat } from "@/lib/types";

export function ImpactStats({ stats }: { stats: ImpactStat[] }) {
  return (
    <section className="border-b border-line">
      <div className="container-page grid grid-cols-2 md:grid-cols-4 md:divide-x md:divide-line">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="border-t border-line py-8 md:border-t-0 md:px-8 md:py-10"
          >
            <div className="font-display text-display-lg font-medium">
              {stat.value}
              {stat.suffix}
            </div>
            <div className="mt-1 text-small text-ink-600">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
