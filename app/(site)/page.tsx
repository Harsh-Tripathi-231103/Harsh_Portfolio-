import Link from "next/link";

import { HeroVisual } from "@/components/hero-visual";
import { InstructionBanner } from "@/components/instruction-banner";
import { ProjectCard } from "@/components/project-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { SkillsTabs } from "@/components/skills-tabs";
import { TimelineItem } from "@/components/timeline-item";
import { Button } from "@/components/ui/button";
import { getHomeContent, getProjects, getSiteConfig } from "@/lib/content";

export default function HomePage() {
  const site = getSiteConfig();
  const home = getHomeContent();
  const projects = getProjects();
  const featured = projects.filter((project) => home.featuredProjects.includes(project.slug));

  return (
    <div className="space-y-20">
      <InstructionBanner />

      <section id="home" className="relative overflow-hidden rounded-hero border bg-card p-8 shadow-layer sm:p-12">
        <HeroVisual />
        <div className="relative z-10 max-w-3xl space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">{site.roleHeadline}</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{home.heroTitle}</h1>
          <p className="text-base text-foreground/80 sm:text-lg">{home.heroSubtitle || site.tagline}</p>
          <div className="flex flex-wrap items-center gap-3">
            {home.heroCtas.map((cta, idx) => (
              <Button key={cta.href} asChild magnetic={idx === 0} variant={idx === 0 ? "primary" : "secondary"}>
                <Link href={cta.href}>{cta.label}</Link>
              </Button>
            ))}
          </div>
          {home.highlights.length ? (
            <div className="grid gap-3 pt-4 sm:grid-cols-3">
              {home.highlights.map((highlight) => (
                <div key={highlight.label} className="rounded-xl border bg-background/80 px-4 py-3 backdrop-blur">
                  <p className="text-xs uppercase tracking-wider text-foreground/55">{highlight.label}</p>
                  <p className="mt-1 text-lg font-semibold text-accent">{highlight.metric}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {featured.length ? (
        <ScrollReveal>
          <section id="projects">
            <SectionHeading kicker="Selected Work" title="Featured Projects" description="Impact-focused builds with measurable outcomes." />
            <div className="grid gap-6 md:grid-cols-2">
              {featured.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </section>
        </ScrollReveal>
      ) : null}

      {home.skills.length ? (
        <ScrollReveal>
          <section id="skills">
            <SectionHeading kicker="Capabilities" title="Skills" description="Grouped by how I design, build, and ship frontend experiences." />
            <SkillsTabs groups={home.skills} />
          </section>
        </ScrollReveal>
      ) : null}

      {home.experience.length ? (
        <ScrollReveal>
          <section id="experience">
            <SectionHeading kicker="Journey" title="Experience" />
            <div className="grid gap-4">
              {home.experience.map((item) => (
                <TimelineItem
                  key={`${item.company}-${item.title}`}
                  company={item.company}
                  title={item.title}
                  dates={item.dates}
                  bullets={item.bullets}
                />
              ))}
            </div>
          </section>
        </ScrollReveal>
      ) : null}

      {home.testimonials?.length ? (
        <ScrollReveal>
          <section id="testimonials">
            <SectionHeading kicker="Social Proof" title="Testimonials" />
            <div className="grid gap-4 md:grid-cols-2">
              {home.testimonials.map((item) => (
                <blockquote key={item.name} className="rounded-card border bg-card p-5 shadow-soft">
                  <p className="text-sm leading-relaxed text-foreground/80">"{item.quote}"</p>
                  <footer className="mt-3 text-sm font-medium">
                    {item.name} <span className="text-foreground/65">- {item.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>
        </ScrollReveal>
      ) : null}
    </div>
  );
}

