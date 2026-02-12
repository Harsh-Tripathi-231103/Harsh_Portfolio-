import { InstructionBanner } from "@/components/instruction-banner";
import { SectionHeading } from "@/components/section-heading";
import { getAboutContent } from "@/lib/content";

export default function AboutPage() {
  const about = getAboutContent();

  return (
    <div className="space-y-10">
      <InstructionBanner />
      <section>
        <SectionHeading kicker="About" title="Story" />
        <p className="rounded-card border bg-card p-6 text-foreground/85">{about.story || "Story content coming soon."}</p>
      </section>

      {about.values?.length ? (
        <section>
          <SectionHeading title="Values" />
          <ul className="grid gap-3 md:grid-cols-2">
            {about.values.map((value) => (
              <li key={value} className="rounded-card border bg-card p-4 text-sm text-foreground/80">
                {value}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {about.workingStyle?.length ? (
        <section>
          <SectionHeading title="Working Style" />
          <ul className="space-y-3 rounded-card border bg-card p-6 text-sm text-foreground/80">
            {about.workingStyle.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
