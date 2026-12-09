
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  FolderOpen,
} from "lucide-react";

import { caseStudies } from "../../../data/case-studies.js";
import { products } from "../../../data/products.js";
import { industries } from "../../../data/industries.js";

import { CaseStudyRenderer } from "../../../components/case-studies/case-study-renderer.jsx";
import { CaseStudyNavigation } from "../../../components/case-studies/case-study-navigation.jsx";

export function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: study.title,
    description: study.summary,
  };
}

export default async function CaseStudyDetailPage({ params }) {
  const { slug } = await params;

  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    notFound();
  }

  const relatedProduct = products.find(
    (product) => product.id === study.productId
  );

  const relatedIndustries = industries.filter((industry) =>
    study.industryIds?.includes(industry.id)
  );

  const hasLiveDemo = Boolean(
    relatedProduct?.links?.liveDemo?.trim()
  );

  const hasPrototype = Boolean(
    relatedProduct?.links?.prototype?.trim()
  );

  const sections = study.sections || [];

  return (
    <article className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      <Link
        href="/case-studies"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to case studies
      </Link>

      {/* Project Introduction */}
      <header className="mt-8 max-w-4xl">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            {study.category}
          </span>

          <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            {study.projectType}
          </span>
        </div>

        <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          {study.title}
        </h1>

        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
          {study.summary}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          {hasLiveDemo && (
            <a
              href={relatedProduct.links.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Launch application
              <ExternalLink className="size-4" />
            </a>
          )}

          {hasPrototype && (
            <a
              href={relatedProduct.links.prototype}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-accent"
            >
              View prototype
              <ArrowUpRight className="size-4" />
            </a>
          )}
        </div>
      </header>

      {/* Case Study Content */}
      <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-12">
          {/* Project Cover */}
        <section
  aria-label="Project cover"
  className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-[#100B08]"
>
  {study.coverImage ? (
    <Image
      src={study.coverImage}
      alt={`${study.title} project homepage`}
      fill
      priority
      sizes="(max-width: 1024px) 100vw, 75vw"
      className="object-contain"
    />
  ) : (
    <div className="flex h-full items-center justify-center">
      <FolderOpen className="size-12 text-muted-foreground" />
    </div>
  )}
</section>

          {/* Dynamic Case Study Sections */}
          <CaseStudyRenderer sections={sections} />

          {/* Legacy Outcome Support */}
          {study.outcome && (
            <section
              id="outcomes"
              className="scroll-mt-28"
            >
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Outcomes
              </h2>

              <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">
                {study.outcome}
              </p>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="sticky top-24 self-start space-y-6">
          {/* Project Details */}
          <section className="rounded-2xl border border-border p-5">
            <h2 className="text-sm font-semibold">
              Project details
            </h2>

            <dl className="mt-5 space-y-4">
              <div>
                <dt className="text-xs text-muted-foreground">
                  Project type
                </dt>

                <dd className="mt-1 text-sm font-medium">
                  {study.projectType}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">
                  Category
                </dt>

                <dd className="mt-1 text-sm font-medium">
                  {study.category}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">
                  Related application
                </dt>

                <dd className="mt-1">
                  {relatedProduct ? (
                    <Link
                      href={`/products/${relatedProduct.slug}`}
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      {relatedProduct.name}
                    </Link>
                  ) : (
                    <span className="text-sm text-muted-foreground">
                      Not linked yet
                    </span>
                  )}
                </dd>
              </div>
            </dl>
          </section>

          {/* Related Industries */}
          <section className="rounded-2xl border border-border p-5">
            <h2 className="text-sm font-semibold">
              Related industries
            </h2>

            {relatedIndustries.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {relatedIndustries.map((industry) => (
                  <li key={industry.id}>
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {industry.name}
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">
                Industry links will be added when available.
              </p>
            )}
          </section>

          {/* Case Study Navigation */}
          {sections.length > 0 && (
            <CaseStudyNavigation sections={sections} />
          )}
        </aside>
      </div>

      {/* Bottom Navigation */}
      <div className="mt-14 border-t border-border pt-6">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-sm font-medium hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          Explore more case studies
        </Link>
      </div>
    </article>
  );
}
