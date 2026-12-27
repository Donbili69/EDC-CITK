import Link from "next/link";
import type { AlumniProfile } from "@/lib/types";
import { Card } from "@/components/ui/Card";

interface AlumniCardProps {
  alumni: AlumniProfile;
}

export function AlumniCard({ alumni }: AlumniCardProps) {
  return (
    <Card className="h-full p-5">
      <p className="text-micro text-ink-600">Class of {alumni.graduationYear}</p>
      <h3 className="mt-3 text-display-md font-medium">
        <Link
          href={`/alumni/${alumni.id}`}
          className="inline-flex min-h-11 items-center underline decoration-transparent underline-offset-4 hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
        >
          {alumni.name}
        </Link>
      </h3>
      <p className="mt-3 text-small text-ink-600">{alumni.currentPosition}</p>
      <p className="text-small text-ink-600">{alumni.organization}</p>
      <p className="mt-4 border-t border-line pt-3 text-micro text-ink-600">{alumni.department}</p>
    </Card>
  );
}
