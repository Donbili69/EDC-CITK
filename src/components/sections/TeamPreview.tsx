import type { Member } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { isRouteEnabled } from "@/lib/config/navigation";
import { MemberCard } from "@/components/sections/MemberCard";

export function TeamPreview({ members }: { members: Member[] }) {
  const teamEnabled = isRouteEnabled("/team");

  if (members.length === 0) return null;

  return (
    <Section title="Core team">
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-5">
        {members.map((member) => (
          <li key={member.id}>
            <MemberCard
              member={member}
              profileEnabled={isRouteEnabled("/team/[id]")}
              featured={member.tier === "chief"}
            />
          </li>
        ))}
      </ul>
      {teamEnabled && (
        <Button href="/team" variant="ghost" className="mt-6 px-0">
          Meet the full team
        </Button>
      )}
    </Section>
  );
}

export function FinalCta() {
  const joinEnabled = isRouteEnabled("/connect/join");
  const collaborateEnabled = isRouteEnabled("/connect/collaborate");
  const connectEnabled = isRouteEnabled("/connect");

  return (
    <section className="border-t border-line py-16 md:py-20">
      <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-display-md font-medium">Get involved</h2>
          <p className="mt-2 max-w-prose text-small text-ink-600">
            Join the club, collaborate with us, or invite us to your campus.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {joinEnabled && (
            <Button href="/connect/join" variant="primary">
              Join EDC
            </Button>
          )}
          {collaborateEnabled && (
            <Button href="/connect/collaborate" variant="secondary">
              Collaborate
            </Button>
          )}
          {connectEnabled && (
            <Button href="/connect" variant="secondary">
              Connect
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
