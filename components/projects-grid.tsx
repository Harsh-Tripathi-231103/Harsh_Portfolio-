"use client";

import { useMemo, useState } from "react";

import { ProjectCard } from "@/components/project-card";
import { ProjectFilters } from "@/components/project-filters";
import type { Project } from "@/lib/schema";

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const categories = useMemo(() => ["All", ...new Set(projects.map((item) => item.category))], [projects]);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(
    () => projects.filter((item) => (activeCategory === "All" ? true : item.category === activeCategory)),
    [activeCategory, projects]
  );

  return (
    <div>
      <ProjectFilters categories={categories} active={activeCategory} onChange={setActiveCategory} />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
