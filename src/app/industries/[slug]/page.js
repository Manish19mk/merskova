
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Factory,
  Layers3,
  PackageSearch,
  Workflow,
} from "lucide-react";

import { industries } from "../../../data/industries.js";
import { products } from "../../../data/products.js";

export function generateStaticParams() {
  return industries.map((industry) => ({
    slug: industry.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);

  if (!industry) {
    return { title: "Industry Not Found" };
  }

  return {
    title: industry.name,
    description: industry.description,
  };
}

export default async function IndustryDetailPage({ params }) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);

  if (!industry) {
    notFound();
  }

  const industryProducts = products.filter((product) =>
  product.industries?.includes(industry.name)
);

  return (
    <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      <Link
        href="/industries"
        className="inline-flex items-center gap-2 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to industries
      </Link>

      <section className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-10 lg:p-14">
        <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <Factory className="size-6" aria-hidden="true" />
        </div>

        <p className="mt-6 text-sm font-medium text-primary">
          INDUSTRY OVERVIEW
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          {industry.name}
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          {industry.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <div className="rounded-xl border border-border bg-background px-4 py-3">
            <p className="text-2xl font-semibold">
              {industry.businessUnits.length}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Business units
            </p>
          </div>

          <div className="rounded-xl border border-border bg-background px-4 py-3">
            <p className="text-2xl font-semibold">
              {industryProducts.length}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Related applications
            </p>
          </div>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="business-units-heading">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">BUSINESS CONTEXT</p>
            <h2
              id="business-units-heading"
              className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Business units
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            Explore the business functions and the applications associated
            with each one.
          </p>
        </div>

        {industry.businessUnits.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {industry.businessUnits.map((unit) => {
             const unitProducts = industryProducts.filter(
  (product) =>
    product.businessUnits?.includes(unit.name) ||
    (unit.productIds || []).includes(product.id)
);

              return (
                <article
                  key={unit.id}
                  className="rounded-2xl border border-border bg-card p-5 sm:p-6"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Workflow className="size-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold">
                    {unit.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {unit.description}
                  </p>

                  <div className="mt-5 border-t border-border pt-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Related applications ({unitProducts.length})
                    </p>

                    {unitProducts.length > 0 ? (
                      <div className="mt-3 flex flex-col gap-3">
                        {unitProducts.map((product) => (
                          <Link
                            key={product.id}
                            href={`/products/${product.slug}`}
                            className="group flex items-center justify-between gap-3 rounded-lg p-2 -mx-2 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <span className="text-sm font-medium">
                              {product.name}
                            </span>

                            <ArrowUpRight
                              className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-3 text-sm text-muted-foreground">
                        Applications will be added as relevant projects
                        become available.
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-border px-6 py-12 text-center">
            <Layers3
              className="mx-auto size-8 text-muted-foreground"
              aria-hidden="true"
            />
            <h3 className="mt-4 font-semibold">
              Business units coming soon
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              This industry page will be expanded as related projects are
              added.
            </p>
          </div>
        )}
      </section>

      <section className="mt-14" aria-labelledby="industry-apps-heading">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">PRODUCT DIRECTORY</p>
            <h2
              id="industry-apps-heading"
              className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Applications in {industry.name}
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            All products
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {industryProducts.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {industryProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col rounded-2xl border border-border bg-card p-5 sm:p-6"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <PackageSearch className="size-5" aria-hidden="true" />
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
                    {product.category}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {product.status}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold">
                  {product.name}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                  {product.summary}
                </p>

                <Link
                  href={`/products/${product.slug}`}
                  className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  View product
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-border px-6 py-12 text-center">
            <p className="text-sm text-muted-foreground">
              No applications are linked to this industry yet.
            </p>
          </div>
        )}
      </section>

      <div className="mt-14 border-t border-border pt-6">
        <Link
          href="/industries"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Explore other industries
        </Link>
      </div>
    </div>
  );
}
