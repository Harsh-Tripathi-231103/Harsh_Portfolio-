import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: {
    slug: string;
    title: string;
    category: string;
    shortSummary: string;
    impactMetric: string;
    techStack: string[];
    repoUrl: string;
    liveUrl?: string;
    thumbnail?: string;
  };
  className?: string;
};

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Card className={cn("group overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-accent/50", className)}>
      <div className="relative h-44 overflow-hidden border-b bg-muted">
        {project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt={`${project.title} preview`}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="hero-grid h-full w-full" />
        )}
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
          <Badge>{project.category}</Badge>
        </div>
        <p className="text-sm text-foreground/80">{project.shortSummary}</p>
        <p className="text-sm font-medium text-accent">{project.impactMetric}</p>
        <div className="flex flex-wrap gap-2">
          {project.techStack.slice(0, 4).map((tech) => (
            <span key={tech} className="rounded-full border px-2.5 py-1 text-xs text-foreground/75">
              {tech}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4 pt-2 text-sm">
          <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1 hover:text-accent">
            Case study <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link href={project.repoUrl} target="_blank" className="inline-flex items-center gap-1 text-foreground/75 hover:text-accent">
            Code <Github className="h-3.5 w-3.5" />
          </Link>
          {project.liveUrl ? (
            <Link href={project.liveUrl} target="_blank" className="inline-flex items-center gap-1 text-foreground/75 hover:text-accent">
              Live <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
