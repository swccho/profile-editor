// Portfolio case studies: short descriptions, optional highlights; `featured` drives layout + home.
// `status` / `previewTone` / `highlights` power the Projects editor view.

export type ProjectStatus = "production" | "mvp" | "in_progress";

export type ProjectPreviewTone = "cyan" | "violet" | "emerald" | "amber";

export type Project = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription?: string;
  /** Primary responsibility on the project (e.g. full stack vs frontend). */
  role?: string;
  features?: string[];
  /** Up to 2 bullets for featured layout (falls back to `features` slice if omitted). */
  highlights?: string[];
  technologies: string[];
  image?: string;
  imageAlt?: string;
  liveUrl?: string;
  githubUrl?: string;
  /** Optional write-up or external case study link (shown in featured CTAs). */
  caseStudyUrl?: string;
  featured: boolean;
  year: number;
  category?: string;
  keywords?: string[];
  status?: ProjectStatus;
  previewTone?: ProjectPreviewTone;
};

export const projectsPageIntro =
  "Selected builds across property tech, video, commerce, and internal tools—mostly Laravel, Angular/React, and API-heavy backends.";

export const projectsCodeComments: readonly string[] = [
  "// Case studies — featured first, then a compact inventory.",
];

export const projects: Project[] = [
  {
    id: "proj_mybos",
    slug: "mybos",
    name: "MyBos",
    shortDescription:
      "Building management system for Australian property managers: monitoring, tenants, and automated reporting.",
    role: "Frontend Developer",
    features: [
      "Real-time monitoring and operational dashboards",
      "Tenant and workflow management",
      "Automated reporting for stakeholders",
    ],
    highlights: ["Operational dashboards at scale", "Tenant + workflow flows"],
    technologies: ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
    featured: true,
    year: 2024,
    category: "Full Stack",
    keywords: ["Property", "Angular", "APIs"],
    status: "production",
    previewTone: "cyan",
  },
  {
    id: "proj_reelsbite",
    slug: "reelsbite",
    name: "ReelsBite",
    shortDescription:
      "Short-form video platform with smooth playback, engagement features, and creator tooling.",
    role: "Full Stack Developer",
    features: [
      "Video playback and engagement UX",
      "Creator-facing tools and content flows",
      "Scalable media and API integration",
    ],
    highlights: ["Playback + engagement UX", "Creator tooling"],
    technologies: ["Next.js", "Node.js", "MongoDB", "AWS S3"],
    featured: true,
    year: 2024,
    category: "Full Stack",
    keywords: ["Video", "Media"],
    status: "mvp",
    previewTone: "violet",
  },
  {
    id: "proj_assetgo",
    slug: "assetgo",
    name: "AssetGo",
    shortDescription:
      "Enterprise asset management: inventory, maintenance scheduling, and analytics dashboards.",
    role: "Full Stack Developer",
    features: [
      "Inventory and lifecycle tracking",
      "Maintenance scheduling",
      "Analytics dashboards",
    ],
    highlights: ["Lifecycle + inventory", "Maintenance scheduling"],
    technologies: ["Laravel", "Vue.js", "MySQL", "Charts.js"],
    featured: true,
    year: 2023,
    category: "Full Stack",
    keywords: ["Enterprise", "Analytics"],
    status: "production",
    previewTone: "emerald",
  },
  {
    id: "proj_cleantrack",
    slug: "cleantrack",
    name: "CleanTrack",
    shortDescription:
      "Cleaning service management: scheduling, team coordination, and client communication.",
    role: "Full Stack Developer",
    features: ["Scheduling and dispatch", "Team coordination", "Client messaging"],
    technologies: ["React", "Laravel", "MySQL", "Pusher"],
    featured: false,
    year: 2023,
    category: "Full Stack",
    keywords: ["Realtime", "Operations"],
    status: "production",
  },
  {
    id: "proj_takatale",
    slug: "takatale",
    name: "TakaTale",
    shortDescription:
      "Financial literacy platform with interactive lessons, progress tracking, and gamification.",
    role: "Frontend Developer",
    features: ["Interactive lessons", "Progress tracking", "Gamification"],
    technologies: ["React", "TypeScript", "Framer Motion", "Supabase"],
    featured: false,
    year: 2023,
    category: "Frontend",
    keywords: ["EdTech", "UX"],
    status: "mvp",
  },
  {
    id: "proj_oslco",
    slug: "oslco",
    name: "Oslco",
    shortDescription:
      "E-commerce with advanced filtering, secure payments, and inventory management.",
    role: "Full Stack Developer",
    features: ["Catalog and filtering", "Payments", "Inventory management"],
    highlights: ["Catalog + filtering", "Secure payments"],
    technologies: ["Next.js", "Stripe", "PostgreSQL", "Redis"],
    featured: true,
    year: 2024,
    category: "Full Stack",
    keywords: ["Commerce", "Payments"],
    status: "production",
    previewTone: "amber",
  },
  {
    id: "proj_mmc_portal",
    slug: "mmc-portal",
    name: "MMC Portal",
    shortDescription:
      "Medical management: appointments, patient records, and billing integration.",
    role: "Full Stack Developer",
    features: ["Scheduling", "Patient records", "Billing integration"],
    technologies: ["Laravel", "React", "MySQL", "PDF generation"],
    featured: false,
    year: 2022,
    category: "Full Stack",
    keywords: ["Healthcare", "Compliance"],
    status: "production",
  },
  {
    id: "proj_hotel_evaluation",
    slug: "hotel-evaluation",
    name: "Hotel Evaluation",
    shortDescription:
      "Hotel reviews and ratings with analytics and comparison tools for travelers.",
    role: "Full Stack Developer",
    features: ["Reviews and ratings", "Analytics", "Map-based comparison"],
    technologies: ["Vue.js", "Laravel", "MySQL", "Google Maps API"],
    featured: false,
    year: 2022,
    category: "Full Stack",
    keywords: ["Travel", "Maps"],
    status: "mvp",
  },
];
