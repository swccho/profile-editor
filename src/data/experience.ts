// Career entries for `ExperienceEditorView` (git-log timeline). Dates are YYYY-MM; `current` + sort order set visual tier.

export type Experience = {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate?: string | null;
  current: boolean;
  location?: string;
  statusLabel?: string;
  employmentType?: string;
  summary: string;
  /** Short impact lines (git-log style); max ~3, shown with → in UI. */
  achievements: string[];
  /** Optional numeric / outcome strip (e.g. “30+ projects”). */
  impactMetrics?: readonly string[];
};

export const experiencePageIntro =
  "A timeline of roles shipping enterprise and product web apps—with Angular, Laravel, and full-stack ownership across remote and on-site teams.";

export const experienceCodeComments: readonly string[] = [
  "// git log --career — newest first; scroll for full history.",
];

/** Bottom `workspace.log` lines (static copy; role count could diverge if entries change). */
export const experienceTerminalEntries: readonly { command: string; outcome: string }[] = [
  { command: "years_scope", outcome: "6+ shipping" },
  { command: "roles_logged", outcome: "4" },
  { command: "domains", outcome: "Enterprise · property · product" },
];

export const experience: Experience[] = [
  {
    id: "exp_codevioso",
    company: "Codevioso",
    role: "Full Stack Developer",
    startDate: "2025-01",
    endDate: null,
    current: true,
    statusLabel: "Current",
    employmentType: "On-site",
    summary:
      "Enterprise web apps with scalable architecture, cross-functional delivery, and mentoring.",
    impactMetrics: ["Architecture for high-traffic apps", "Code review & mentorship"],
    achievements: [
      "Scalable architecture across the stack",
      "Cross-functional delivery with product & QA",
      "Mentoring juniors and raising code quality",
    ],
  },
  {
    id: "exp_mybos",
    company: "MyBos",
    role: "Full Stack Web App Engineer",
    startDate: "2022-01",
    endDate: null,
    current: true,
    location: "Australia (Remote)",
    statusLabel: "Current",
    employmentType: "Remote",
    summary: "Property-management product: Angular/TypeScript UIs, APIs, and performance-focused workflows.",
    impactMetrics: ["Major load-time improvements", "APIs for property workflows"],
    achievements: [
      "Performance and state management at scale",
      "API design for multi-tenant property data",
      "Agile cadence with AU team across time zones",
    ],
  },
  {
    id: "exp_redishketch",
    company: "Redishketch",
    role: "Full Stack Developer",
    startDate: "2021-01",
    endDate: "2024-12",
    current: false,
    statusLabel: "Completed",
    employmentType: "On-site",
    summary: "Client delivery from concept to deploy—Laravel, MySQL, APIs, and auth-heavy systems.",
    impactMetrics: ["30+ client projects shipped"],
    achievements: [
      "REST APIs, schema design, RBAC patterns",
      "High client satisfaction on delivery velocity",
    ],
  },
  {
    id: "exp_freelance",
    company: "Freelance",
    role: "Front End Developer",
    startDate: "2019-01",
    endDate: "2021-12",
    current: false,
    location: "Remote",
    statusLabel: "Completed",
    employmentType: "Remote",
    summary: "Independent front-end builds—responsive UIs, Angular apps, and client communication.",
    impactMetrics: ["Multi-client delivery"],
    achievements: [
      "Responsive UI from design handoff",
      "Scope, timelines, and stakeholder updates",
    ],
  },
];
