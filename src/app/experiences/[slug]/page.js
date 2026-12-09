
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Smartphone,
  Building2,
  ChartNoAxesCombined,
  Layers3,
  Factory,
  BriefcaseBusiness,
} from "lucide-react";

import { products } from "../../../data/products.js";

const experiences = {
  web: {
    name: "Web Experience",
    category: "Web",
    eyebrow: "DIGITAL WEB EXPERIENCES",
    description:
      "Explore websites, digital platforms, and browser-based applications designed to create engaging, accessible, and seamless digital experiences.",
    icon: Globe2,
    color: "#1261E8",
    tint: "#EAF1FF",
    capabilities: [
      "Digital websites and platforms",
      "E-commerce experiences",
      "Brand and service experiences",
      "Responsive web applications",
    ],
  },
  mobile: {
    name: "Mobile Experience",
    category: "Mobile",
    eyebrow: "CONNECTED MOBILE EXPERIENCES",
    description:
      "Discover mobile applications that bring services, content, and digital experiences closer to users through intuitive mobile-first interactions.",
    icon: Smartphone,
    color: "#8B20E8",
    tint: "#F4EAFE",
    capabilities: [
      "Mobile-first applications",
      "Digital content experiences",
      "Healthcare and wellness applications",
      "Connected user experiences",
    ],
  },
  business: {
    name: "Business Experience",
    category: "Business",
    eyebrow: "ENTERPRISE BUSINESS SOLUTIONS",
    description:
      "Explore business applications that support enterprise workflows, workforce operations, customer relationships, and organizational processes.",
    icon: Building2,
    color: "#FF9D00",
    tint: "#FFF4E0",
    capabilities: [
      "Enterprise business applications",
      "Workforce management",
      "Customer relationship management",
      "Business workflow management",
    ],
  },
  analytics: {
    name: "Analytics Experience",
    category: "Analytics",
    eyebrow: "DATA & ANALYTICS EXPERIENCES",
    description:
      "Discover analytical products that transform complex data into meaningful insights through business intelligence, data visualization, and operational analytics.",
    icon: ChartNoAxesCombined,
    color: "#08B978",
    tint: "#E6F8F1",
    capabilities: [
      "Business intelligence and reporting",
      "Data visualization and storytelling",
      "Operational analytics",
      "Performance and decision intelligence",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(experiences).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const experience = experiences[slug];

  if (!experience) {
    return { title: "Experience Not Found" };
  }

  return {
    title: experience.name,
    description: experience.description,
  };
}

export default async function ExperiencePage({ params }) {
  const { slug } = await params;
  const experience = experiences[slug];

  if (!experience) {
    notFound();
  }

  const Icon = experience.icon;

  const experienceProducts = products.filter(
    (product) => product.category === experience.category
  );

  const relatedIndustries = [
    ...new Set(
      experienceProducts.flatMap((product) => product.industries || [])
    ),
  ];

  const relatedBusinessUnits = [
    ...new Set(
      experienceProducts.flatMap((product) => product.businessUnits || [])
    ),
  ];

  return (
    <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to home
      </Link>

      {/* Experience Overview */}
      <section
        className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-10 lg:p-14"
        style={{
          "--experience-color": experience.color,
          "--experience-tint": experience.tint,
        }}
      >
        <div
          className="flex size-12 items-center justify-center rounded-xl"
          style={{
            backgroundColor: "var(--experience-tint)",
            color: "var(--experience-color)",
          }}
        >
          <Icon className="size-6" />
        </div>

        <p className="mt-6 text-sm font-medium text-primary">
          {experience.eyebrow}
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          {experience.name}
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          {experience.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <div className="rounded-xl border border-border bg-background px-4 py-3">
            <p className="text-2xl font-semibold">
              {experienceProducts.length}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Applications
            </p>
          </div>

          <div className="rounded-xl border border-border bg-background px-4 py-3">
            <p className="text-2xl font-semibold">
              {relatedIndustries.length}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Industry connections
            </p>
          </div>

          <div className="rounded-xl border border-border bg-background px-4 py-3">
            <p className="text-2xl font-semibold">
              {relatedBusinessUnits.length}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Business contexts
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="mt-14">
        <div className="mb-6">
          <p className="text-sm font-medium text-primary">
            EXPERIENCE CAPABILITIES
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            What this experience includes
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {experience.capabilities.map((capability) => (
            <div
              key={capability}
              className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5"
            >
              <span
                className="flex size-9 shrink-0 items-center justify-center rounded-lg"
                style={{
                  backgroundColor: experience.tint,
                  color: experience.color,
                }}
              >
                <Layers3 className="size-4" />
              </span>

              <p className="text-sm font-medium leading-6">
                {capability}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Applications */}
      <section className="mt-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">
              APPLICATION DIRECTORY
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Applications in {experience.category}
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            All applications
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {experienceProducts.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {experienceProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col rounded-2xl border border-border bg-card p-5 sm:p-6"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Layers3 className="size-5" />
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
                  className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
                >
                  Explore Application
                  <ArrowUpRight className="size-4" />
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-border px-6 py-12 text-center">
            No applications are available in this experience yet.
          </div>
        )}
      </section>

      {/* Related Business Context */}
      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <Factory className="size-6 text-primary" />
          <h2 className="mt-4 text-xl font-semibold">
            Related Industries
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {relatedIndustries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-border bg-background px-3 py-2 text-xs text-muted-foreground"
              >
                {industry}
              </span>
            ))}
          </div>
          <Link
            href="/industries"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            Explore Industries
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <BriefcaseBusiness className="size-6 text-primary" />
          <h2 className="mt-4 text-xl font-semibold">
            Related Business Units
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {relatedBusinessUnits.map((unit) => (
              <span
                key={unit}
                className="rounded-full border border-border bg-background px-3 py-2 text-xs text-muted-foreground"
              >
                {unit}
              </span>
            ))}
          </div>
          <Link
            href="/business-segments"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            Explore Business Segments
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <div className="mt-14 border-t border-border pt-6">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Explore all applications
        </Link>
      </div>
    </div>
  );
}
