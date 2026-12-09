
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ArrowUpRight,
  ExternalLink,
  Layers3,
  X,
} from "lucide-react";

const categories = ["All", "Web", "Mobile", "Business", "Analytics"];

const projectTypes = ["All", "Self-initiated", "Professional"];

export function ApplicationPlayground({ products }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [projectType, setProjectType] = useState("All");
  const [industry, setIndustry] = useState("All");

  const availableIndustries = useMemo(
    () => [...new Set(products.flatMap((product) => product.industries || []))].sort(),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const searchableText = [
        product.name,
        product.summary,
        product.description,
        product.category,
        product.projectType,
        ...(product.industries || []),
        ...(product.businessUnits || []),
      ]
        .join(" ")
        .toLowerCase();

      const matchesQuery = searchableText.includes(normalizedQuery);

      const matchesCategory =
        category === "All" || product.category === category;

      const matchesProjectType =
        projectType === "All" || product.projectType === projectType;

      const matchesIndustry =
        industry === "All" ||
        (product.industries || []).includes(industry);

      return (
        matchesQuery &&
        matchesCategory &&
        matchesProjectType &&
        matchesIndustry
      );
    });
  }, [products, query, category, projectType, industry]);

  function clearFilters() {
    setQuery("");
    setCategory("All");
    setProjectType("All");
    setIndustry("All");
  }

  return (
    <section className="mt-10">
      <div className="flex max-w-xl items-center gap-3 rounded-xl border border-border bg-card px-4">
        <Search className="size-4 shrink-0 text-muted-foreground" />

        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search applications, features, industries..."
          aria-label="Search applications"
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

      <div className="mt-6 space-y-5">
        <FilterGroup
          label="Category"
          options={categories}
          value={category}
          onChange={setCategory}
        />

        <FilterGroup
          label="Project type"
          options={projectTypes}
          value={projectType}
          onChange={setProjectType}
        />

        <FilterGroup
          label="Industry"
          options={["All", ...availableIndustries]}
          value={industry}
          onChange={setIndustry}
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          Showing{" "}
          <span className="font-medium text-foreground">
            {filteredProducts.length}
          </span>{" "}
          of {products.length} applications
        </p>

        {(query ||
          category !== "All" ||
          projectType !== "All" ||
          industry !== "All") && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-sm font-medium text-primary hover:underline"
          >
            Clear all filters
          </button>
        )}
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid gap-5 py-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const liveDemo = product.links?.liveDemo?.trim();
            const prototype = product.links?.prototype?.trim();

            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-muted">
                  <div className="flex size-16 items-center justify-center rounded-2xl border border-border bg-card shadow-sm">
                    <Layers3 className="size-8 text-primary" />
                  </div>

                  <span className="absolute left-4 top-4 rounded-full border border-border bg-card/90 px-3 py-1 text-xs font-medium">
                    {product.category}
                  </span>

                  <span className="absolute right-4 top-4 rounded-full border border-border bg-card/90 px-3 py-1 text-xs">
                    {product.projectType}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {product.name}
                  </h2>

                  <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                    {product.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {(product.industries || []).map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-4">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary"
                    >
                      View details
                      <ArrowUpRight className="size-4" />
                    </Link>

                    {liveDemo ? (
                      <a
                        href={liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium"
                      >
                        Launch app
                        <ExternalLink className="size-4" />
                      </a>
                    ) : prototype ? (
                      <a
                        href={prototype}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium"
                      >
                        Open prototype
                        <ExternalLink className="size-4" />
                      </a>
                    ) : (
                      <span className="text-sm text-muted-foreground">
                        Launch link pending
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center py-20 text-center">
          <Layers3 className="size-10 text-muted-foreground" />

          <h2 className="mt-4 text-lg font-semibold">
            No applications found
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
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-2 text-sm font-medium">{label}</span>

      {options.map((option) => {
        const selected = value === option;

        return (
          <button
            key={option}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option)}
            className={`rounded-full border px-3.5 py-2 text-sm transition-colors ${
              selected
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
