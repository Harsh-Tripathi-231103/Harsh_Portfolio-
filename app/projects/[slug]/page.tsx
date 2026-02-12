import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { InstructionBanner } from "@/components/instruction-banner";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProjectBySlug, getProjects } from "@/lib/content";

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export default function ProjectCaseStudyPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const caseStudy = project.caseStudy;

  return (
    <div className="space-y-10">
      <InstructionBanner />
      <section className="rounded-hero border bg-card p-8 shadow-soft">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Badge>{project.category}</Badge>
          <p className="text-sm text-accent">{project.impactMetric}</p>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h1>
        <p className="mt-3 max-w-3xl text-foreground/80">{project.shortSummary}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span key={tech} className="rounded-full border px-3 py-1 text-xs text-foreground/75">
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-6 flex gap-3">
          <Button asChild>
            <Link target="_blank" href={project.repoUrl}>
              View Code
            </Link>
          </Button>
          {project.liveUrl ? (
            <Button asChild variant="secondary">
              <Link target="_blank" href={project.liveUrl}>
                View Live
              </Link>
            </Button>
          ) : null}
        </div>
      </section>

      {caseStudy?.problem ? (
        <section>
          <SectionHeading title="Problem" />
          <p className="rounded-card border bg-card p-5 text-foreground/80">{caseStudy.problem}</p>
        </section>
      ) : null}

      {caseStudy?.constraints?.length ? (
        <section>
          <SectionHeading title="Constraints" />
          <ul className="grid gap-3">
            {caseStudy.constraints.map((constraint) => (
              <li key={constraint} className="rounded-card border bg-card p-4 text-sm text-foreground/80">
                {constraint}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {caseStudy?.solution ? (
        <section>
          <SectionHeading title="Solution" />
          <p className="rounded-card border bg-card p-5 text-foreground/80">{caseStudy.solution}</p>
        </section>
      ) : null}

      {caseStudy?.architecture?.length ? (
        <section>
          <SectionHeading title="Architecture" />
          <ul className="grid gap-3 md:grid-cols-2">
            {caseStudy.architecture.map((item) => (
              <li key={item} className="rounded-card border bg-card p-4 text-sm text-foreground/80">
                {item}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {caseStudy?.outcomeMetrics?.length ? (
        <section>
          <SectionHeading title="Outcomes" />
          <ul className="grid gap-3 md:grid-cols-2">
            {caseStudy.outcomeMetrics.map((metric) => (
              <li key={metric} className="rounded-card border border-accent/30 bg-accent/5 p-4 text-sm text-foreground/85">
                {metric}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {caseStudy?.whatNext ? (
        <section>
          <SectionHeading title="What Next" />
          <p className="rounded-card border bg-card p-5 text-foreground/80">{caseStudy.whatNext}</p>
        </section>
      ) : null}

      {caseStudy?.galleryImages?.length ? (
        <section>
          <SectionHeading title="Gallery" />
          <div className="grid gap-4 sm:grid-cols-2">
            {caseStudy.galleryImages.map((src) => (
              <div key={src} className="relative h-56 overflow-hidden rounded-card border bg-muted">
                <Image src={src} alt={`${project.title} gallery`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
