
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  ArrowUpRight,
  FolderOpen,
  X,
} from "lucide-react";

const categories = ["All", "Web", "Mobile", "Business", "Analytics"];
const projectTypes = ["All", "Self-initiated", "Professional"];

export function CaseStudiesBrowser({ studies }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  const filteredStudies = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return studies.filter((study) => {
      const matchesQuery =
        study.title.toLowerCase().includes(normalizedQuery) ||
        study.summary.toLowerCase().includes(normalizedQuery) ||
        study.category.toLowerCase().includes(normalizedQuery);

      const matchesCategory =
        selectedCategory === "All" ||
        study.category === selectedCategory;

      const matchesType =
        selectedType === "All" ||
        study.projectType === selectedType;

      return matchesQuery && matchesCategory && matchesType;
    });
  }, [studies, query, selectedCategory, selectedType]);

  function clearFilters() {
    setQuery("");
    setSelectedCategory("All");
    setSelectedType("All");
  }

  return (
    <section className="mt-10">
      <div className="grid gap-4 lg:grid-cols-[minmax(220px,1fr)_auto_auto] lg:items-center">
  {/* Search */}
  <div className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-card px-4">
    <Search className="size-4 shrink-0 text-muted-foreground" />

    <input
      type="search"
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      placeholder="Search case studies..."
      aria-label="Search case studies"
      className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
    />

    {query && (
      <button
        type="button"
        onClick={() => setQuery("")}
        aria-label="Clear search"
        className="rounded-full p-1 hover:bg-accent"
      >
        <X className="size-4" />
      </button>
    )}
  </div>

  {/* Filters */}
  <FilterGroup
    label="Category"
    options={categories}
    value={selectedCategory}
    onChange={setSelectedCategory}
  />

  <FilterGroup
    label="Project type"
    options={projectTypes}
    value={selectedType}
    onChange={setSelectedType}
  />
</div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          Showing{" "}
          <span className="font-medium text-foreground">
            {filteredStudies.length}
          </span>{" "}
          of {studies.length}{" "}
          {studies.length === 1 ? "case study" : "case studies"}
        </p>

        {(query || selectedCategory !== "All" || selectedType !== "All") && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-sm font-medium text-primary hover:underline"
          >
            Clear all filters
          </button>
        )}
      </div>

      {filteredStudies.length > 0 ? (
        <div className="grid gap-5 py-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStudies.map((study) => (
            <article
              key={study.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div
  className={`relative aspect-[16/9] overflow-hidden ${
    study.slug === "supply-chain-intelligence"
      ? "bg-muted"
      : "bg-[#100B08]"
  }`}
>
  {study.coverImage ? (
    <Image
      src={study.coverImage}
      alt={`${study.title} project cover`}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      className="object-contain transition-transform duration-500"    />
  ) : (
    <div className="flex h-full items-center justify-center">
      <FolderOpen
        className="size-10 text-muted-foreground"
        aria-hidden="true"
      />
    </div>
  )}
</div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
                    {study.category}
                  </span>

                  <span className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">
                    {study.projectType}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-semibold tracking-tight">
                  {study.title}
                </h2>

                <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                  {study.summary}
                </p>

                <Link
                  href={`/case-studies/${study.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary"
                >
                  View case study
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center py-20 text-center">
          <FolderOpen
            className="size-10 text-muted-foreground"
            aria-hidden="true"
          />

          <h2 className="mt-4 text-lg font-semibold">
            No case studies found
          </h2>

          <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            Try another search term or change your selected filters.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-accent"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}

function FilterGroup({ label, options, value, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2 lg:flex-nowrap">
      <span className="mr-1 whitespace-nowrap text-sm font-medium">
        {label}
      </span>

      {options.map((option) => {
        const isSelected = value === option;

        return (
          <button
            key={option}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option)}
            className={`whitespace-nowrap rounded-full border px-3 py-2 text-sm transition-colors ${
              isSelected
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:bg-accent"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
