import { cn } from "@/lib/utils";

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <article className={cn("rounded-card border bg-card shadow-soft", className)}>{children}</article>;
}
