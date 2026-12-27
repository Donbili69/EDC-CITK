"use client";

import { useMemo, useState } from "react";
import type { AlumniProfile } from "@/lib/types";
import { AlumniCard } from "@/components/sections/AlumniCard";
import { Pagination } from "@/components/ui/Pagination";
import { SearchInput } from "@/components/ui/SearchInput";
import { Select } from "@/components/ui/Input";

const PAGE_SIZE = 9;

interface AlumniExplorerProps {
  alumni: AlumniProfile[];
  departments: string[];
  graduationYears: number[];
}

export function AlumniExplorer({ alumni, departments, graduationYears }: AlumniExplorerProps) {
  const [search, setSearch] = useState("");
  const [graduationYear, setGraduationYear] = useState("");
  const [department, setDepartment] = useState("");
  const [page, setPage] = useState(1);

  const filteredAlumni = useMemo(() => {
    const query = search.trim().toLowerCase();
    return alumni.filter(
      (profile) =>
        (!query ||
          profile.name.toLowerCase().includes(query) ||
          profile.organization.toLowerCase().includes(query)) &&
        (!graduationYear || String(profile.graduationYear) === graduationYear) &&
        (!department || profile.department === department),
    );
  }, [alumni, department, graduationYear, search]);

  const totalPages = Math.max(1, Math.ceil(filteredAlumni.length / PAGE_SIZE));
  const pageAlumni = filteredAlumni.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function clearFilters() {
    setSearch("");
    setGraduationYear("");
    setDepartment("");
    setPage(1);
  }

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3 md:items-end">
        <SearchInput
          label="Search alumni by name or organization"
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
        />
        <Select
          id="alumni-graduation-year"
          label="Graduation year"
          value={graduationYear}
          onChange={(event) => {
            setGraduationYear(event.target.value);
            setPage(1);
          }}
        >
          <option value="">All years</option>
          {graduationYears.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </Select>
        <Select
          id="alumni-department"
          label="Department"
          value={department}
          onChange={(event) => {
            setDepartment(event.target.value);
            setPage(1);
          }}
        >
          <option value="">All departments</option>
          {departments.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </Select>
      </div>

      <div className="mt-5">
        <button
          type="button"
          onClick={clearFilters}
          className="min-h-11 text-small text-signal underline underline-offset-4"
        >
          Clear filters
        </button>
      </div>

      <div className="mt-8" aria-live="polite">
        {pageAlumni.length === 0 ? (
          <p
            className="border border-dashed border-line py-16 text-center text-ink-600"
            role="status"
          >
            No alumni match these filters.
          </p>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pageAlumni.map((profile) => (
              <li key={profile.id}>
                <AlumniCard alumni={profile} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-10">
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </div>
  );
}
