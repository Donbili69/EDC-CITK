import Link from "next/link";
import type { AcademicYear } from "@/lib/types";
import { formatAcademicYear } from "@/lib/utils/format";

interface AcademicYearSwitcherProps {
  years: AcademicYear[];
  selectedYear: string;
  moduleSlug: string;
}

export function AcademicYearSwitcher({
  years,
  selectedYear,
  moduleSlug,
}: AcademicYearSwitcherProps) {
  return (
    <nav aria-label="Academic year" className="flex flex-wrap gap-2">
      {years.map((year) => (
        <Link
          key={year.id}
          href={{
            pathname: "/team",
            query: {
              year: year.id,
              ...(moduleSlug ? { module: moduleSlug } : {}),
            },
          }}
          aria-current={selectedYear === year.id ? "page" : undefined}
          className={`inline-flex min-h-11 items-center border px-3 text-small ${
            selectedYear === year.id
              ? "border-signal text-ink"
              : "border-line text-ink-600 hover:text-ink"
          }`}
        >
          {formatAcademicYear(year.id)}
        </Link>
      ))}
    </nav>
  );
}
