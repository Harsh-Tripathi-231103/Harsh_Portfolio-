---
site:
  name: Harsh Tripathi
  roleHeadline: Frontend + Full-Stack Developer | UI/UX-driven Engineering
  tagline: Building clean, fast, design-led web apps
  location: India
  email: harsh.tripathi@example.com
  resumeUrl: https://example.com/resume.pdf
  githubUrl: https://github.com/harshtripathi
  linkedinUrl: https://linkedin.com/in/harshtripathi
  twitterUrl: https://x.com/harshbuilds
  calendarUrl: https://cal.com/harshtripathi

navigation:
  - label: Home
    href: /#home
  - label: Projects
    href: /projects
  - label: Skills
    href: /#skills
  - label: Experience
    href: /#experience
  - label: About
    href: /about
  - label: Contact
    href: /contact

home:
  heroTitle: Designing and engineering modern product experiences that ship fast and scale clean.
  heroSubtitle: I combine UX thinking and frontend architecture to build responsive, accessible, high-performance products that users enjoy using.
  heroCtas:
    - label: View Projects
      href: /projects
    - label: Book a Call
      href: https://cal.com/harshtripathi
  highlights:
    - label: Products Shipped
      metric: 15+
    - label: Avg. Lighthouse Score
      metric: 95+
    - label: Workflow Time Saved
      metric: 38%
  featuredProjects:
    - bonide-consumer-crm
    - outreach-agent
    - shipment-tracker-dashboard
  skills:
    - group: Frontend Engineering
      items:
        - React, Next.js App Router, TypeScript
        - TailwindCSS, Design Tokens, Component Systems
        - Framer Motion, micro-interactions, page transitions
        - Accessibility (WCAG), semantic HTML, keyboard-first UX
    - group: Product + UX
      items:
        - Information architecture and interaction design
        - UX copy and conversion-aware interface decisions
        - Rapid prototyping with measurable usability loops
        - Data-informed iteration and event instrumentation
    - group: Backend + Platform
      items:
        - Node.js, Prisma, PostgreSQL
        - REST APIs, auth patterns, role-based access
        - CI/CD, Vercel deployments, monitoring basics
        - Performance budgets and frontend observability
  experience:
    - company: Bonide
      title: Frontend Engineer
      dates: 2024 - Present
      bullets:
        - Led architecture and UI build for a consumer-facing CRM suite with reusable design primitives.
        - Reduced support escalations by 26% through improved form UX and clearer workflow states.
        - Built analytics surfaces that helped teams spot churn risk earlier.
    - company: Product Studio Projects
      title: Freelance Frontend + UX Developer
      dates: 2022 - 2024
      bullets:
        - Delivered dashboards and internal tools with strong accessibility and measurable efficiency gains.
        - Partnered with founders to translate rough ideas into launch-ready product interfaces.
  testimonials:
    - name: Aditi Sharma
      role: Product Manager, Bonide
      quote: Harsh consistently turns ambiguous requirements into thoughtful interfaces that users understand immediately.
    - name: Nikhil Verma
      role: Founder, OpsLayer
      quote: The quality jump in our product after his redesign was obvious within the first release.

projects:
  - slug: bonide-consumer-crm
    title: Bonide Consumer CRM
    category: SaaS Platform
    tags: [CRM, B2B, Analytics]
    shortSummary: Rebuilt a fragmented CRM workflow into a unified interface with faster navigation, cleaner data views, and role-aware actions.
    impactMetric: Increased task completion rate by 31% and cut training time by 40%.
    techStack: [React, TypeScript, Node.js, Prisma, PostgreSQL]
    repoUrl: https://github.com/harshtripathi/bonide-consumer-crm
    liveUrl: https://bonide.example.com
    thumbnail: /projects/bonide.svg
  - slug: outreach-agent
    title: Outreach Agent
    category: AI Workflow
    tags: [Automation, AI, Productivity]
    shortSummary: Built an AI-assisted outreach workflow that drafts personalized sequences and routes approvals across sales teams.
    impactMetric: Reduced outbound drafting time by 55% for SDR teams.
    techStack: [Next.js, TypeScript, OpenAI API, Node.js]
    repoUrl: https://github.com/harshtripathi/outreach-agent
    liveUrl: https://outreach-agent.example.com
    thumbnail: /projects/outreach.svg
  - slug: shipment-tracker-dashboard
    title: Shipment Tracker Dashboard
    category: Analytics Dashboard
    tags: [Logistics, Data Visualization, Ops]
    shortSummary: Created a real-time logistics dashboard for shipment health, SLA risk, and regional bottleneck insights.
    impactMetric: Improved on-time intervention by 28% and reduced SLA misses by 19%.
    techStack: [Next.js, TypeScript, Recharts, TailwindCSS]
    repoUrl: https://github.com/harshtripathi/shipment-tracker-dashboard
    liveUrl: https://shipments.example.com
    thumbnail: /projects/shipment.svg
  - slug: innovation-portal-surveys
    title: Innovation Portal / Surveys
    category: Enterprise UX
    tags: [Governance, Surveys, Workflow]
    shortSummary: Designed and built an innovation intake portal with survey flows, governance checkpoints, and evaluation dashboards.
    impactMetric: Increased participation by 2.3x and reduced approval cycle time by 34%.
    techStack: [React, TypeScript, Node.js, PostgreSQL]
    repoUrl: https://github.com/harshtripathi/innovation-portal-surveys
    liveUrl: https://innovation.example.com
    thumbnail: /projects/innovation.svg

