"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import type {
  HomeCodeLine,
  HomeCodeTokenKind,
  HomeCta,
  HomeTerminalLine,
  HomeWorkspace,
} from "@/data/home";
import { HomeProfileCard } from "@/components/portfolio/home/HomeProfileCard.client";

const tokenClass = (k: HomeCodeTokenKind): string => {
  switch (k) {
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
      return "text-[#6a9955]/80";
    case "muted":
    default:
      return "text-[#6b7280]";
  }
};

function CodeLine({ line, lineIndex }: { line: HomeCodeLine; lineIndex: number }) {
  return (
    <div className="whitespace-pre font-mono text-[12px] leading-[1.48] tracking-[-0.01em] sm:leading-[1.52]">
      {line.map((t, i) => (
        <span key={`${lineIndex}-${i}`} className={tokenClass(t.kind)}>
          {t.text}
        </span>
      ))}
    </div>
  );
}

function CtaLink({ cta }: { cta: HomeCta }) {
  const base =
    "inline-flex w-full min-h-10 items-center justify-center rounded-lg px-4 py-2 font-mono text-[12px] font-semibold tracking-tight transition-[transform,box-shadow,border-color,background-color,color,filter] duration-200 ease-out active:scale-[0.98] sm:w-auto sm:min-h-11 sm:px-5 sm:py-2.5 sm:text-[13px]";

  if (cta.variant === "primary") {
    return (
      <motion.div whileHover={{ y: -2, scale: 1.008 }} whileTap={{ scale: 0.99 }} transition={{ duration: 0.22 }} className="inline-flex">
        <Link
          href={cta.href}
          className={`${base} border border-cyan-400/42 bg-gradient-to-b from-cyan-400/28 via-cyan-500/18 to-[#0c3a44]/96 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_0_1px_rgba(34,211,238,0.28),0_8px_28px_-6px_rgba(34,211,238,0.28)] transition-[border-color,box-shadow] duration-300 hover:border-cyan-300/50 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_0_0_1px_rgba(34,211,238,0.38),0_12px_36px_-8px_rgba(34,211,238,0.35)]`}
        >
          {cta.label}
        </Link>
      </motion.div>
    );
  }
  if (cta.variant === "secondary") {
    return (
      <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.99 }} className="inline-flex">
        <Link
          href={cta.href}
          className={`${base} border border-white/[0.12] bg-transparent text-[#d8d8d8]/90 shadow-none hover:border-white/[0.2] hover:bg-white/[0.04] hover:text-[#f0f0f0]`}
        >
          {cta.label}
        </Link>
      </motion.div>
    );
  }
  return (
    <Link
      href={cta.href}
      className="inline-flex w-full min-h-10 items-center justify-center px-2 font-mono text-[12px] font-medium text-[#6ec8ff] underline decoration-cyan-400/28 underline-offset-[6px] transition-[color,text-decoration-color] duration-200 hover:text-cyan-200/95 hover:decoration-cyan-300/45 sm:w-auto sm:min-h-11 sm:text-[13px]"
    >
      {cta.label}
    </Link>
  );
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/** One horizontal rhythm so hero and workspace panel share the same left edge. */
const contentGutter = "px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12";

/** Shared left inset: title bar (traffic lights), code body, workspace log, CTAs. */
const workspaceBodyPadL = "pl-3 sm:pl-4 md:pl-5";

function statusPillDotClass(id: string): string {
  switch (id) {
    case "active":
      return "bg-emerald-400/95 shadow-[0_0_6px_rgba(52,211,153,0.35)]";
    case "fast":
      return "bg-amber-400/95 shadow-[0_0_6px_rgba(251,191,36,0.3)]";
    case "remote":
      return "bg-sky-400/95 shadow-[0_0_6px_rgba(56,189,248,0.3)]";
    default:
      return "bg-cyan-400/85 shadow-[0_0_5px_rgba(34,211,238,0.28)]";
  }
}

