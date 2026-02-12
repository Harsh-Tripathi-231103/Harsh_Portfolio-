import { z } from "zod";

const ctaSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1)
});

const navItemSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1)
});

const highlightSchema = z.object({
  label: z.string().min(1),
  metric: z.string().min(1)
});

const skillGroupSchema = z.object({
  group: z.string().min(1),
  items: z.array(z.string().min(1)).default([])
});

const experienceItemSchema = z.object({
  company: z.string().min(1),
  title: z.string().min(1),
  dates: z.string().min(1),
  bullets: z.array(z.string().min(1)).default([])
});

const testimonialSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  quote: z.string().min(1)
});

const projectSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  category: z.string().min(1),
  tags: z.array(z.string().min(1)).default([]),
  shortSummary: z.string().min(1),
  impactMetric: z.string().min(1),
  techStack: z.array(z.string().min(1)).default([]),
  repoUrl: z.string().min(1),
  liveUrl: z.string().optional(),
  thumbnail: z.string().optional()
});

const caseStudySchema = z.object({
  slug: z.string().min(1),
  problem: z.string().optional(),
  constraints: z.array(z.string().min(1)).optional(),
  solution: z.string().optional(),
  architecture: z.array(z.string().min(1)).optional(),
  outcomeMetrics: z.array(z.string().min(1)).optional(),
  whatNext: z.string().optional(),
  galleryImages: z.array(z.string().min(1)).optional()
});

const aboutSchema = z.object({
  story: z.string().optional(),
  values: z.array(z.string().min(1)).optional(),
  workingStyle: z.array(z.string().min(1)).optional()
});

const contactSchema = z.object({
  intro: z.string().optional(),
  formLabels: z.object({
    name: z.string().default("Name"),
    email: z.string().default("Email"),
    message: z.string().default("Message"),
    submit: z.string().default("Send Message")
  }),
  successMessage: z.string().default("Thanks! I'll reply shortly."),
  socialLinks: z.array(ctaSchema).default([])
});

export const portfolioSchema = z.object({
  site: z.object({
    name: z.string().min(1),
    roleHeadline: z.string().min(1),
    tagline: z.string().min(1),
    location: z.string().optional(),
    email: z.string().email(),
    resumeUrl: z.string().optional(),
    githubUrl: z.string().min(1),
    linkedinUrl: z.string().min(1),
    twitterUrl: z.string().optional(),
    calendarUrl: z.string().optional()
  }),
  navigation: z.array(navItemSchema).default([]),
  home: z.object({
    heroTitle: z.string().min(1),
    heroSubtitle: z.string().min(1),
    heroCtas: z.array(ctaSchema).default([]),
    highlights: z.array(highlightSchema).default([]),
    featuredProjects: z.array(z.string().min(1)).default([]),
    skills: z.array(skillGroupSchema).default([]),
    experience: z.array(experienceItemSchema).default([]),
    testimonials: z.array(testimonialSchema).optional()
  }),
  projects: z.array(projectSchema).default([]),
  caseStudies: z.array(caseStudySchema).default([]),
  about: aboutSchema.default({}),
  contact: contactSchema
});

export type PortfolioData = z.infer<typeof portfolioSchema>;
export type SiteConfig = PortfolioData["site"] & { navigation: PortfolioData["navigation"] };
export type HomeContent = PortfolioData["home"];
export type Project = PortfolioData["projects"][number];
export type CaseStudy = PortfolioData["caseStudies"][number];
export type AboutContent = PortfolioData["about"];
export type ContactContent = PortfolioData["contact"];
