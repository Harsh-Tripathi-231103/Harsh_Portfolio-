"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

type NavItem = { label: string; href: string };
type Site = { name: string; navigation: NavItem[] };

function useActiveHash(nav: NavItem[]) {
  const [hash, setHash] = useState("");

  useEffect(() => {
    const sectionHrefs = nav.filter((item) => item.href.startsWith("/#") || item.href.startsWith("#"));

    if (!sectionHrefs.length) {
      return;
    }

    const ids = sectionHrefs
      .map((item) => (item.href.startsWith("/#") ? item.href.replace("/#", "") : item.href.replace("#", "")))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setHash(`#${visible.target.id}`);
        }
      },
      { threshold: [0.25, 0.5, 0.8] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [nav]);

  return hash;
}

export function SiteHeader({ site }: { site: Site }) {
  const pathname = usePathname();
  const activeHash = useActiveHash(site.navigation);

  const active = useMemo(() => {
    return site.navigation.find((item) => {
      if (item.href.startsWith("#") || item.href.startsWith("/#")) {
        return pathname === "/" && activeHash && item.href.endsWith(activeHash);
      }

      return item.href === pathname;
    })?.href;
  }, [activeHash, pathname, site.navigation]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 mx-auto max-w-6xl px-4 pt-4 sm:px-6 lg:px-8">
      <div className="rounded-hero border border-border/80 bg-background/75 px-4 py-3 shadow-soft backdrop-blur">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            {site.name}
          </Link>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {site.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm transition-colors",
                  active === item.href ? "bg-accent/12 text-accent" : "text-foreground/70 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
