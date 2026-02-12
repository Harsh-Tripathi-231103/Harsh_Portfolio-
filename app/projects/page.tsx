import { InstructionBanner } from "@/components/instruction-banner";
import { ProjectsGrid } from "@/components/projects-grid";
import { SectionHeading } from "@/components/section-heading";
import { getProjects } from "@/lib/content";

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div className="space-y-8">
      <InstructionBanner />
      <SectionHeading
        kicker="Work"
        title="Projects"
        description="Filter by category to explore frontend systems, dashboards, and product UX builds."
      />
      <ProjectsGrid projects={projects} />
    </div>
  );
}