caseStudies:
  - slug: bonide-consumer-crm
    problem: Teams were juggling disconnected tools, causing duplicate data entry and poor visibility across consumer lifecycle stages.
    constraints:
      - Existing backend contracts had to remain compatible for legacy modules.
      - Diverse user roles required strict permission boundaries.
      - Rollout needed zero downtime.
    solution: Designed a modular dashboard architecture with unified navigation, shared form components, and context-aware action panels.
    architecture:
      - Next.js frontend with typed API clients and suspense-friendly data boundaries.
      - Node.js service layer with Prisma for domain modeling.
      - Postgres schema tuned for filtering and audit trails.
    outcomeMetrics:
      - 31% increase in workflow completion.
      - 40% reduction in onboarding/training time.
      - 26% drop in monthly support tickets.
    whatNext: Add predictive lead scoring and adaptive views based on user behavior patterns.
    galleryImages:
      - /projects/bonide.svg
      - /projects/outreach.svg
  - slug: outreach-agent
    problem: SDR teams spent too much time manually researching and drafting repetitive outreach sequences.
    constraints:
      - Outreach quality and compliance checks could not be compromised.
      - Human approval needed to remain in the loop.
    solution: Built an AI-assisted flow with editable drafts, approval gates, and analytics for sequence performance.
    architecture:
      - Next.js UI with stateful workflow builder.
      - Agent orchestration endpoint for prompt + context assembly.
      - Logging and prompt tracing for output quality improvements.
    outcomeMetrics:
      - 55% reduction in drafting time.
      - 22% increase in reply rates.
      - 18% lift in qualified meetings.
    whatNext: Integrate adaptive prompt strategies by industry persona and account stage.
    galleryImages:
      - /projects/outreach.svg
      - /projects/shipment.svg
  - slug: shipment-tracker-dashboard
    problem: Ops teams lacked a single real-time source of truth for shipment exceptions and SLA risk.
    constraints:
      - Data arrived from multiple providers with inconsistent event formats.
      - Dashboard needed to load quickly under heavy data volume.
    solution: Standardized ingestion events, designed risk scoring cards, and surfaced route-level drill-down interactions.
    architecture:
      - Incremental fetch layers with memoized chart rendering.
      - Shared KPI card components + filter state synced to URL.
      - Lightweight chart strategy to preserve performance.
    outcomeMetrics:
      - 28% faster interventions.
      - 19% fewer missed SLAs.
      - 35% increase in cross-team dashboard adoption.
    whatNext: Add anomaly detection and proactive SLA alerts with notification routing.
    galleryImages:
      - /projects/shipment.svg
      - /projects/innovation.svg
  - slug: innovation-portal-surveys
    problem: Innovation programs had low participation and opaque decision-making.
    constraints:
      - Needed governance transparency for multi-stakeholder reviews.
      - Existing process was spreadsheet-heavy and error-prone.
    solution: Built a guided portal with structured submissions, weighted scoring, and reviewer collaboration states.
    architecture:
      - Structured survey engine with reusable question modules.
      - Workflow states with role-based transitions.
      - Admin dashboard for participation and cycle metrics.
    outcomeMetrics:
      - 2.3x increase in submissions.
      - 34% shorter decision cycle.
      - 48% fewer process drop-offs.
    whatNext: Introduce recommendation cues based on historical evaluation outcomes.
    galleryImages:
      - /projects/innovation.svg
      - /projects/bonide.svg

about:
  story: I am Harsh Tripathi, a frontend-focused engineer who cares deeply about product clarity. I enjoy turning complex workflows into interfaces that feel simple, fast, and trustworthy. My process blends design critique, architecture decisions, and disciplined implementation.
  values:
    - Design is a performance feature, not decoration.
    - Accessibility is non-negotiable and should be built in from day one.
    - Small details compound into better product trust.
    - Feedback loops beat assumptions.
  workingStyle:
    - Start with user tasks, then shape UI architecture around those paths.
    - Build reusable primitives early to keep teams shipping consistently.
    - Keep performance and maintainability visible in every sprint.

contact:
  intro: If you are hiring for frontend-heavy product work or need help refining an existing web experience, let's connect.
  formLabels:
    name: Your Name
    email: Work Email
    message: Project Details
    submit: Send Inquiry
  successMessage: Thanks for reaching out. I will get back to you soon.
  socialLinks:
    - label: GitHub
      href: https://github.com/harshtripathi
    - label: LinkedIn
      href: https://linkedin.com/in/harshtripathi
    - label: Schedule a Call
      href: https://cal.com/harshtripathi
---

# Portfolio Content Schema (Single Source of Truth)

This file powers the entire website.

## Structure

1. `site`: global metadata and contact links.
2. `navigation`: primary nav links used by header routing.
3. `home`: hero, highlights, skills, experience, testimonials, featured project slugs.
4. `projects`: project cards and listing data.
5. `caseStudies`: deep-dive content matched by `slug` to projects.
6. `about`: story, values, and working style.
7. `contact`: intro, form labels, success copy, social links.

## Editing rule

Update values in this file and refresh the app in development mode.
No page/component should hard-code content.
