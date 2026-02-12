export function ProjectCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-card border bg-card">
      <div className="h-44 bg-muted" />
      <div className="space-y-3 p-5">
        <div className="h-5 w-2/3 rounded bg-muted" />
        <div className="h-4 w-full rounded bg-muted" />
        <div className="h-4 w-3/4 rounded bg-muted" />
        <div className="h-4 w-1/2 rounded bg-muted" />
      </div>
    </div>
  );
}
