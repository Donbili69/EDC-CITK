import Link from "next/link";
import type { Initiative } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";

interface InitiativesSectionProps {
  initiatives: Initiative[];
  title: string;
  showAllLink?: boolean;
  showDetailLinks?: boolean;
}

export function InitiativesSection({
  initiatives,
  title,
  showAllLink = false,
  showDetailLinks = false,
}: InitiativesSectionProps) {
  if (initiatives.length === 0) return null;

  return (
    <Section title={title}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {initiatives.map((initiative) => (
          <li key={initiative.slug}>
            <Card className="h-full p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="font-medium">
                  {showDetailLinks ? (
                    <Link
                      href={`/initiatives/${initiative.slug}`}
                      className="inline-flex min-h-11 items-center underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                    >
                      {initiative.title}
                    </Link>
                  ) : (
                    initiative.title
                  )}
                </h3>
                {initiative.status === "proposed" && <Badge>Proposed</Badge>}
              </div>
              {initiative.description && (
                <p className="mt-1 max-w-prose text-small text-ink-600">{initiative.description}</p>
              )}
            </Card>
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
