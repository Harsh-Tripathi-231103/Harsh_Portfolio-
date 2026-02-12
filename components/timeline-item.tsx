import { Card } from "@/components/ui/card";

type TimelineProps = {
  company: string;
  title: string;
  dates: string;
  bullets: string[];
};

export function TimelineItem({ company, title, dates, bullets }: TimelineProps) {
  return (
    <Card className="relative p-5">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h3 className="font-semibold">{title}</h3>
        <span className="text-xs text-foreground/65">{dates}</span>
      </div>
      <p className="mb-3 text-sm text-accent">{company}</p>
      <ul className="space-y-2 text-sm text-foreground/80">
        {bullets.map((bullet) => (
          <li key={bullet}>- {bullet}</li>
        ))}
      </ul>
    </Card>
  );
}
