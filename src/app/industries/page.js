
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Car,
  Factory,
  Truck,
  Store,
  Package,
  Landmark,
  ShieldCheck,
  RadioTower,
  PanelsTopLeft,
  ShoppingCart,
  Hotel,
  Plane,
  HeartPulse,
  Pill,
  Zap,
  Building2,
  Clapperboard,
  Search,
  X,
} from "lucide-react";

import { industries } from "../../data/industries.js";
import { products } from "../../data/products.js";

const industryIcons = {
  automotive: Car,
  manufacturing: Factory,
  "supply-chain": Truck,
  "logistics-transportation": Package,
  retail: Store,
  "consumer-packaged-goods": ShoppingCart,
  "banking-financial-services": Landmark,
  insurance: ShieldCheck,
  telecommunications: RadioTower,
  "saas-enterprise-software": PanelsTopLeft,
  "e-commerce": ShoppingCart,
  hospitality: Hotel,
  travel: Plane,
  "healthcare-life-sciences": HeartPulse,
  pharmaceuticals: Pill,
  "energy-utilities": Zap,
  "real-estate-construction": Building2,
  "media-entertainment": Clapperboard,
};

const industryGroups = [
  {
    id: "Core",
    title: "Core Industries",
    description:
      "Industries centered around production, movement, distribution, and commerce.",
  },
  {
    id: "Business",
    title: "Business Industries",
    description:
      "Industries delivering services, financial products, and digital business experiences.",
  },
  {
    id: "Specialized",
    title: "Specialized Industries",
    description:
      "Specialized sectors with distinct operational and domain requirements.",
  },
];

export default function IndustriesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredIndustries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return industries;

    return industries.filter((industry) => {
      const relatedProducts = products.filter((product) =>
        product.industries?.includes(industry.name)
      );

      const searchableText = [
        industry.name,
        industry.description,
        ...industry.businessUnits.map((unit) => unit.name),
        ...relatedProducts.map((product) => product.name),
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [searchQuery]);

  return (
    <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <header className="max-w-3xl">
        <p className="text-sm font-medium text-primary">
          INDUSTRY EXPLORER
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Explore by industry
        </h1>

        <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          Discover digital experiences through the industries they support,
          the business units they serve, and the applications that connect
          them.
        </p>
      </header>

      <section className="mt-10" aria-label="Search industries">
        <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {filteredIndustries.length} of {industries.length} industries
          </p>

          <label className="flex h-11 w-full items-center gap-2 rounded-xl border border-input bg-background px-3 sm:max-w-sm">
            <Search
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />

            <span className="sr-only">Search industries</span>

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search industries or business units..."
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />

            {searchQuery && (
              <button
                type="button"
                aria-label="Clear industry search"
                onClick={() => setSearchQuery("")}
                className="rounded p-1 hover:bg-muted"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </label>
        </div>
      </section>

      {filteredIndustries.length > 0 ? (
        <div className="mt-10 space-y-14">
          {industryGroups.map((group) => {
            const groupIndustries = filteredIndustries.filter(
              (industry) => industry.group === group.id
            );

            if (groupIndustries.length === 0) return null;

            return (
              <section
                key={group.id}
                aria-labelledby={`group-${group.id}`}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2
                      id={`group-${group.id}`}
                      className="text-2xl font-semibold tracking-tight sm:text-3xl"
                    >
                      {group.title}
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {group.description}
                    </p>
                  </div>

                  <span className="text-sm text-muted-foreground">
                    {groupIndustries.length}{" "}
                    {groupIndustries.length === 1
                      ? "industry"
                      : "industries"}
                  </span>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {groupIndustries.map((industry, index) => {
                    const Icon =
                      industryIcons[industry.slug] || Factory;

                    const industryProducts = products.filter((product) =>
                      product.industries?.includes(industry.name)
                    );

                    return (
                      <article
                        key={industry.id}
                        className="group flex min-h-72 flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-6"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                            <Icon className="size-5" aria-hidden="true" />
                          </div>

                          <span className="text-xs text-muted-foreground">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <h3 className="mt-7 text-xl font-semibold tracking-tight">
                          {industry.name}
                        </h3>

                        <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                          {industry.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2 text-xs text-muted-foreground">
                          <span className="rounded-md border border-border px-2.5 py-1.5">
                            {industry.businessUnits.length}{" "}
                            {industry.businessUnits.length === 1
                              ? "business unit"
                              : "business units"}
                          </span>

                          <span className="rounded-md border border-border px-2.5 py-1.5">
                            {industryProducts.length}{" "}
                            {industryProducts.length === 1
                              ? "application"
                              : "applications"}
                          </span>
                        </div>

                        <Link
                          href={`/industries/${industry.slug}`}
                          className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          Explore industry
                          <ArrowRight
                            className="size-4 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-border px-6 py-16 text-center">
          <Search
            className="mx-auto size-8 text-muted-foreground"
            aria-hidden="true"
          />

          <h2 className="mt-4 text-lg font-semibold">
            No industries found
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Try another search term.
          </p>

          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="mt-5 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}
