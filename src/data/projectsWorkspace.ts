// `projects.tsx` snippet for `ProjectsEditorView` — featured slugs mirror `projects` where `featured: true`.
import type { HomeCodeLine } from "@/data/home";
import { projects, projectsCodeComments } from "@/data/projects";

const m = (text: string) => [{ kind: "muted" as const, text }];
const s = (text: string) => [{ kind: "str" as const, text }];
const cm = (text: string) => [{ kind: "commentMuted" as const, text }];

const esc = (t: string) => t.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

export const projectsMainLines: readonly HomeCodeLine[] = (() => {
  const L: HomeCodeLine[] = [];

  for (const line of projectsCodeComments) {
    L.push(cm(line));
  }

  const featured = projects.filter((p) => p.featured);

  L.push([
    { kind: "kw", text: "const" },
    ...m(" "),
    { kind: "prop", text: "featured" },
    ...m(" "),
    { kind: "punct", text: "=" },
    ...m(" "),
    { kind: "punct", text: "[" },
  ]);
  for (const p of featured) {
    L.push([...m("  "), ...s(`"${esc(p.name)}"`), { kind: "punct", text: "," }]);
  }
  L.push([...m("  "), { kind: "punct", text: "]" }, { kind: "punct", text: ";" }]);

  return L;
})();
