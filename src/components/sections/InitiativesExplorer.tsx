"use client";

import { useMemo, useState } from "react";
import type { Initiative } from "@/lib/types";
import { InitiativesSection } from "@/components/sections/InitiativesSection";
import { Pagination } from "@/components/ui/Pagination";
import { Select } from "@/components/ui/Input";
import { formatAcademicYear } from "@/lib/utils/format";

const PAGE_SIZE = 9;

interface InitiativesExplorerProps {
  initiatives: Initiative[];
  years: string[];
  detailsEnabled: boolean;
}

export function InitiativesExplorer({
  initiatives,
  years,
  detailsEnabled,
}: InitiativesExplorerProps) {
  const [year, setYear] = useState("");
  const [page, setPage] = useState(1);

  const filteredInitiatives = useMemo(
    () => initiatives.filter((initiative) => !year || initiative.academicYear === year),
    [initiatives, year],
  );
  const totalPages = Math.max(1, Math.ceil(filteredInitiatives.length / PAGE_SIZE));
  const pageInitiatives = filteredInitiatives.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <div className="max-w-sm">
        <Select
          id="initiative-year"
          label="Academic year"
          value={year}
          onChange={(event) => {
            setYear(event.target.value);
            setPage(1);
          }}
        >
          <option value="">All years</option>
          {years.map((value) => (
            <option key={value} value={value}>
              {formatAcademicYear(value)}
            </option>
          ))}
        </Select>
      </div>

      <div className="mt-8" aria-live="polite">
        {pageInitiatives.length === 0 ? (
          <p
            className="border border-dashed border-line py-16 text-center text-ink-600"
            role="status"
          >
            No initiatives are available for this academic year.
          </p>
        ) : (
          <InitiativesSection
            initiatives={pageInitiatives}
            title="Proposed initiatives"
            showDetailLinks={detailsEnabled}
          />
        )}
      </div>

      <div className="mt-10">
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </div>
  );
}
