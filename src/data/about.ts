// Identity + narrative content for the About route and shared fields (tagline, CTAs).
// `intro` is the About-page opener. Home copy lives in `src/data/home.ts` (`homeWorkspace`).

export type StatItem = {
  value: string;
  label: string;
};

export type QuickFact = {
  label: string;
  value: string;
};

export type CurrentProject = {
  name: string;
  description: string;
};

export type PhilosophyTerminalEntry = {
  command: string;
  outcome: string;
};

export type About = {
  name: string;
  role: string;
  location: string;
  /** Short line used in the hero and global positioning (also feeds SEO via `site.ts`). */
  tagline: string;
  /** Optional metrics strip (e.g. years, volume, clients). */
  stats: StatItem[];
  /** Compact facts for the About page (location, tenure, work style). */
  quickFacts: QuickFact[];
  intro: string;
  /** Short `//` lines at top of the merged `about.ts` editor block (replaces prose hero). */
  introCodeComments: readonly string[];
  story: string[];
  /** Story as `//` comment lines (About editor view—concise, developer-voice). */
  storyComments: readonly string[];
  focusAreas: string[];
  currentProjects: CurrentProject[];
  summary: string;
  /** Bottom terminal-style log on About (philosophy / mindset). */
  philosophyTerminal: readonly PhilosophyTerminalEntry[];
  availability?: string;
  resumeUrl?: string;
};

export const about: About = {
  name: "Ali Haider",
  role: "Full Stack Developer",
  location: "Jessore, Bangladesh",
  tagline:
    "Angular and Laravel expert with 6+ years building scalable web applications for global teams.",
  stats: [
    { value: "6+", label: "Years experience" },
    { value: "50+", label: "Projects delivered" },
    { value: "20+", label: "Happy clients" },
  ],
  quickFacts: [
    { label: "Location", value: "Jessore, Bangladesh" },
    { label: "Experience", value: "6+ years" },
    { label: "Work style", value: "Remote ready" },
  ],
  intro:
    "I'm a passionate full stack developer based in Bangladesh, specializing in robust web applications that solve real-world problems. My journey started with curiosity and grew into a career building scalable, user-centric solutions.",
  introCodeComments: [
    "// Full-stack (BD): Angular, Laravel, TypeScript—robust apps for distributed teams.",
    "// Curiosity → career: scalable, user-centered systems teams can own.",
  ],
  story: [
    "I thrive in collaborative environments and have extensive experience working with international teams across time zones. I combine solid engineering with a clear picture of what users and stakeholders need, so deliveries stay aligned with outcomes—not just tickets closed.",
    "When I'm not coding, I'm exploring new technologies, contributing to open source where I can, and mentoring aspiring developers in my community.",
  ],
  storyComments: [
    "I thrive in collaborative, cross-time-zone teams—engineering tied to outcomes, not just ticket churn.",
    "Outside shipping: new tech, OSS when I can, and mentoring developers locally.",
  ],
  focusAreas: [
    "End-to-end product delivery (UI, APIs, data)",
    "Performance and maintainability under real traffic",
    "Clear communication with remote and hybrid teams",
    "Pragmatic architecture that teams can evolve safely",
  ],
  currentProjects: [
    {
      name: "MyBos",
      description:
        "Building management for Australian property managers—Angular/TypeScript UIs, APIs, and performance-focused workflows.",
    },
    {
      name: "ReelsBite",
      description:
        "Short-form video product work: playback, engagement features, and creator-facing tooling on a modern stack.",
    },
    {
      name: "AssetGo",
      description:
        "Enterprise-style asset tracking: inventory, maintenance scheduling, and analytics-heavy dashboards.",
    },
  ],
  summary:
    "I care about shipping systems teams can own: readable codebases, sensible boundaries, and UX that still feels fast after launch.",
  philosophyTerminal: [
    { command: "philosophy", outcome: "Clean code" },
    { command: "systems", outcome: "Scalable by default" },
    { command: "horizon", outcome: "Long-term thinking" },
  ],
  availability: "Open to full-time roles, contract work, and remote collaboration with global teams.",
  resumeUrl: "/resume.pdf",
};
