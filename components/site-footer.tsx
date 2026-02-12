import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

type Site = {
  name: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
};

export function SiteFooter({ site }: { site: Site }) {
  return (
    <footer className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 rounded-card border bg-card px-6 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-foreground/70">{new Date().getFullYear()} {site.name}. Crafted with Next.js + Tailwind + Framer Motion.</p>
        <div className="flex items-center gap-4">
          <Link href={`mailto:${site.email}`} aria-label="Email" className="text-foreground/70 hover:text-accent">
            <Mail className="h-4 w-4" />
          </Link>
          <Link href={site.githubUrl} target="_blank" aria-label="GitHub" className="text-foreground/70 hover:text-accent">
            <Github className="h-4 w-4" />
          </Link>
          <Link href={site.linkedinUrl} target="_blank" aria-label="LinkedIn" className="text-foreground/70 hover:text-accent">
            <Linkedin className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
