import "server-only";

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

import {
  type AboutContent,
  type CaseStudy,
  type ContactContent,
  type HomeContent,
  type Project,
  type SiteConfig,
  portfolioSchema
} from "@/lib/schema";

const portfolioPath = path.join(process.cwd(), "content", "portfolio.md");

function readPortfolioRaw() {
  const raw = fs.readFileSync(portfolioPath, "utf8");
  const { data } = matter(raw);
  return portfolioSchema.parse(data);
}

export function getSiteConfig(): SiteConfig {
  const parsed = readPortfolioRaw();
  return {
    ...parsed.site,
    navigation: parsed.navigation
  };
}

export function getHomeContent(): HomeContent {
  return readPortfolioRaw().home;
}

export function getProjects(): Project[] {
  return readPortfolioRaw().projects;
}

export function getProjectBySlug(slug: string): (Project & { caseStudy?: CaseStudy }) | null {
  const parsed = readPortfolioRaw();
  const project = parsed.projects.find((item) => item.slug === slug);

  if (!project) {
    return null;
  }

  const caseStudy = parsed.caseStudies.find((item) => item.slug === slug);
  return {
    ...project,
    caseStudy
  };
}

export function getAboutContent(): AboutContent {
  return readPortfolioRaw().about;
}

export function getContactContent(): ContactContent {
  return readPortfolioRaw().contact;
}
