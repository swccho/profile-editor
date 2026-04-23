"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import type { HomeCodeLine, HomeCodeTokenKind } from "@/data/home";
import { categoryLevels, skillCategories } from "@/data/skills";
import { skillsMainLines } from "@/data/skillsWorkspace";

import { SkillTag } from "@/components/portfolio/skills/SkillTag";

const tokenClass = (kind: HomeCodeTokenKind): string => {
  switch (kind) {
    case "kw":
      return "text-[#c586c0]";
    case "key":
      return "text-[#9cdcfe]";
    case "str":
      return "text-[#d19a66]";
    case "strCore":
      return "font-medium text-[#e8c49a]";
    case "num":
      return "text-[#b5cea8]";
    case "punct":
      return "text-[#d4d4d4]";
    case "prop":
      return "text-[#4fc1ff]";
    case "comment":
      return "text-[#6a9955]";
    case "commentMuted":
      return "text-[#6a9955]/[0.68]";
    case "muted":
    default:
      return "text-[#6b7280]";
  }
};

function CodeLine({ line, lineIndex }: { line: HomeCodeLine; lineIndex: number }) {
  return (
    <div className="whitespace-pre font-mono text-[12px] leading-[1.69] tracking-[-0.01em] sm:leading-[1.72]">
      {line.map((t, i) => (
        <span key={`${lineIndex}-${i}`} className={tokenClass(t.kind)}>
          {t.text}
        </span>
      ))}
    </div>
  );
}

const workspacePad = "pl-3 sm:pl-4 md:pl-5";
const workspacePadBalanced = "pl-3 pr-3 sm:pl-4 sm:pr-4 md:pl-5 md:pr-5";
const contentGutter = "px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12";

function categoryDepthPercent(id: string): number {
  const levels = categoryLevels as Record<string, number>;
  return levels[id] ?? 80;
}

type InventoryMode = "grouped" | "scan";

