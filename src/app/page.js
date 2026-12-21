
import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Smartphone,
  Building2,
  ChartNoAxesCombined,
  Layers3,
  Factory,
  BriefcaseBusiness,
  BookOpen,
  PlayCircle,
} from "lucide-react";

const experienceGroups = [
  {
    name: "Web",
    description: "Websites, platforms and browser-based experiences.",
    icon: Globe2,
    number: "01",
    color: "#1261E8",
    tint: "#EAF1FF",
    href: "/experiences/web",
  },
  {
    name: "Mobile",
    description: "Mobile applications and connected experiences.",
    icon: Smartphone,
    number: "02",
    color: "#8B20E8",
    tint: "#F4EAFE",
    href: "/experiences/mobile",
  },
  {
    name: "Business",
    description: "Enterprise solutions and business applications.",
    icon: Building2,
    number: "03",
    color: "#FF9D00",
    tint: "#FFF4E0",
    href: "/experiences/business",
  },
  {
    name: "Analytics",
    description: "Data-driven products and analytical experiences.",
    icon: ChartNoAxesCombined,
    number: "04",
    color: "#08B978",
    tint: "#E6F8F1",
    href: "/experiences/analytics",
  },
];


const discoveryItems = [
  {
    title: "Industries",
    description: "Explore products across different industry domains.",
    href: "/industries",
    icon: Factory,
  },
  {
    title: "Business Segments",
    description: "Discover business functions and operational contexts.",
    href: "/business-segments",
    icon: BriefcaseBusiness,
  },
  {
    title: "Applications",
    description: "Explore the applications within the ecosystem.",
    href: "/products",
    icon: Layers3,
  },
];


export default function Home() {
const featuredProducts = [
  "carevia",
  "supply-chain-intelligence",
  "aurel-studio",
]
  .map((id) => products.find((product) => product.id === id))
  .filter((product) => product && product.featured);
  return (
    <>
      
      {/* Hero */}
      <section className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-6">
          {/* Hero Content */}
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-medium tracking-wide text-muted-foreground">
              <span className="size-2 rounded-full bg-primary" />
              A UNIFIED PRODUCT ECOSYSTEM
            </div>

            <h1 className="max-w-none text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-6xl">
  Independent Products.
  <br />
  <span className="text-primary">
    One Unified Ecosystem.
  </span>
</h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              MERSKOVA brings together digital products, applications
              and experiences across industries and business domains
              into one connected ecosystem.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Explore Applications
                <ArrowRight className="size-4" />
              </Link>

              <Link
                href="/industries"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-muted"
              >
                Explore Industries
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* Ecosystem Illustration */}
          <div className="relative flex items-center justify-center">
            <Image
              src="/images/merskova-ecosystem.png"
              alt="MERSKOVA ecosystem connecting Web, Mobile, Business and Analytics experiences"
              width={1536}
              height={1024}
              priority
              className="h-auto w-full max-w-[650px] object-contain"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

        </div>
      </section>

      

      {/* Experience Groups */}
      <section className="border-y border-border bg-card/50">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-primary">
              EXPERIENCE GROUPS
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Different experiences. One ecosystem.
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              MERSKOVA brings together products across four
              experience groups, each addressing different
              digital needs and use cases.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {experienceGroups.map((group) => {
              const Icon = group.icon;

              return (
                <Link
                  key={group.name}
                  href={group.href}
                  className="group flex min-h-[260px] flex-col rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  style={{
                    "--group-color": group.color,
                    "--group-tint": group.tint,
                  }}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className="flex size-11 items-center justify-center rounded-xl transition-colors"
                      style={{
                        backgroundColor: "var(--group-tint)",
                        color: "var(--group-color)",
                      }}
                    >
                      <Icon className="size-5" />
                    </span>

                    <span
                      className="text-xs font-medium"
                      style={{ color: "var(--group-color)" }}
                    >
                      {group.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-lg font-semibold tracking-tight">
                    {group.name}
                  </h3>

                  <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">
                    {group.description}
                  </p>

                  <span
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium"
                    style={{ color: "var(--group-color)" }}
                  >
                    Explore
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>

                  <span
                    className="mt-5 h-0.5 w-0 rounded-full transition-all duration-300 group-hover:w-full"
                    style={{ backgroundColor: "var(--group-color)" }}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      
      {/* Ecosystem Discovery */}
      <section className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        {/* Section Header */}
        <div className="mb-10 grid gap-5 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-sm font-medium tracking-wide text-primary">
              ECOSYSTEM DISCOVERY
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Explore by context.
            </h2>
          </div>

          <p className="max-w-xl text-base leading-7 text-muted-foreground lg:ml-auto lg:pb-1">
            Understand where applications operate, which business
            functions they support and how different solutions
            connect across the ecosystem.
          </p>
        </div>

        {/* Discovery Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {discoveryItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="size-5" />
                </span>

                <h3 className="mt-6 text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                  Discover
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>


     

{/* Featured Applications */}
{featuredProducts.length > 0 && (
  <section className="border-y border-border bg-card/50">
    <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">

      {/* Section Header */}
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p
            className="text-sm font-medium tracking-wide"
            style={{ color: "#1261e8" }}
          >
            FEATURED APPLICATIONS
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Explore selected experiences.
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            Discover selected products across different industries,
            business domains and digital experiences.
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
        >
          View all applications
          <ArrowUpRight className="size-4" />
        </Link>
      </div>

      {/* Featured Product Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featuredProducts.map((product) => (
          <article
            key={product.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="overflow-hidden border-b border-border bg-card p-4">
              <img
                src={product.image}
                alt={`${product.name} application preview`}
                className="aspect-[16/10] w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                  {product.category}
                </span>

                {product.industries?.slice(0, 1).map((industry) => (
                  <span
                    key={industry}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                  >
                    {industry}
                  </span>
                ))}
              </div>

              <h3 className="mt-5 text-xl font-semibold tracking-tight">
                {product.name}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                {product.summary}
              </p>

              <Link
                href={`/products/${product.slug}`}
                className="mt-6 inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium transition-colors hover:text-primary"
              >
                Explore Application
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)}


      
      {/* Behind the Work */}
      <section className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mb-10">
          <p className="text-sm font-medium tracking-wide text-primary">
            BEHIND THE WORK
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Explore the thinking behind the experiences.
          </h2>
        </div>

        <div className="grid gap-5">
          <Link
            href="/case-studies"
            className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md sm:p-8"
          >
            <BookOpen className="size-7 text-primary" />

            <h3 className="mt-6 text-xl font-semibold">
              Case Studies
            </h3>

            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
              Explore the research, product thinking, design decisions
              and problem-solving behind each experience.
            </p>

            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
              Explore Case Studies
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

    </>
  );
}
