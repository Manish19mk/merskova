
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

import { products } from "../../data/products.js";
const categories = ["All", "Web", "Mobile", "Business", "Analytics"];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeIndustry, setActiveIndustry] = useState("All");

  const industries = useMemo(
    () => [
      "All",
      ...new Set(products.flatMap((product) => product.industries)),
    ],
    []
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        product.category === activeCategory;

      const matchesIndustry =
        activeIndustry === "All" ||
        product.industries.includes(activeIndustry);

      const searchableText = [
        product.name,
        product.summary,
        product.description,
        product.category,
        ...product.industries,
        ...product.businessUnits,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = !query || searchableText.includes(query);

      return matchesCategory && matchesIndustry && matchesSearch;
    });
  }, [activeCategory, activeIndustry, searchQuery]);

  function resetFilters() {
    setActiveCategory("All");
    setActiveIndustry("All");
    setSearchQuery("");
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <header className="max-w-3xl">
        <p className="text-sm font-medium text-primary">PRODUCT DIRECTORY</p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Products & Applications
        </h1>

        <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
          Explore digital products across web, mobile, business and analytics.
          Open a product to understand its experience and access its available
          prototype or live demo.
        </p>
      </header>

      <section aria-label="Product search and filters" className="mt-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" aria-label="Product categories">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={[
                    "rounded-full border px-4 py-2.5 text-sm transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background hover:bg-muted",
                  ].join(" ")}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="flex h-11 min-w-0 items-center gap-2 rounded-xl border border-input bg-background px-3 sm:min-w-64">
              <Search
                className="size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <span className="sr-only">Search products</span>
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search products..."
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="rounded p-1 hover:bg-muted"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              )}
            </label>

            <label className="flex h-11 items-center gap-2 rounded-xl border border-input bg-background px-3">
              <SlidersHorizontal
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <span className="sr-only">Filter by industry</span>
              <select
                value={activeIndustry}
                onChange={(event) => setActiveIndustry(event.target.value)}
                className="min-w-0 flex-1 bg-transparent text-sm outline-none"
              >
                {industries.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry === "All" ? "All industries" : industry}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-b border-border pb-4">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
          </p>

          {(searchQuery ||
            activeCategory !== "All" ||
            activeIndustry !== "All") && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-medium text-primary hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </section>

      {filteredProducts.length > 0 ? (
        <section
          aria-label="Products"
          className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-muted">
  {product.image ? (
    <Image
      src={product.image}
      alt={`${product.name} application preview`}
      fill
      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
    />
  ) : (
    <div className="flex h-full items-center justify-center">
      <span className="flex size-16 items-center justify-center rounded-2xl border border-border bg-background text-2xl font-semibold text-primary">
        {product.name.charAt(0)}
      </span>
    </div>
  )}
</div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
                    {product.category}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {product.status}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-semibold tracking-tight">
                  {product.name}
                </h2>

                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                  {product.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {product.industries.slice(0, 3).map((industry) => (
                    <span
                      key={industry}
                      className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground"
                    >
                      {industry}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/products/${product.slug}`}
                  className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  View product
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-border px-6 py-16 text-center">
          <Search
            className="mx-auto size-8 text-muted-foreground"
            aria-hidden="true"
          />
          <h2 className="mt-4 text-lg font-semibold">No products found</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Try a different search term or remove some filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
