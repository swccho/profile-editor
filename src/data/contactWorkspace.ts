// `contact.ts` snippet for `ContactEditorView` — mirrors `contact` fields shown as a static object literal.
import type { HomeCodeLine } from "@/data/home";
import { contact } from "@/data/contact";

const m = (text: string) => [{ kind: "muted" as const, text }];
const s = (text: string) => [{ kind: "str" as const, text }];
const cm = (text: string) => [{ kind: "commentMuted" as const, text }];

const esc = (t: string) => t.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

export const contactMainLines: readonly HomeCodeLine[] = (() => {
  const L: HomeCodeLine[] = [];

  L.push(cm("// contact — reachability snapshot"));
  L.push([
    { kind: "kw", text: "const" },
    ...m(" "),
    { kind: "prop", text: "contact" },
    ...m(" "),
    { kind: "punct", text: "=" },
    ...m(" "),
    { kind: "punct", text: "{" },
  ]);
  L.push([
    ...m("  "),
    { kind: "key", text: "status" },
    ...m(": "),
    ...s(`"${esc(contact.codeStatus)}"`),
    { kind: "punct", text: "," },
  ]);
  L.push([
    ...m("  "),
    { kind: "key", text: "openTo" },
    ...m(": "),
    { kind: "punct", text: "[" },
  ]);
  for (const o of contact.openTo) {
    L.push([...m("    "), ...s(`"${esc(o)}"`), { kind: "punct", text: "," }]);
  }
  L.push([...m("  "), { kind: "punct", text: "]" }, { kind: "punct", text: "," }]);
  L.push([
    ...m("  "),
    { kind: "key", text: "responseTime" },
    ...m(": "),
    ...s(`"${esc(contact.responseTime)}"`),
    { kind: "punct", text: "," },
  ]);
  L.push([...m("  "), { kind: "punct", text: "}" }, { kind: "punct", text: ";" }]);

  return L;
})();
