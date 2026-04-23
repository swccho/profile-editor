// Home route workspace copy: structured for the editor-style `HomeEditorView` (static import only).
import { about } from "@/data/about";

export type HomeCodeTokenKind =
  | "kw"
  | "key"
  | "str"
  | "strCore"
  | "num"
  | "punct"
  | "muted"
  | "prop"
  | "comment"
  | "commentMuted";

export type HomeCodeToken = {
  kind: HomeCodeTokenKind;
  text: string;
};

export type HomeCodeLine = readonly HomeCodeToken[];

export type HomeCta = {
  id: string;
  label: string;
  href: string;
  variant: "primary" | "secondary" | "ghost";
};

/** One `>` line plus a short ✓ outcome (terminal-style log). */
export type HomeTerminalLine = {
  command: string;
  outcome: string;
};

export type HomeStatusPill = {
  id: string;
  label: string;
};

export type HomeWorkspace = {
  sectionLabel: string;
  name: string;
  role: string;
  summary: string;
  /** 0-based index into `codeBlock` for the “cursor” / active line (VS Code realism). */
  activeCodeLineIndex: number;
  /** Small system-style chips under the hero (e.g. availability). */
  statusPills: readonly HomeStatusPill[];
  /** Terminal-style log under the code panel. */
  highlights: readonly HomeTerminalLine[];
  /** Git-style hint in the log panel footer (uses flex dead space on desktop). */
  workspaceFootnote: string;
  codeBlock: readonly HomeCodeLine[];
  stackBadges: readonly { id: string; label: string }[];
  card: {
    greeting: string;
    lead: string;
    locationLine: string;
    availability: string;
    openToWork: boolean;
    openToWorkLabel: string;
  };
  portrait: { src: string; alt: string };
  ctas: readonly HomeCta[];
};

export const homeWorkspace: HomeWorkspace = {
  sectionLabel: "Overview",
  name: about.name,
  role: about.role,
  summary:
    "Full-stack engineer shipping Angular & Laravel systems for global teams—clean architecture, fast UX, APIs you can evolve.",
  activeCodeLineIndex: 3,
  statusPills: [
    { id: "active", label: "Active" },
    { id: "fast", label: "Fast response" },
    { id: "remote", label: "Remote ready" },
  ],
  highlights: [
    { command: "Building scalable systems for production traffic.", outcome: "Success" },
    { command: "Clean architecture and testable boundaries.", outcome: "Stable" },
    { command: "Remote-first collaboration across time zones.", outcome: "Ready" },
  ],
  workspaceFootnote: "● main · last sync just now · portfolio workspace",
  codeBlock: [
    [
      { kind: "kw", text: "const" },
      { kind: "muted", text: " " },
      { kind: "prop", text: "profile" },
      { kind: "muted", text: " " },
      { kind: "punct", text: "=" },
      { kind: "muted", text: " " },
      { kind: "punct", text: "{" },
    ],
    [
      { kind: "muted", text: "  " },
      { kind: "key", text: "role" },
      { kind: "punct", text: ":" },
      { kind: "muted", text: " " },
      { kind: "str", text: `"${about.role}"` },
      { kind: "punct", text: "," },
    ],
    [
      { kind: "muted", text: "  " },
      { kind: "key", text: "focus" },
      { kind: "punct", text: ":" },
      { kind: "muted", text: " " },
      { kind: "str", text: `"Angular · Laravel · TypeScript"` },
      { kind: "punct", text: "," },
    ],
    [
      { kind: "muted", text: "  " },
      { kind: "key", text: "experienceYears" },
      { kind: "punct", text: ":" },
      { kind: "muted", text: " " },
      { kind: "num", text: "6" },
      { kind: "punct", text: "," },
    ],
    [
      { kind: "muted", text: "  " },
      { kind: "key", text: "remote" },
      { kind: "punct", text: ":" },
      { kind: "muted", text: " " },
      { kind: "kw", text: "true" },
      { kind: "punct", text: "," },
    ],
    [
      { kind: "muted", text: "  " },
      { kind: "key", text: "location" },
      { kind: "punct", text: ":" },
      { kind: "muted", text: " " },
      { kind: "str", text: `"${about.location}"` },
    ],
    [{ kind: "punct", text: "};" }],
  ],
  stackBadges: [
    { id: "ng", label: "Angular" },
    { id: "laravel", label: "Laravel" },
    { id: "ts", label: "TypeScript" },
    { id: "react", label: "React" },
    { id: "next", label: "Next.js" },
  ],
  card: {
    greeting: `Hello — I'm ${about.name.split(" ")[0]}`,
    lead: "6+ years shipping Angular & Laravel stacks—product UIs, APIs, and data layers for distributed teams.",
    locationLine: about.location,
    availability: about.availability ?? "Available for remote collaboration.",
    openToWork: true,
    openToWorkLabel: "Open to opportunities",
  },
  portrait: {
    src: "/portrait.jpg",
    alt: `Portrait of ${about.name}`,
  },
  ctas: [
    { id: "projects", label: "View Projects", href: "/projects", variant: "primary" },
    { id: "resume", label: "Download Résumé", href: about.resumeUrl ?? "/resume.pdf", variant: "secondary" },
    { id: "contact", label: "Contact", href: "/contact", variant: "ghost" },
  ],
};
