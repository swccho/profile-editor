"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import type { HomeCodeLine, HomeCodeTokenKind } from "@/data/home";
import type { PhilosophyTerminalEntry } from "@/data/about";
import { about } from "@/data/about";
import { aboutMainLines } from "@/data/aboutWorkspace";

const tokenClass = (kind: HomeCodeTokenKind): string => {
  switch (kind) {
    case "kw":
      return "text-[#c586c0]";
    case "key":
      return "text-[#9cdcfe]";
    case "str":
      return "text-[#d19a66]";
    case "strCore":
      return "text-[#d19a66]";
    case "num":
      return "text-[#b5cea8]";
    case "punct":
      return "text-[#d4d4d4]";
    case "prop":
      return "text-[#4fc1ff]";
    case "comment":
      return "text-[#6a9955]";
    case "commentMuted":
      return "text-[#6a9955]/[0.76]";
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

function PhilosophyTerminal({ entries }: { entries: readonly PhilosophyTerminalEntry[] }) {
  return (
    <div
      className={`border-t border-white/[0.045] bg-[#0c0c0f] py-2.5 pr-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] sm:py-3 sm:pr-4 ${workspacePad}`}
    >
      <p className="mb-2 pl-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#5f6674] sm:text-[10px]">
        // workspace.log
      </p>
      <ul className="space-y-4 pl-1.5 font-mono text-[11px] leading-snug text-[#d2d6de] sm:space-y-[1.125rem] sm:text-[12px]">
        {entries.map((entry) => (
          <li key={entry.command} className="min-w-0">
            <div className="flex min-w-0 gap-2.5">
              <span className="shrink-0 select-none text-[#569cd6]/90" aria-hidden>
                {">"}
              </span>
              <span className="min-w-0">{entry.command}</span>
            </div>
            <div className="mt-0.5 flex items-baseline gap-2 pl-5 sm:pl-6">
              <span className="shrink-0 font-mono text-[10px] text-[#6b9f7e]/95 sm:text-[11px]" aria-hidden>
                ✓
              </span>
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#7aab8e]/95 sm:text-[11px]">
                {entry.outcome}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AboutSideRail({ className = "" }: { className?: string }) {
  return (
    <motion.aside
      whileHover={{ scale: 1.006 }}
      transition={{ type: "spring", stiffness: 520, damping: 34 }}
      className={`flex flex-col gap-3 rounded-xl border border-[#353535] bg-[#1c1c1e]/95 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-[border-color,box-shadow] duration-300 hover:border-white/[0.1] hover:shadow-[0_0_0_1px_rgba(34,211,238,0.06),0_12px_40px_-20px_rgba(0,0,0,0.45)] sm:gap-3.5 sm:p-4 xl:sticky xl:top-4 xl:self-start ${className}`}
    >
      <div>
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6b7288]">Snapshot</p>
        <p className="mt-1.5 font-sans text-base font-semibold tracking-tight text-[#ececec] sm:text-lg">{about.name}</p>
        <p className="mt-0.5 font-mono text-[11px] text-cyan-400/90 sm:text-[12px]">{about.role}</p>
        <p className="mt-2 text-[12px] leading-relaxed text-[#8e95a3]/90 sm:text-[13px]">{about.summary}</p>
      </div>
      <div className="grid grid-cols-1 gap-2 border-t border-white/[0.06] pt-3 sm:grid-cols-3 sm:gap-1.5">
        {about.stats.map((st) => (
          <div key={st.label} className="text-center">
            <p className="font-mono text-[1.0625rem] font-semibold tabular-nums text-[#fafafa] sm:text-xl">{st.value}</p>
            <p className="mt-0.5 font-mono text-[8px] uppercase leading-tight tracking-wide text-[#6b7288] sm:text-[9px]">
              {st.label}
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 border-t border-white/[0.06] pt-3">
        {about.resumeUrl ? (
          <Link
            href={about.resumeUrl}
            className="inline-flex min-h-9 flex-1 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.04] px-3 font-mono text-[11px] font-medium text-[#e8e8e8] transition-colors hover:border-cyan-400/35 hover:bg-white/[0.06] sm:text-[12px]"
          >
            Résumé
          </Link>
        ) : null}
        <Link
          href="/contact"
          className="inline-flex min-h-9 flex-1 items-center justify-center rounded-lg border border-cyan-400/28 bg-cyan-400/10 px-3 font-mono text-[11px] font-medium text-cyan-200/95 transition-colors hover:border-cyan-300/42 hover:bg-cyan-400/14 sm:text-[12px]"
        >
          Contact
        </Link>
      </div>
    </motion.aside>
  );
}

const contentGutter = "px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12";

export function AboutEditorView() {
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

      <div className={`${contentGutter} flex min-h-0 min-w-0 max-w-full flex-1 flex-col pb-5 pt-3 sm:pb-6 sm:pt-4`}>
        <motion.div
          initial={{ opacity: 0.93, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-h-0 min-w-0 max-w-full flex-col gap-4 xl:grid xl:grid-cols-[minmax(0,1fr)_minmax(248px,288px)] xl:grid-rows-[auto_auto_auto] xl:gap-x-5 xl:gap-y-0"
        >
          <motion.div
            className="group/about min-h-0 overflow-hidden rounded-xl border border-[#353535] bg-[#252526] shadow-[inset_0_1px_0_rgba(255,255,255,0.045),0_28px_56px_-26px_rgba(0,0,0,0.58)] transition-[border-color,box-shadow] duration-300 hover:border-white/[0.08] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_0_32px_-14px_rgba(34,211,238,0.06)] xl:col-start-1 xl:row-span-3 xl:row-start-1"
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
                <span className="truncate font-mono text-[12px] text-[#cccccc]">about.tsx</span>
              </div>
              <span className="shrink-0 rounded border border-[#3d3d3d] bg-[#1b1b1b] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-[#858585]">
                read-only
              </span>
            </div>

            <div className={`min-w-0 overflow-x-auto bg-[#1e1e1e] ${workspacePad}`}>
              {aboutMainLines.map((line, i) => (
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

            <div className="border-l border-emerald-500/[0.08]">
              <PhilosophyTerminal entries={about.philosophyTerminal} />
            </div>
          </motion.div>

          <div className="hidden min-h-0 xl:col-start-2 xl:row-start-1 xl:block" aria-hidden />

          <AboutSideRail className="xl:col-start-2 xl:row-span-2 xl:row-start-2 xl:self-start xl:translate-y-px" />
        </motion.div>
      </div>
    </div>
  );
}
