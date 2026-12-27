import Link from "next/link";
import type { Member } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { MediaImage } from "@/components/ui/MediaImage";

interface MemberCardProps {
  member: Member;
  moduleName?: string;
  profileEnabled: boolean;
  featured?: boolean;
}

export function MemberCard({
  member,
  moduleName,
  profileEnabled,
  featured = false,
}: MemberCardProps) {
  return (
    <Card className={`h-full p-4 ${featured ? "border-t-2 border-t-signal" : ""}`}>
      <MediaImage
        src={member.photo}
        alt={member.name}
        aspect="1/1"
        className="max-w-32"
        sizes="128px"
      />
      <div className="mt-4">
        <h3 className="text-body font-medium">
          {profileEnabled ? (
            <Link
              href={`/team/${member.id}`}
              className="inline-flex min-h-11 items-center underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
            >
              {member.name}
            </Link>
          ) : (
            member.name
          )}
        </h3>
        <p className="mt-1 text-small text-ink-600">{member.role}</p>
        {moduleName && <p className="mt-2 text-micro text-ink-600">{moduleName}</p>}
        {(member.department || member.year) && (
          <p className="mt-3 border-t border-line pt-3 text-micro text-ink-600">
            {[member.department, member.year].filter(Boolean).join(" · ")}
          </p>
        )}
      </div>
    </Card>
  );
}
