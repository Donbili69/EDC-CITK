"use client";

import { useMemo, useState } from "react";
import type { Article } from "@/lib/types";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { Pagination } from "@/components/ui/Pagination";
import { SearchInput } from "@/components/ui/SearchInput";
import { Select } from "@/components/ui/Input";

const PAGE_SIZE = 5;

interface InsightsExplorerProps {
  articles: Article[];
  tags: string[];
  detailsEnabled: boolean;
}

export function InsightsExplorer({ articles, tags, detailsEnabled }: InsightsExplorerProps) {
  const [search, setSearch] = useState("");
  const [tag, setTag] = useState("");
  const [page, setPage] = useState(1);

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase();
    return articles.filter(
      (article) =>
        (!tag || article.tags.includes(tag)) &&
        (!query ||
          article.title.toLowerCase().includes(query) ||
          article.excerpt.toLowerCase().includes(query) ||
          article.body.some((paragraph) => paragraph.toLowerCase().includes(query))),
    );
  }, [articles, search, tag]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const pageArticles = filteredArticles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2 md:items-end">
        <SearchInput
          label="Search articles"
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
        />
        <Select
          id="insights-tag"
          label="Topic"
          value={tag}
          onChange={(event) => {
            setTag(event.target.value);
            setPage(1);
          }}
        >
          <option value="">All topics</option>
          {tags.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </Select>
      </div>

      <div className="mt-8" aria-live="polite">
        {pageArticles.length === 0 ? (
          <p
            className="border border-dashed border-line py-16 text-center text-ink-600"
            role="status"
          >
            No articles match these filters.
          </p>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pageArticles.map((article) => (
              <li key={article.slug}>
                <ArticleCard article={article} linkEnabled={detailsEnabled} />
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
