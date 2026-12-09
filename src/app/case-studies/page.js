
import { CaseStudiesBrowser } from "../../components/case-studies-browser.jsx";
import { caseStudies } from "../../data/case-studies.js";

export const metadata = {
  title: "Case Studies",
  description:
    "Explore product design case studies across analytics, enterprise applications, and digital experiences.",
};

export default function CaseStudiesPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      <header className="max-w-3xl">
        <p className="text-sm font-medium text-primary">
          Selected work
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Case Studies
        </h1>

        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          Explore the thinking behind the products—from understanding
          problems to structuring workflows and designing useful
          digital experiences.
        </p>
      </header>

      <CaseStudiesBrowser studies={caseStudies} />
    </div>
  );
}
