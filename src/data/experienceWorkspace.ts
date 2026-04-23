// `experience.tsx` snippet for `ExperienceEditorView` — mirrors sorted `experience` entries.
import type { HomeCodeLine } from "@/data/home";
import { experience, experienceCodeComments } from "@/data/experience";
import { formatDateYM } from "@/lib/dates";

const m = (text: string) => [{ kind: "muted" as const, text }];
const s = (text: string) => [{ kind: "str" as const, text }];
const cm = (text: string) => [{ kind: "commentMuted" as const, text }];

const esc = (t: string) => t.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

function logLabel(e: (typeof experience)[number]): string {
  const range = e.current
    ? `${formatDateYM(e.startDate)} — Present`
    : e.endDate
      ? `${formatDateYM(e.startDate)} — ${formatDateYM(e.endDate)}`
      : formatDateYM(e.startDate);
  return `${e.company} · ${e.role} (${range})`;
}

export const experienceMainLines: readonly HomeCodeLine[] = (() => {
  const L: HomeCodeLine[] = [];

  for (const line of experienceCodeComments) {
    L.push(cm(line));
  }

  const rows = [...experience].sort((a, b) => b.startDate.localeCompare(a.startDate));

  L.push([
    { kind: "kw", text: "const" },
    ...m(" "),
    { kind: "prop", text: "experience" },
    ...m(" "),
    { kind: "punct", text: "=" },
    ...m(" "),
    { kind: "punct", text: "[" },
  ]);
  for (const e of rows) {
    L.push([...m("  "), ...s(`"${esc(logLabel(e))}"`), { kind: "punct", text: "," }]);
  }
  L.push([...m("  "), { kind: "punct", text: "]" }, { kind: "punct", text: ";" }]);

  return L;
})();