export function SkillsEditorView() {
  const [inventoryMode, setInventoryMode] = useState<InventoryMode>("grouped");

  const scanSkills = useMemo(() => {
    const rows = skillCategories.flatMap((cat) =>
      cat.items.map((skill) => ({ skill, catId: cat.id })),
    );
    return [...rows].sort((a, b) => {
      const ha = a.skill.highlight ? 1 : 0;
      const hb = b.skill.highlight ? 1 : 0;
      if (ha !== hb) return hb - ha;
      return a.skill.name.localeCompare(b.skill.name);
    });
  }, []);

  return (
    <div className="relative flex min-h-full min-w-0 flex-1 flex-col">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_85%_65%_at_50%_12%,rgba(34,211,238,0.08),transparent_52%),radial-gradient(ellipse_65%_50%_at_95%_22%,rgba(167,139,250,0.07),transparent_48%),radial-gradient(ellipse_125%_95%_at_50%_48%,transparent_38%,rgba(0,0,0,0.65)_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.28] mix-blend-soft-light"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E")`,
        }}
      />

      <div className={`${contentGutter} relative flex min-h-0 min-w-0 max-w-full flex-1 flex-col pb-8 pt-3 sm:pb-10 sm:pt-4`}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-16 bg-gradient-to-b from-transparent via-[#1a1a1c]/35 to-[#1a1a1c]/95"
        />
        <motion.div
          initial={{ opacity: 0.93, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-0 flex min-h-0 min-w-0 max-w-full flex-col gap-6 sm:gap-7"
        >
          <motion.div
            className="group/skills min-h-0 overflow-hidden rounded-xl border border-[#353535] bg-[#252526] shadow-[inset_0_1px_0_rgba(255,255,255,0.045),0_28px_56px_-26px_rgba(0,0,0,0.58)] transition-[border-color,box-shadow] duration-300 hover:border-white/[0.08] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_0_32px_-14px_rgba(34,211,238,0.06)]"
            whileHover={{ transition: { duration: 0.25 } }}
          >
            <div
              className={`flex items-center justify-between gap-2 border-b border-[#2d2d2d] bg-[#252526] py-1.5 pr-3 sm:gap-3 sm:pr-4 ${workspacePad}`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="hidden items-center gap-1 sm:flex" aria-hidden>
                  <span className="size-2.5 rounded-full bg-[#ff5f57]/90" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]/90" />
                  <span className="size-2.5 rounded-full bg-[#28c840]/90" />
                </div>
                <span className="truncate font-mono text-[12px] text-[#cccccc]">skills.tsx</span>
              </div>
              <span className="shrink-0 rounded border border-[#3d3d3d] bg-[#1b1b1b] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-[#858585]">
                read-only
              </span>
            </div>

            <div className={`min-w-0 overflow-x-auto bg-[#1e1e1e] ${workspacePad}`}>
              {skillsMainLines.map((line, i) => (
                <div
                  key={i}
                  className="group flex min-h-[1.56rem] min-w-0 items-stretch font-mono text-[12px] leading-[1.69] hover:bg-[#2a2d2e]/45 sm:min-h-[1.62rem] sm:leading-[1.72]"
                >
                  <div className="w-9 shrink-0 select-none border-r border-[#2a2a2a] bg-[#1e1e1e] py-px pr-1.5 text-right text-[11px] tabular-nums text-[#4e5663] sm:w-10 sm:pr-2 sm:text-[12px]">
                    {i + 1}
                  </div>
                  <div className="min-w-0 flex-1 border-l border-[#ffffff08] py-px pl-2 pr-2 sm:pl-[11px] sm:pr-3">
                    <CodeLine line={line} lineIndex={i} />
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`border-t border-white/[0.045] bg-[#0c0c0f] py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] sm:py-3.5 ${workspacePadBalanced}`}
            >
              <p className="mb-3 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#5f6674] sm:text-[10px]">
                // DEPTH SIGNAL
              </p>
              <ul className="space-y-3.5 sm:space-y-4">
                {skillCategories.map((cat) => {
                  const pct = categoryDepthPercent(cat.id);
                  return (
                    <li key={cat.id}>
                      <div className="grid grid-cols-[minmax(0,1fr)_2.75rem] items-center gap-x-2 font-mono text-[11px] text-[#c8cdd5] sm:gap-x-3 sm:text-[12px]">
                        <span className="min-w-0 truncate text-left text-[#9cdcfe]/95" title={cat.title}>
                          {cat.title}
                        </span>
                        <span className="text-right tabular-nums tracking-tight text-[#9ca3af]">{pct}%</span>
                      </div>
                      <div className="mt-2 h-[7px] w-full overflow-hidden rounded-md bg-white/[0.055]">
                        <motion.div
                          role="progressbar"
                          aria-valuenow={pct}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${cat.title} depth ${pct}%`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: pct / 100 }}
                          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: "left" }}
                          className="h-full w-full rounded-md bg-gradient-to-r from-cyan-500/30 via-cyan-400/45 to-cyan-300/38 shadow-[0_0_7px_-3px_rgba(34,211,238,0.18)]"
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>

          <section aria-labelledby="skills-inventory-heading" className="pt-0.5">
            <div className="mb-3 flex min-h-[1.75rem] items-center justify-between gap-3">
              <h2
                id="skills-inventory-heading"
                className="shrink-0 font-mono text-[10px] font-semibold uppercase leading-none tracking-[0.16em] text-[#6b7288]"
              >
                Inventory
              </h2>
              <div
                className="inline-flex shrink-0 rounded border border-white/[0.06] bg-[#1e1e1e]/50 p-px"
                role="group"
                aria-label="Inventory layout"
              >
                {(["grouped", "scan"] as const).map((mode) => {
                  const active = inventoryMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setInventoryMode(mode)}
                      className={[
                        "rounded-sm px-2 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] transition-colors sm:px-2.5 sm:py-0.5 sm:text-[10px]",
                        active
                          ? "bg-white/[0.06] text-[#d4d4d4] shadow-[inset_0_-1.5px_0_0_rgba(34,211,238,0.45)]"
                          : "text-[#6b7288] hover:text-[#9ca3af]",
                      ].join(" ")}
                    >
                      {mode}
                    </button>
                  );
                })}
              </div>
            </div>
            {inventoryMode === "grouped" ? (
              <div className="grid min-w-0 gap-3.5 sm:grid-cols-2 sm:gap-4">
                {skillCategories.map((cat) => (
                  <motion.div
                    key={cat.id}
                    className="group/cat min-w-0 max-w-full rounded-lg border border-[#353535]/90 bg-[#1e1e1e]/55 px-3 py-2.5 transition-[border-color,box-shadow] duration-300 hover:border-cyan-400/22 hover:shadow-[0_0_24px_-12px_rgba(34,211,238,0.18)] sm:px-3.5 sm:py-3"
                    whileHover={{ y: -1 }}
                    transition={{ type: "spring", stiffness: 520, damping: 38 }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8b9199]">
                        {cat.title}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {cat.items.map((skill) => (
                        <SkillTag key={skill.name} skill={skill} density="compact" />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="group/scan min-w-0 max-w-full rounded-lg border border-[#353535]/90 bg-[#1e1e1e]/55 px-3 py-2.5 transition-[border-color,box-shadow] duration-300 hover:border-cyan-400/22 hover:shadow-[0_0_24px_-12px_rgba(34,211,238,0.14)] sm:px-3.5 sm:py-3">
                <div className="flex flex-wrap gap-1.5">
                  {scanSkills.map(({ skill, catId }) => (
                    <SkillTag key={`${catId}-${skill.name}`} skill={skill} density="compact" />
                  ))}
                </div>
              </div>
            )}
          </section>
        </motion.div>
      </div>
    </div>
  );
}
