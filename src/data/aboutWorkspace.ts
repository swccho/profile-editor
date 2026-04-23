// Single merged `about.ts` body for `AboutEditorView` (one editor narrative).
import type { HomeCodeLine } from "@/data/home";
import { about } from "@/data/about";
import { softSkillItems } from "@/data/softSkills";

const m = (text: string) => [{ kind: "muted" as const, text }];
const s = (text: string) => [{ kind: "str" as const, text }];
const k = (text: string) => [{ kind: "key" as const, text }];
const c = (text: string) => [{ kind: "comment" as const, text }];
const cm = (text: string) => [{ kind: "commentMuted" as const, text }];

const skillPropKey: Record<string, string> = {
  ss_problem_solving: "problemSolving",
  ss_communication: "communication",
  ss_time_management: "timeManagement",
  ss_adaptability: "adaptability",
  ss_collaboration: "teamCollaboration",
  ss_detail: "attentionToDetail",
};

const esc = (t: string) => t.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

/** One `about.ts` file: intro `//`, then `const about = { … story, focus, currentWork, softSkills };` */
export const aboutMainLines: readonly HomeCodeLine[] = (() => {
  const L: HomeCodeLine[] = [];

  for (const line of about.introCodeComments) {
    L.push(cm(line));
  }

  L.push([
    { kind: "kw", text: "const" },
    ...m(" "),
    { kind: "prop", text: "about" },
    ...m(" "),
    { kind: "punct", text: "=" },
    ...m(" "),
    { kind: "punct", text: "{" },
  ]);

  L.push([
    ...m("  "),
    ...k("name"),
    { kind: "punct", text: ":" },
    ...m(" "),
    ...s(`"${esc(about.name)}"`),
    { kind: "punct", text: "," },
  ]);
  L.push([
    ...m("  "),
    ...k("role"),
    { kind: "punct", text: ":" },
    ...m(" "),
    ...s(`"${esc(about.role)}"`),
    { kind: "punct", text: "," },
  ]);
  L.push([
    ...m("  "),
    ...k("location"),
    { kind: "punct", text: ":" },
    ...m(" "),
    ...s(`"${esc(about.quickFacts[0]!.value)}"`),
    { kind: "punct", text: "," },
  ]);
  L.push([
    ...m("  "),
    ...k("experience"),
    { kind: "punct", text: ":" },
    ...m(" "),
    ...s(`"${esc(about.quickFacts[1]!.value)}"`),
    { kind: "punct", text: "," },
  ]);
  L.push([
    ...m("  "),
    ...k("workStyle"),
    { kind: "punct", text: ":" },
    ...m(" "),
    ...s(`"${esc(about.quickFacts[2]!.value)}"`),
    { kind: "punct", text: "," },
  ]);

  L.push([]);
  L.push([]);
  L.push(c("// Story"));
  L.push([...m("  "), ...k("story"), { kind: "punct", text: ":" }, ...m(" "), { kind: "punct", text: "[" }]);
  for (const line of about.storyComments) {
    L.push([...m("    "), ...s(`"${esc(line)}"`), { kind: "punct", text: "," }]);
  }
  L.push([...m("  "), { kind: "punct", text: "]" }, { kind: "punct", text: "," }]);

  L.push([]);
  L.push([]);
  L.push(c("// Focus"));
  L.push([...m("  "), ...k("focus"), { kind: "punct", text: ":" }, ...m(" "), { kind: "punct", text: "[" }]);
  for (const item of about.focusAreas) {
    L.push([...m("    "), ...s(`"${esc(item)}"`), { kind: "punct", text: "," }]);
  }
  L.push([...m("  "), { kind: "punct", text: "]" }, { kind: "punct", text: "," }]);

  L.push([]);
  L.push([]);
  L.push(c("// Current work"));
  L.push([
    ...m("  "),
    ...k("currentWork"),
    { kind: "punct", text: ":" },
    ...m(" "),
    { kind: "punct", text: "[" },
  ]);
  for (const p of about.currentProjects) {
    L.push([...m("    "), { kind: "punct", text: "{" }]);
    L.push([
      ...m("      "),
      ...k("name"),
      { kind: "punct", text: ":" },
      ...m(" "),
      ...s(`"${esc(p.name)}"`),
      { kind: "punct", text: "," },
    ]);
    L.push([
      ...m("      "),
      ...k("description"),
      { kind: "punct", text: ":" },
      ...m(" "),
      ...s(`"${esc(p.description)}"`),
      { kind: "punct", text: "," },
    ]);
    L.push([...m("    "), { kind: "punct", text: "}" }, { kind: "punct", text: "," }]);
  }
  L.push([...m("  "), { kind: "punct", text: "]" }, { kind: "punct", text: "," }]);

  L.push([]);
  L.push([]);
  L.push(c("// Collaboration"));
  L.push([
    ...m("  "),
    ...k("softSkills"),
    { kind: "punct", text: ":" },
    ...m(" "),
    { kind: "punct", text: "{" },
  ]);
  for (const item of softSkillItems) {
    const pk = skillPropKey[item.id] ?? item.id;
    L.push([
      ...m("    "),
      ...k(pk),
      { kind: "punct", text: ":" },
      ...m(" "),
      ...s(`"${esc(item.description)}"`),
      { kind: "punct", text: "," },
    ]);
  }
  L.push([...m("  "), { kind: "punct", text: "}" }, { kind: "punct", text: "," }]);

  L.push([{ kind: "punct", text: "};" }]);

  return L;
})();
