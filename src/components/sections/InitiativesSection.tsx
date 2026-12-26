import type { Initiative } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

interface InitiativesSectionProps {
  initiatives: Initiative[];
  title: string;
  showAllLink?: boolean;
}

export function InitiativesSection({
  initiatives,
  title,
  showAllLink = false,
}: InitiativesSectionProps) {
  if (initiatives.length === 0) return null;

  return (
    <Section title={title}>
      <ul className="divide-y divide-line border-y border-line">
        {initiatives.map((initiative) => (
          <li
            key={initiative.slug}
            className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between"
          >
            <div>
              <h3 className="font-medium">{initiative.title}</h3>
              {initiative.description && (
                <p className="mt-1 max-w-prose text-small text-ink-600">{initiative.description}</p>
              )}
            </div>
            {initiative.status === "proposed" && <Badge>Proposed</Badge>}
          </li>
        ))}
      </ul>
      {showAllLink && (
        <Button href="/initiatives" variant="ghost" className="mt-6 px-0">
          View all initiatives
        </Button>
      )}
    </Section>
  );
}
