
import { ApplicationPlayground } from "../../components/application-playground.jsx";
import { products } from "../../data/products.js";

export const metadata = {
  title: "Application Playground",
  description:
    "Explore interactive product demos, analytics applications, and design prototypes.",
};

export default function PlaygroundPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      <header className="max-w-3xl">
        <p className="text-sm font-medium text-primary">
          Interactive experiences
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Application Playground
        </h1>

        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          Explore interactive applications and product experiences.
          Discover each project, understand its capabilities, and open
          available demos or prototypes.
        </p>
      </header>

      <ApplicationPlayground products={products} />
    </main>
  );
}
