import type { Resource } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatAcademicYear, formatDate } from "@/lib/utils/format";

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Card className="h-full p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge tone="signal">{resource.fileType.toUpperCase()}</Badge>
        {resource.academicYear && (
          <span className="text-micro text-ink-600">
            {formatAcademicYear(resource.academicYear)}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-body font-medium">{resource.title}</h3>
      <p className="mt-2 text-small text-ink-600">{resource.description}</p>
      <p className="mt-4 text-micro text-ink-600">
        {resource.sizeKb !== undefined && <span>{resource.sizeKb} KB · </span>}
        <time dateTime={resource.publishedAt}>{formatDate(resource.publishedAt)}</time>
      </p>
      <a
        href={resource.fileUrl}
        download
        className="mt-5 inline-flex min-h-11 items-center text-small text-signal underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
      >
        Download resource
      </a>
    </Card>
  );
}
