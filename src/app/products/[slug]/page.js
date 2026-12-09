
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers3,
  BookOpen,
  Coffee,
  Users,
  Compass,
} from "lucide-react";

import { products } from "../../../data/products.js";
import { caseStudies } from "../../../data/case-studies.js";

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.summary,
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const liveDemoUrl = product.links?.liveDemo;
  const prototypeUrl = product.links?.prototype;
  const relatedCaseStudy =
  product.caseStudyIds
    ?.map((id) => caseStudies.find((study) => study.id === id))
    .find(Boolean) ||
  caseStudies.find((study) => study.productId === product.id);

const caseStudyHref = relatedCaseStudy
  ? `/case-studies/${relatedCaseStudy.slug}`
  : "/case-studies";

  const priorityIcons = [BookOpen, Coffee, Users];
  const highlightIcons = [Compass, Coffee, Users];

  return (
    <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to products
      </Link>

      {/* PRODUCT INTRODUCTION */}
      <section className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground">
              {product.category}
            </span>
            <span className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">
              {product.status}
            </span>
            <span className="text-xs text-muted-foreground">
              {product.projectType}
            </span>
          </div>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {product.name}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {product.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {liveDemoUrl ? (
              <a
                href={liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Launch App
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            ) : prototypeUrl ? (
              <a
                href={prototypeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                View Figma Prototype
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex min-h-12 items-center rounded-full border border-border px-5 text-sm text-muted-foreground">
                Application link coming soon
              </span>
            )}

          <Link
  href={caseStudyHref}
  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
>
  {relatedCaseStudy ? "View Case Study" : "View Case Studies"}
  <ArrowUpRight className="size-4" aria-hidden="true" />
</Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {product.industries.map((industry) => (
              <span
                key={industry}
                className="rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>

        <div
  className={`relative aspect-[16/10] overflow-hidden rounded-3xl border border-border ${
    product.imageBackground || "bg-muted"
  }`}
>
          {product.image ? (
            <img
              src={product.image}
              alt={`${product.name} product preview`}
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <div className="flex size-20 items-center justify-center rounded-2xl border border-border bg-background text-3xl font-semibold text-primary shadow-sm">
                {product.name.charAt(0)}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PRODUCT OVERVIEW */}
      <section className="mt-16 grid gap-12 border-t border-border py-12 lg:grid-cols-[0.8fr_1.2fr] lg:py-16">
        <div>
          <p className="text-sm font-medium text-primary">OVERVIEW</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            About the product
          </h2>
        </div>

        <p className="max-w-3xl text-base leading-8 text-muted-foreground">
          {product.description}
        </p>
      </section>

      {/* KEY FEATURES */}
      {product.features?.length > 0 && (
        <section className="border-t border-border py-12 lg:py-16">
          <p className="text-sm font-medium text-primary">CAPABILITIES</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Key features
          </h2>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {product.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-border bg-card p-5"
              >
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="text-sm leading-6">{feature}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* EXPERIENCE PRIORITIES */}
      {product.experiencePriorities?.length > 0 && (
        <section className="border-t border-border py-12 lg:py-16">
          <p className="text-sm font-medium text-primary">
            EXPERIENCE STRATEGY
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Experience priorities
          </h2>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.experiencePriorities.map((item, index) => {
              const Icon = priorityIcons[index % priorityIcons.length];

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-border bg-card p-6"
                >
                  <Icon
                    className="size-6 text-primary"
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* EXPERIENCE HIGHLIGHTS */}
      {product.experienceHighlights?.length > 0 && (
        <section className="border-t border-border py-12 lg:py-16">
          <p className="text-sm font-medium text-primary">
            THE EXPERIENCE
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Experience highlights
          </h2>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.experienceHighlights.map((item, index) => {
              const Icon = highlightIcons[index % highlightIcons.length];

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-border bg-card p-6"
                >
                  <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* BUSINESS UNITS - FOR OTHER PRODUCTS */}
      {!product.experiencePriorities?.length &&
        product.businessUnits?.length > 0 && (
          <section className="border-t border-border py-12 lg:py-16">
            <p className="text-sm font-medium text-primary">
              PRODUCT CONTEXT
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Business units
            </h2>

            <div className="mt-7 flex flex-wrap gap-3">
              {product.businessUnits.map((unit) => (
                <div
                  key={unit}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm"
                >
                  <Layers3
                    className="size-4 text-primary"
                    aria-hidden="true"
                  />
                  {unit}
                </div>
              ))}
            </div>
          </section>
        )}

      {/* CASE STUDY CTA */}
      <section className="mt-4 rounded-3xl border border-border bg-card p-6 sm:p-10 lg:p-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">
              KEEP EXPLORING
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Explore the design story
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
              Discover the decisions and design approach behind this work.
            </p>
          </div>

          <Link
  href={caseStudyHref}
  className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
>
  {relatedCaseStudy ? "Explore Case Study" : "Explore Case Studies"}
  <ArrowUpRight className="size-4" aria-hidden="true" />
</Link>
        </div>
      </section>
    </div>
  );
}
