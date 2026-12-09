
"use client";

import { useEffect, useState } from "react";

export function CaseStudyNavigation({ sections = [] }) {
  const [activeSection, setActiveSection] = useState(
    sections[0]?.id || ""
  );

  useEffect(() => {
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-100px 0px -65% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [sections]);

  if (!sections.length) return null;

  return (
    <nav
      aria-label="Case study sections"
      className="rounded-2xl border border-border p-5"
    >
      <h2 className="text-sm font-semibold">
        On this page
      </h2>

      <ul className="mt-4 space-y-2">
        {sections.map((section, index) => {
          const isActive = activeSection === section.id;

          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`flex items-start gap-3 rounded-lg px-2 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-accent font-medium text-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <span className="shrink-0 text-xs opacity-70">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span>{section.title}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
