"use client";

import { useMemo, useState } from "react";
import type { Resource, ResourceCategory } from "@/lib/types";
import { ResourceCard } from "@/components/sections/ResourceCard";
import { Pagination } from "@/components/ui/Pagination";
import { SearchInput } from "@/components/ui/SearchInput";
import { Tabs } from "@/components/ui/Tabs";

const PAGE_SIZE = 9;
const categories: ResourceCategory[] = ["documents", "guides", "templates", "other"];

interface ResourcesExplorerProps {
  resources: Resource[];
}

function categoryLabel(category: ResourceCategory): string {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

export function ResourcesExplorer({ resources }: ResourcesExplorerProps) {
  const [category, setCategory] = useState<ResourceCategory | "all">("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filteredResources = useMemo(() => {
    const query = search.trim().toLowerCase();
    return resources.filter(
      (resource) =>
        (category === "all" || resource.category === category) &&
        (!query ||
          resource.title.toLowerCase().includes(query) ||
          resource.description.toLowerCase().includes(query) ||
          resource.tags.some((tag) => tag.toLowerCase().includes(query))),
    );
  }, [category, resources, search]);

  const totalPages = Math.max(1, Math.ceil(filteredResources.length / PAGE_SIZE));
  const pageResources = filteredResources.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <Tabs
        idPrefix="resources-category"
        label="Filter by resource category"
        panelId="resources-category-panel"
        value={category}
        onChange={(value) => {
          const nextCategory =
            value === "all" ? "all" : (categories.find((item) => item === value) ?? "all");
          setCategory(nextCategory);
          setPage(1);
        }}
        items={[
          { value: "all", label: "All" },
          ...categories.map((value) => ({ value, label: categoryLabel(value) })),
        ]}
      />
      <div
        id="resources-category-panel"
        role="tabpanel"
        aria-labelledby={`resources-category-tab-${category}`}
        tabIndex={0}
      >
        <div className="mt-6 max-w-xl">
          <SearchInput
            label="Search resources"
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
          />
        </div>

        <div className="mt-8" aria-live="polite">
          {pageResources.length === 0 ? (
            <p
              className="border border-dashed border-line py-16 text-center text-ink-600"
              role="status"
            >
              No resources match these filters.
            </p>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {pageResources.map((resource) => (
                <li key={resource.id}>
                  <ResourceCard resource={resource} />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-10">
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
}
