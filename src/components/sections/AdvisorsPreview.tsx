import { MemberCard } from "@/components/sections/MemberCard";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { isRouteEnabled } from "@/lib/config/navigation";
import type { Member } from "@/lib/types";

interface AdvisorsPreviewProps {
  members: Member[];
}

export function AdvisorsPreview({ members }: AdvisorsPreviewProps) {
  if (members.length === 0) return null;

  return (
    <Section title="Advisors and faculty mentors">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {members.map((member) => (
          <li key={member.id}>
            <MemberCard member={member} profileEnabled={isRouteEnabled("/team/[id]")} />
          </li>
        ))}
      </ul>
      {isRouteEnabled("/team") && (
        <Button href="/team#faculty-mentors" variant="ghost" className="mt-6 px-0">
          Meet the advisors
        </Button>
      )}
    </Section>
  );
}
