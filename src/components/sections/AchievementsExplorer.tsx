"use client";

import { useMemo, useState } from "react";
import type { Achievement, AchievementCategory } from "@/lib/types";
import { AchievementCard } from "@/components/sections/AchievementCard";
import { Pagination } from "@/components/ui/Pagination";
import { Select } from "@/components/ui/Input";
import { formatAcademicYear } from "@/lib/utils/format";

const PAGE_SIZE = 9;

interface AchievementsExplorerProps {
  achievements: Achievement[];
  categories: AchievementCategory[];
  years: string[];
}

function categoryLabel(category: AchievementCategory): string {
  return category
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function AchievementsExplorer({
  achievements,
  categories,
  years,
}: AchievementsExplorerProps) {
  const [category, setCategory] = useState<AchievementCategory | "">("");
  const [year, setYear] = useState("");
  const [page, setPage] = useState(1);

  const filteredAchievements = useMemo(
    () =>
      achievements.filter(
        (achievement) =>
          (!category || achievement.category === category) &&
          (!year || achievement.academicYear === year),
      ),
    [achievements, category, year],
  );
  const totalPages = Math.max(1, Math.ceil(filteredAchievements.length / PAGE_SIZE));
  const pageAchievements = filteredAchievements.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function updateCategory(value: AchievementCategory | "") {
    setCategory(value);
    setPage(1);
  }

  function updateYear(value: string) {
    setYear(value);
    setPage(1);
  }

  return (
    <div>
      <fieldset>
        <legend className="mb-3 text-small font-medium">Achievement category</legend>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Achievement category">
          <label className="cursor-pointer">
            <input
              className="peer sr-only"
              type="radio"
              name="achievement-category"
              value=""
              checked={category === ""}
              onChange={() => updateCategory("")}
            />
            <span className="inline-flex min-h-11 items-center border border-line px-3 text-small peer-checked:border-signal peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-signal">
              All
            </span>
          </label>
          {categories.map((value) => (
            <label key={value} className="cursor-pointer">
              <input
                className="peer sr-only"
                type="radio"
                name="achievement-category"
                value={value}
                checked={category === value}
                onChange={() => updateCategory(value)}
              />
              <span className="inline-flex min-h-11 items-center border border-line px-3 text-small peer-checked:border-signal peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-signal">
                {categoryLabel(value)}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 max-w-sm">
        <Select
          id="achievement-year"
          label="Academic year"
          value={year}
          onChange={(event) => updateYear(event.target.value)}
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
        {pageAchievements.length === 0 ? (
          <p
            className="border border-dashed border-line py-16 text-center text-ink-600"
            role="status"
          >
            No achievements match these filters.
          </p>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pageAchievements.map((achievement) => (
              <li key={achievement.id}>
                <AchievementCard achievement={achievement} />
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
