
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

function TextBlock({ block }) {
  return (
    <div className="space-y-3">
      {block.heading && (
        <h3 className="text-lg font-semibold tracking-tight">
          {block.heading}
        </h3>
      )}

      <p className="max-w-3xl text-base leading-8 text-muted-foreground">
        {block.content}
      </p>
    </div>
  );
}

function ImageBlock({ block }) {
  return (
    <figure className="space-y-3">
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-muted">
        <Image
          src={block.src}
          alt={block.alt || ""}
          fill
          sizes="(max-width: 768px) 100vw, 80vw"
          className="object-cover"
        />
      </div>

      {block.caption && (
        <figcaption className="text-sm text-muted-foreground">
          {block.caption}
        </figcaption>
      )}
    </figure>
  );
}

function GalleryBlock({ block }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {block.images?.map((image, index) => (
        <figure key={`${image.src}-${index}`} className="space-y-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-muted">
            <Image
              src={image.src}
              alt={image.alt || ""}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>

          {image.caption && (
            <figcaption className="text-sm text-muted-foreground">
              {image.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

function ListBlock({ block }) {
  return (
    <div className="space-y-3">
      {block.heading && (
        <h3 className="text-lg font-semibold tracking-tight">
          {block.heading}
        </h3>
      )}

      <ul className="space-y-3">
        {block.items?.map((item, index) => (
          <li
            key={index}
            className="flex gap-3 text-base leading-7 text-muted-foreground"
          >
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MetricsBlock({ block }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {block.items?.map((item, index) => (
        <div
          key={index}
          className="rounded-2xl border border-border bg-card p-5"
        >
          <p className="text-2xl font-semibold tracking-tight">
            {item.value}
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}

function ComparisonBlock({ block }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {[block.before, block.after].map((item, index) => (
        <figure key={index} className="space-y-3">
          <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-muted">
            <Image
              src={item.src}
              alt={item.alt || ""}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <figcaption className="text-sm font-medium">
            {item.label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function LinkBlock({ block }) {
  return (
    <Link
      href={block.url}
      target={block.external ? "_blank" : undefined}
      rel={block.external ? "noopener noreferrer" : undefined}
      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
    >
      {block.label}
      <ArrowUpRight className="size-4" />
    </Link>
  );
}

function ContentBlock({ block }) {
  switch (block.type) {
    case "text":
      return <TextBlock block={block} />;

    case "image":
      return <ImageBlock block={block} />;

    case "gallery":
      return <GalleryBlock block={block} />;

    case "list":
      return <ListBlock block={block} />;

    case "metrics":
      return <MetricsBlock block={block} />;

    case "comparison":
      return <ComparisonBlock block={block} />;

    case "link":
      return <LinkBlock block={block} />;

    default:
      return null;
  }
}

export function CaseStudyRenderer({ sections = [] }) {
  return (
    <div className="min-w-0 space-y-16">
      {sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-28 space-y-6"
        >
          <div className="space-y-3">
            {section.number && (
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                {section.number}
              </p>
            )}

            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {section.title}
            </h2>

            {section.description && (
              <p className="max-w-3xl text-base leading-8 text-muted-foreground">
                {section.description}
              </p>
            )}
          </div>

          <div className="space-y-8">
            {section.blocks?.map((block, blockIndex) => (
              <ContentBlock
                key={`${section.id}-${blockIndex}`}
                block={block}
              />
            ))}

            {!section.blocks && section.content && (
              <p className="max-w-3xl text-base leading-8 text-muted-foreground">
                {section.content}
              </p>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
