import { cn } from "@/lib/utils";

export function SectionHeading({
  kicker,
  title,
  description,
  className
}: {
  kicker?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <header className={cn("mb-8", className)}>
      {kicker ? <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{kicker}</p> : null}
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      {description ? <p className="mt-3 max-w-2xl text-sm text-foreground/75 sm:text-base">{description}</p> : null}
    </header>
  );
}
