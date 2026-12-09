
import { Manrope } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { GlobalNav } from "@/components/global-nav";
import { MerskovaLogo } from "@/components/merskova-logo";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "MERSKOVA — Independent Products. One Unified Ecosystem.",
    template: "%s | MERSKOVA",
  },
  description:
    "Explore MERSKOVA, a unified ecosystem of independent digital products, applications and experiences across industries and business domains.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <GlobalNav />

          <main className="flex flex-1 flex-col">
            {children}
          </main>

          <footer className="border-t border-border bg-background">
  <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10">
    <MerskovaLogo variant="full" />

    <div className="mt-8 flex flex-col gap-2 border-t border-border pt-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <p>© 2026 MERSKOVA</p>
      <p>Independent Products. One Unified Ecosystem.</p>
    </div>
  </div>
</footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
