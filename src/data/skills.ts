// Skill inventory grouped for the Skills route and partial previews on the home page.
// `highlight` marks tags that should visually pop (primary stack depth).

export type SkillItem = {
  name: string;
  level?: string;
  highlight?: boolean;
};

export type SkillCategory = {
  id: string;
  title: string;
  summary?: string;
  items: SkillItem[];
};

export const skillsPageIntro =
  "Technologies I use across product UI, APIs, data stores, and delivery tooling—from Angular and Laravel to modern React and cloud-friendly backends.";

/** Top signals for quick scanning—mirrored in `skills.tsx` workspace (`const core`). */
export const coreSkills = [
  "Laravel",
  "Next.js",
  "System Architecture",
  "REST APIs",
] as const;

/** Relative depth signal per category row (paired with meter UI). Matches `skillCategories` ids. */
export const categoryLevels = {
  frontend: 98,
  backend: 92,
  database: 85,
  tools: 88,
} as const satisfies Record<SkillCategory["id"], number>;

/** Muted `//` lines above the merged `skills.tsx` block in `SkillsEditorView`. */
export const skillsCodeComments: readonly string[] = [
  "// Stack signal — core strengths, then grouped inventory.",
  "// Depth meters below map how my time skews across domains.",
];

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    summary: "Interfaces, design systems, and client-side performance.",
    items: [
      { name: "Angular", highlight: true },
      { name: "React", highlight: true },
      { name: "Next.js", highlight: true },
      { name: "TypeScript", highlight: true },
      { name: "Vue.js" },
      { name: "Tailwind CSS", highlight: true },
      { name: "SCSS" },
      { name: "Framer Motion" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    summary: "Services, APIs, and server-side application design.",
    items: [
      { name: "Laravel", highlight: true },
      { name: "PHP", highlight: true },
      { name: "Node.js" },
      { name: "Express" },
      { name: "REST APIs", highlight: true },
      { name: "Supabase" },
    ],
  },
  {
    id: "database",
    title: "Database",
    summary: "Modeling, querying, and caching for production workloads.",
    items: [
      { name: "MySQL", highlight: true },
      { name: "PostgreSQL", highlight: true },
      { name: "MongoDB" },
      { name: "Redis" },
    ],
  },
  {
    id: "tools",
    title: "Tools and others",
    summary: "Workflow, design handoff, and platform fundamentals.",
    items: [
      { name: "Git", highlight: true },
      { name: "Docker" },
      { name: "Vite" },
      { name: "Webpack" },
      { name: "Figma" },
      { name: "VS Code" },
      { name: "Postman" },
      { name: "Linux" },
    ],
  },
];