function HomeCodeEditorPanel({
  lines,
  activeLineIndex,
}: {
  lines: readonly HomeCodeLine[];
  activeLineIndex: number;
}) {
  return (
    <motion.div className="group/editor relative overflow-hidden rounded-none border border-transparent bg-[#1e1e1e] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] transition-[border-color,box-shadow,background-color] duration-300 ease-out hover:border-white/[0.07] hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06),0_0_28px_-12px_rgba(34,211,238,0.07)]">
      <div
        className={`flex items-center justify-between gap-2 border-b border-[#2d2d2d] bg-[#252526] py-1.5 pr-3 sm:gap-3 sm:pr-4 ${workspaceBodyPadL}`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="hidden items-center gap-1 sm:flex" aria-hidden>
            <span className="size-2.5 rounded-full bg-[#ff5f57]/90" />
            <span className="size-2.5 rounded-full bg-[#febc2e]/90" />
            <span className="size-2.5 rounded-full bg-[#28c840]/90" />
          </div>
          <span className="truncate font-mono text-[12px] text-[#cccccc]">profile.ts</span>
        </div>
        <span className="shrink-0 rounded border border-[#3d3d3d] bg-[#1b1b1b] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-[#858585]">
          read-only
        </span>
      </div>
      <div className={`min-w-0 overflow-x-auto border-b border-[#2a2a2a] ${workspaceBodyPadL}`}>
        {lines.map((line, i) => {
          const active =
            i === activeLineIndex && activeLineIndex >= 0 && activeLineIndex < lines.length;
          return (
            <div
              key={i}
              className={[
                "group flex min-h-[1.38rem] min-w-0 items-stretch font-mono text-[12px] leading-[1.48] sm:min-h-[1.48rem] sm:leading-[1.52]",
                active
                  ? "bg-[#264f7838] shadow-[inset_2px_0_0_0_rgba(59,163,209,0.95)]"
                  : "hover:bg-[#2a2d2e]/65",
              ].join(" ")}
            >
              <div
                className={[
                  "w-9 shrink-0 select-none border-r py-px pr-1.5 text-right text-[11px] tabular-nums sm:w-10 sm:pr-2 sm:text-[12px]",
                  active
                    ? "border-[#3d6d9e]/45 bg-[#1b2b38]/75 font-medium text-[#b8d9f0]"
                    : "border-[#2a2a2a] bg-[#1e1e1e] text-[#4e5663]",
                ].join(" ")}
              >
                {i + 1}
              </div>
              <div className="flex min-w-0 flex-1 items-center border-l border-[#ffffff08] py-px pl-2 pr-2 sm:pl-[11px] sm:pr-3">
                <div className="min-w-0 flex-1">
                  <CodeLine line={line} lineIndex={i} />
                </div>
                {active ? (
                  <span
                    className="home-editor-caret mb-px ml-0.5 inline-block h-[1.08em] w-[1.5px] shrink-0 rounded-[1px] bg-[#cccccc]"
                    aria-hidden
                  />
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

function TerminalHighlights({
  entries,
  footnote,
}: {
  entries: readonly HomeTerminalLine[];
  footnote: string;
}) {
  return (
    <div
      className={`relative flex min-h-0 flex-col border-l border-emerald-500/[0.08] bg-[#0c0c0e] py-3 pr-3 sm:py-3.5 sm:pr-4 xl:min-h-0 xl:flex-1 ${workspaceBodyPadL}`}
    >
      <p className="mb-2.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#6b7288] sm:text-[10px] sm:tracking-[0.16em]">
        // workspace.log
      </p>
      <ul className="space-y-3 font-mono text-[11px] leading-snug text-[#c8cdd4] sm:space-y-3.5 sm:text-[12px] sm:leading-relaxed">
        {entries.map((entry) => (
          <li key={entry.command} className="min-w-0">
            <div className="flex min-w-0 gap-2.5">
              <span className="shrink-0 select-none text-[#569cd6]/95" aria-hidden>
                {">"}
              </span>
              <span className="min-w-0 break-words text-[#d0d4dc]">{entry.command}</span>
            </div>
            <div className="mt-1 flex min-w-0 items-baseline gap-2 pl-[1.125rem] sm:pl-5">
              <span className="shrink-0 font-mono text-[10px] text-emerald-400/85 sm:text-[11px]" aria-hidden>
                ✓
              </span>
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-emerald-400/65 sm:text-[11px] sm:tracking-[0.1em]">
                {entry.outcome}
              </span>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-auto border-t border-white/[0.06] pt-2.5 font-mono text-[10px] leading-relaxed tracking-tight text-[#5c616a] sm:text-[11px]">
        {footnote}
      </p>
    </div>
  );
}

export function HomeEditorView({ data }: { data: HomeWorkspace }) {
  return (
    <div className="relative flex min-h-full min-w-0 flex-1 flex-col">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_85%_65%_at_50%_15%,rgba(34,211,238,0.09),transparent_52%),radial-gradient(ellipse_65%_50%_at_95%_25%,rgba(167,139,250,0.08),transparent_48%),radial-gradient(ellipse_50%_42%_at_5%_88%,rgba(59,130,246,0.06),transparent_50%),radial-gradient(ellipse_95%_75%_at_50%_110%,rgba(0,0,0,0.38),transparent_58%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.32] mix-blend-soft-light"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E")`,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_125%_95%_at_50%_48%,transparent_38%,rgba(0,0,0,0.68)_100%)]"
      />

      <motion.div
        className="relative flex min-h-0 min-w-0 w-full max-w-full flex-1 flex-col"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item} className={`${contentGutter} min-w-0 max-w-full shrink-0 pb-0 pt-4 sm:pt-5`}>
          <div className="space-y-2 sm:space-y-2.5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a7f88] sm:text-[11px] sm:tracking-[0.24em]">
              {data.sectionLabel}
            </p>
            <h1 className="max-w-[22ch] bg-gradient-to-br from-white via-[#f4f9ff] to-cyan-100/55 bg-clip-text font-sans text-[clamp(1.75rem,5.8vw,2.125rem)] font-semibold tracking-[-0.045em] text-transparent text-balance sm:text-5xl sm:font-bold lg:text-[3.35rem] lg:leading-[1.05] lg:tracking-[-0.052em]">
              {data.name}
            </h1>
            <p className="font-mono text-[0.8125rem] font-semibold tracking-tight text-cyan-400/[0.92] sm:text-sm">
              {data.role}
            </p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 pt-0.5">
              {data.statusPills.map((p) => (
                <span
                  key={p.id}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-[rgba(255,255,255,0.04)] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#a8b0bc] sm:text-[10.5px] sm:tracking-[0.12em]"
                >
                  <span className={`size-1.5 shrink-0 rounded-full ${statusPillDotClass(p.id)}`} aria-hidden />
                  {p.label}
                </span>
              ))}
            </div>
            <p className="max-w-[52ch] text-pretty font-sans text-sm leading-relaxed text-[#9ca3af] sm:text-[15px] sm:leading-[1.55]">
              {data.summary}
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={item}
          className={`${contentGutter} mt-2 flex min-h-0 w-full min-w-0 max-w-full flex-1 flex-col sm:mt-3`}
        >
          <div className="flex min-h-0 w-full min-w-0 max-w-full flex-1 flex-col overflow-hidden rounded-xl border border-[#353535] bg-[#252526] shadow-[inset_0_1px_0_rgba(255,255,255,0.045),0_28px_56px_-26px_rgba(0,0,0,0.58)]">
            <div className="grid min-h-0 min-w-0 max-w-full flex-1 grid-cols-1 grid-rows-[auto_1fr] xl:grid-rows-1 xl:grid-cols-[minmax(0,1.12fr)_minmax(300px,0.95fr)]">
            <div className="flex min-h-0 min-w-0 flex-col gap-2 border-b border-[#3c3c3c] sm:gap-3 xl:h-full xl:border-b-0 xl:border-r">
              <HomeCodeEditorPanel lines={data.codeBlock} activeLineIndex={data.activeCodeLineIndex} />
              <div className="min-h-0 xl:flex xl:min-h-0 xl:flex-1 xl:flex-col">
                <TerminalHighlights entries={data.highlights} footnote={data.workspaceFootnote} />
              </div>
              <div
                className={`mt-auto flex min-w-0 shrink-0 flex-col gap-2 border-t border-white/[0.04] bg-[#1c1c1e]/95 py-2.5 pr-3 backdrop-blur-[2px] sm:flex-row sm:flex-wrap sm:items-stretch sm:gap-3 sm:py-3 sm:pr-4 ${workspaceBodyPadL}`}
              >
                {data.ctas.map((cta) => (
                  <CtaLink key={cta.id} cta={cta} />
                ))}
              </div>
            </div>

            <div className="relative flex min-h-0 min-w-0 flex-col overflow-hidden bg-[#1c1c1e] xl:h-full xl:min-h-0">
              <motion.div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-[min(115%,24rem)] w-[min(88%,17rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.14)_0%,rgba(167,139,250,0.09)_45%,transparent_72%)] blur-3xl"
                animate={{ opacity: [0.34, 0.48, 0.34] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(34,211,238,0.05)_0%,transparent_42%,transparent_58%,rgba(167,139,250,0.06)_100%)]"
              />
              <div className="relative flex min-h-0 flex-1 flex-col justify-center p-3 sm:p-4">
                <HomeProfileCard card={data.card} portrait={data.portrait} badges={data.stackBadges} embedded />
              </div>
            </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
