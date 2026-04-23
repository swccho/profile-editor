// Merged `skills.tsx` body for `SkillsEditorView`: `core` + `skills` inventory (single code anchor).
import type { HomeCodeLine } from "@/data/home";
import { coreSkills, skillCategories, skillsCodeComments } from "@/data/skills";

const m = (text: string) => [{ kind: "muted" as const, text }];
const s = (text: string) => [{ kind: "str" as const, text }];
const sc = (text: string) => [{ kind: "strCore" as const, text }];
const k = (text: string) => [{ kind: "key" as const, text }];
const cm = (text: string) => [{ kind: "commentMuted" as const, text }];

const esc = (t: string) => t.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

export const skillsMainLines: readonly HomeCodeLine[] = (() => {
  const L: HomeCodeLine[] = [];

  for (const line of skillsCodeComments) {
    L.push(cm(line));
  }

  L.push([
    { kind: "kw", text: "const" },
    ...m(" "),
    { kind: "prop", text: "core" },
    ...m(" "),
    { kind: "punct", text: "=" },
    ...m(" "),
    { kind: "punct", text: "[" },
  ]);
  for (const item of coreSkills) {
    L.push([...m("  "), ...sc(`"${esc(item)}"`), { kind: "punct", text: "," }]);
  }
  L.push([...m("  "), { kind: "punct", text: "]" }, { kind: "punct", text: ";" }]);

  L.push([]);
  L.push([]);
  L.push([]);

  L.push([
    { kind: "kw", text: "const" },
    ...m(" "),
    { kind: "prop", text: "skills" },
    ...m(" "),
    { kind: "punct", text: "=" },
    ...m(" "),
    { kind: "punct", text: "{" },
  ]);

  for (const cat of skillCategories) {
    L.push([
      ...m("  "),
      ...k(cat.id),
      { kind: "punct", text: ":" },
      ...m(" "),
      { kind: "punct", text: "[" },
    ]);
    for (const item of cat.items) {
      L.push([...m("    "), ...s(`"${esc(item.name)}"`), { kind: "punct", text: "," }]);
    }
    L.push([
      ...m("  "),
      { kind: "punct", text: "]" },
      { kind: "punct", text: "," },
    ]);
  }

  L.push([{ kind: "punct", text: "};" }]);

  return L;
})();
