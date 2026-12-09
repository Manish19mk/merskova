
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Wallet,
  Users,
  Megaphone,
  ShoppingCart,
  Settings,
  ShieldCheck,
  HeartHandshake,
  Monitor,
  Database,
  FlaskConical,
  BriefcaseBusiness,
} from "lucide-react";

import { businessSegments } from "../../data/business-segments.js";
import { products } from "../../data/products.js";

const iconMap = {
  Wallet,
  Users,
  Megaphone,
  ShoppingCart,
  Settings,
  ShieldCheck,
  HeartHandshake,
  Monitor,
  Database,
  FlaskConical,
};

export const metadata = {
  title: "Business Segments",
  description:
    "Explore business functions and the applications supporting them across the MERSKOVA ecosystem.",
};

export default function BusinessSegmentsPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to home
      </Link>

      <section className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-10 lg:p-14">
        <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <BriefcaseBusiness className="size-6" />
        </div>

        <p className="mt-6 text-sm font-medium text-primary">
          BUSINESS ECOSYSTEM
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          Business Segments
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          Explore business functions, understand their operational needs,
          and discover the applications designed to support them across
          the MERSKOVA ecosystem.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <div className="rounded-xl border border-border bg-background px-4 py-3">
            <p className="text-2xl font-semibold">
              {businessSegments.length}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Business segments
            </p>
          </div>

          <div className="rounded-xl border border-border bg-background px-4 py-3">
            <p className="text-2xl font-semibold">
              {products.filter((product) =>
                businessSegments.some((segment) =>
                  segment.productIds.includes(product.id)
                )
              ).length}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Mapped applications
            </p>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">
              EXPLORE BUSINESS FUNCTIONS
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              All business segments
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            Discover applications associated with each business function.
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {businessSegments.map((segment) => {
            const Icon = iconMap[segment.icon];

            const segmentProducts = products.filter((product) =>
              segment.productIds.includes(product.id)
            );

            return (
              <article
                key={segment.id}
                className="flex flex-col rounded-2xl border border-border bg-card p-5 sm:p-6"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  {Icon && <Icon className="size-5" />}
                </div>

                <h3 className="mt-5 text-lg font-semibold">
                  {segment.name}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">
                  {segment.description}
                </p>

                <div className="mt-5 border-t border-border pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Related applications ({segmentProducts.length})
                    </p>

                    {segmentProducts.length === 0 && (
                      <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                        Coming Soon
                      </span>
                    )}
                  </div>

                  {segmentProducts.length > 0 ? (
                    <div className="mt-3 flex flex-col gap-2">
                     
{segmentProducts.map((product) => {
  const isAvailable = product.status === "Live demo";

  const content = (
    <>
      <span className="min-w-0">
        <span className="block text-sm font-medium">
          {product.name}
        </span>
        <span className="mt-1 block text-xs text-muted-foreground">
          {product.status}
        </span>
      </span>

      {isAvailable && (
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  return isAvailable ? (
    <Link
      key={product.id}
      href={`/products/${product.slug}`}
      className="group -mx-2 flex items-center justify-between gap-3 rounded-lg p-2 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {content}
    </Link>
  ) : (
    <div
      key={product.id}
      className="flex items-center justify-between gap-3 rounded-lg p-2 -mx-2"
    >
      {content}
    </div>
  );
})}

                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-muted-foreground">
                      Applications for this business segment will be
                      introduced as the ecosystem expands.
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="mt-14 border-t border-border pt-6">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          Explore all applications
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
