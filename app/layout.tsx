import type { Metadata } from "next";
import { Manrope } from "next/font/google";

import "@/app/globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteConfig } from "@/lib/content";

const manrope = Manrope({ subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const site = getSiteConfig();

  return {
    title: `${site.name} | Portfolio`,
    description: site.tagline
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const site = getSiteConfig();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={manrope.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div className="relative min-h-screen">
            <SiteHeader site={site} />
            <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">{children}</main>
            <SiteFooter site={site} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

