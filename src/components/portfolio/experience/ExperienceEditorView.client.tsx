"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

import type { HomeCodeLine, HomeCodeTokenKind } from "@/data/home";
import { experience, experienceTerminalEntries, type Experience } from "@/data/experience";
import { experienceMainLines } from "@/data/experienceWorkspace";
import { formatDateYM } from "@/lib/dates";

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

function dateRange(item: Experience): string {
  return item.current
    ? `${formatDateYM(item.startDate)} — Present`
    : item.endDate
      ? `${formatDateYM(item.startDate)} — ${formatDateYM(item.endDate)}`
      : formatDateYM(item.startDate);
}

function entryTier(item: Experience, index: number): "primary" | "current" | "past" {
  if (item.current && index === 0) return "primary";
  if (item.current) return "current";
  return "past";
}

function ExperienceLogTerminal({
  entries,
}: {
  entries: readonly { command: string; outcome: string }[];
}) {
  return (
    <div className={`border-t border-white/[0.045] bg-[#0c0c0f] py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] sm:py-3.5 ${workspacePadBalanced}`}>
      <p className="mb-2.5 pl-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#5f6674] sm:text-[10px]">
        // workspace.log
      </p>
      <ul className="space-y-5 pl-1.5 font-mono text-[11px] leading-snug text-[#d2d6de] sm:space-y-6 sm:text-[12px]">
        {entries.map((entry) => (
          <li key={entry.command} className="min-w-0">
            <div className="flex min-w-0 gap-2.5">
              <span className="shrink-0 select-none text-[#569cd6]/90" aria-hidden>
                {">"}
              </span>
              <span className="min-w-0 text-[#9cdcfe]/90">{entry.command}</span>
            </div>
            <div className="mt-0.5 flex items-baseline gap-2 pl-5 sm:pl-6">
              <span className="shrink-0 font-mono text-[10px] text-[#5d8a6f]/85 sm:text-[11px]" aria-hidden>
                ✓
              </span>
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#6a927c]/82 sm:text-[11px]">
                {entry.outcome}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function GitTimelineEntry({
  item,
  index,
  isLast,
}: {
  item: Experience;
  index: number;
  isLast: boolean;
}) {
  const tier = entryTier(item, index);
  const range = dateRange(item);
  const tags: { key: string; text: string }[] = [
    item.statusLabel ? { key: "status", text: item.statusLabel } : null,
    item.employmentType ? { key: "employment", text: item.employmentType } : null,
    item.location ? { key: "location", text: item.location } : null,
  ].filter((t): t is { key: string; text: string } => Boolean(t));
  const highlights = item.achievements.slice(0, 3);
  const metrics = item.impactMetrics ?? [];

  const shell =
    tier === "primary"
      ? "rounded-xl border border-cyan-400/22 bg-[#1a2226]/95 p-4 shadow-[0_0_32px_-18px_rgba(34,211,238,0.12)] sm:p-5"
      : tier === "current"
        ? "rounded-xl border border-white/[0.1] bg-[#1e1e20]/90 p-3.5 sm:p-4"
        : "rounded-lg border border-white/[0.06] bg-[#1a1a1c]/70 p-3 sm:p-3.5 opacity-[0.92]";

  const titleSize = tier === "primary" ? "text-base sm:text-lg" : tier === "current" ? "text-[15px] sm:text-base" : "text-[14px] sm:text-[15px]";
  const monoRange =
    tier === "primary" ? "text-[11px] sm:text-[12px]" : "text-[10px] sm:text-[11px]";

  return (
    <div className="group/entry relative flex gap-3 sm:gap-5">
      {!isLast ? (
        <div
          aria-hidden
          className="pointer-events-none absolute left-[1.125rem] top-[2.5rem] w-[0.5px] -translate-x-1/2 bg-gradient-to-b from-white/[0.11] via-white/[0.06] to-white/[0.03] sm:left-[1.25rem] sm:top-[2.75rem]"
          style={{ bottom: "-1.5rem" }}
        />
      ) : null}
      <div className="relative z-[2] flex w-9 shrink-0 justify-center sm:w-10">
        <div className="flex flex-col items-center pt-1.5">
          <motion.div
            className={`rounded-full border-2 bg-[#1e1e1e] transition-all duration-300 ease-out ${
              tier === "primary"
                ? "size-3 border-cyan-400/60 shadow-[0_0_0_3px_rgba(34,211,238,0.09)] group-hover/entry:border-cyan-300/90 group-hover/entry:shadow-[0_0_12px_rgba(34,211,238,0.28)] sm:size-3.5"
                : tier === "current"
                  ? "size-2.5 border-cyan-500/40 shadow-[0_0_0_2px_rgba(34,211,238,0.06)] group-hover/entry:scale-110 group-hover/entry:border-cyan-400/65 group-hover/entry:shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                  : "size-2 border-white/22 group-hover/entry:border-white/40 group-hover/entry:bg-white/[0.08] group-hover/entry:shadow-[0_0_8px_rgba(255,255,255,0.06)]"
            }`}
            whileHover={{ scale: tier === "past" ? 1.12 : 1.06 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
          />
        </div>
      </div>

      <motion.div
        initial={index === 0 ? { opacity: 0.92, y: 4 } : undefined}
        animate={index === 0 ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`min-w-0 flex-1 transition-[border-color,box-shadow,filter] duration-300 ease-out ${shell} group-hover/entry:border-cyan-400/30 group-hover/entry:shadow-[0_0_24px_-18px_rgba(34,211,238,0.09)] group-hover/entry:brightness-[1.015]`}
      >
        <p className={`font-mono font-medium tabular-nums text-[#6b9f7e] ${monoRange}`}>
          <span className="text-emerald-400/90" aria-hidden>
            ●
          </span>{" "}
          {range}
        </p>
        <p className={`mt-1.5 break-words font-semibold tracking-tight text-[#ececec] ${titleSize}`}>
          {item.role} <span className="font-normal text-[#858585]">@</span> {item.company}
        </p>

        {tags.length ? (
          <div className="mt-2 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={`${item.id}-${t.key}`}
                className="rounded border border-white/[0.08] bg-black/25 px-2 py-0.5 font-mono text-[8px] font-medium uppercase tracking-[0.1em] text-[#9ca3af] sm:text-[9px]"
              >
                {t.text}
              </span>
            ))}
          </div>
        ) : null}

        <p
          className={`mt-2 text-[#aeb6c2] ${tier === "primary" ? "text-[13px] leading-relaxed sm:text-[14px]" : "text-[12px] leading-snug sm:text-[13px]"}`}
        >
          {item.summary}
        </p>

        {metrics.length ? (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {metrics.map((mline, mi) => (
              <span
                key={`${item.id}-m-${mi}`}
                className="max-w-full break-words rounded-md border border-[#3a4250]/90 bg-[#232830]/90 px-2 py-0.5 font-mono text-[9px] text-[#98a3b0] sm:text-[10px]"
              >
                {mline}
              </span>
            ))}
          </div>
        ) : null}

        {highlights.length ? (
          <ul
            className={`mt-2.5 grid list-none grid-cols-[0.875rem_1fr] gap-x-2 gap-y-1.5 font-mono text-[#b4bcc6] ${tier === "primary" ? "text-[11px] sm:text-[12px]" : "text-[10px] sm:text-[11px]"}`}
          >
            {highlights.map((h, hi) => (
              <li key={`${item.id}-a-${hi}`} className="contents">
                <span className="select-none text-right text-[#4a7ab0]/85" aria-hidden>
                  →
                </span>
                <span className="min-w-0 break-words leading-snug">{h}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </motion.div>
    </div>
  );
}

export function ExperienceEditorView() {
  const sorted = useMemo(
    () => [...experience].sort((a, b) => b.startDate.localeCompare(a.startDate)),
    [],
  );

  const terminalRows = useMemo(
    () =>
      experienceTerminalEntries.map((row, i) =>
        i === 1 ? { ...row, outcome: String(experience.length) } : row,
      ),
    [],
  );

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
            className="group/exp mb-2 min-h-0 overflow-hidden rounded-xl border border-[#353535] bg-[#252526] shadow-[inset_0_1px_0_rgba(255,255,255,0.045),0_28px_56px_-26px_rgba(0,0,0,0.58)] transition-[border-color,box-shadow] duration-300 hover:border-white/[0.08] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_0_32px_-14px_rgba(34,211,238,0.06)] sm:mb-3"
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
                <span className="truncate font-mono text-[12px] text-[#cccccc]">experience.tsx</span>
              </div>
              <span className="shrink-0 rounded border border-[#3d3d3d] bg-[#1b1b1b] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-[#858585]">
                read-only
              </span>
            </div>

            <div className={`min-w-0 overflow-x-auto bg-[#1e1e1e] ${workspacePadBalanced}`}>
              {experienceMainLines.map((line, i) => (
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
          </motion.div>

          <section aria-labelledby="exp-log-heading" className="space-y-4">
            <h2
              id="exp-log-heading"
              className="font-mono text-[8px] font-medium uppercase tracking-[0.2em] text-[#4e5561] sm:text-[9px]"
            >
              // git.log — career
            </h2>
            <div className="flex flex-col gap-5 sm:gap-6">
              {sorted.map((item, index) => (
                <GitTimelineEntry
                  key={item.id}
                  item={item}
                  index={index}
                  isLast={index === sorted.length - 1}
                />
              ))}
            </div>
          </section>

          <motion.div
            initial={{ opacity: 0.96 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.08, duration: 0.35 }}
            className="overflow-hidden rounded-xl border border-[#353535] bg-[#252526] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
          >
            <div className="border-l border-emerald-500/[0.08]">
              <ExperienceLogTerminal entries={terminalRows} />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
