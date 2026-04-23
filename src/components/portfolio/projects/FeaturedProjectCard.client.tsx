"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

import type { Project, ProjectPreviewTone, ProjectStatus } from "@/data/projects";

const toneSurface: Record<ProjectPreviewTone, string> = {
  cyan: "bg-gradient-to-br from-cyan-500/[0.24] via-[#0a1216] to-[#080c10]",
  violet: "bg-gradient-to-br from-violet-500/[0.24] via-[#0c0a14] to-[#090810]",
  emerald: "bg-gradient-to-br from-emerald-500/[0.22] via-[#0a100e] to-[#080d0b]",
  amber: "bg-gradient-to-br from-amber-500/[0.2] via-[#100c08] to-[#0c0906]",
};

function statusLabel(s?: ProjectStatus): string | null {
  if (!s) return null;
  const m: Record<ProjectStatus, string> = {
    production: "Production",
    mvp: "MVP",
    in_progress: "In progress",
  };
  return m[s];
}

function statusPillClass(s?: ProjectStatus): string {
  const base =
    "shrink-0 rounded border px-1.5 py-px font-mono text-[7px] font-semibold uppercase tracking-[0.12em] sm:text-[8px]";
  switch (s) {
    case "production":
      return `${base} border-emerald-500/30 bg-emerald-500/[0.12] text-emerald-200/85`;
    case "mvp":
      return `${base} border-cyan-400/28 bg-cyan-400/[0.1] text-cyan-100/88`;
    case "in_progress":
      return `${base} border-amber-400/28 bg-amber-400/[0.1] text-amber-100/88`;
    default:
      return `${base} border-white/[0.08] bg-white/[0.04] text-[#9ca3af]`;
  }
}

const sidebarItems = ["Overview", "Pipeline", "Assets", "Team"] as const;
const topNav = ["Dashboard", "Reports", "Alerts"] as const;

function ProjectPreviewMock({ name, tone }: { name: string; tone: ProjectPreviewTone }) {
  const barHeights = [32, 52, 28, 58, 44, 68, 36, 54];
  return (
    <div
      className={`relative flex min-h-[200px] flex-1 flex-col overflow-hidden rounded-lg border border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-[box-shadow,filter] duration-300 group-hover/fp:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_0_28px_-10px_rgba(34,211,238,0.18)] group-hover/fp:brightness-[1.06] sm:min-h-[236px] md:min-h-[268px] ${toneSurface[tone]}`}
    >
      <div className="flex items-center gap-1.5 border-b border-black/50 bg-black/35 px-2.5 py-1.5">
        <span className="size-2 rounded-full bg-[#ff5f57]/85" aria-hidden />
        <span className="size-2 rounded-full bg-[#febc2e]/85" aria-hidden />
        <span className="size-2 rounded-full bg-[#28c840]/85" aria-hidden />
        <span className="ml-2 truncate font-mono text-[9px] text-[#7a8290] sm:text-[10px]">{name} — app</span>
      </div>

      <div className="flex min-h-0 flex-1">
        <aside className="flex w-[27%] min-w-[5.25rem] max-w-[7.25rem] flex-col gap-1 border-r border-black/50 bg-black/50 py-2 pl-2 pr-1 sm:min-w-[5.75rem]">
          {sidebarItems.map((label, i) => (
            <div
              key={label}
              className={`rounded px-1.5 py-1 ${i === 0 ? "border border-white/[0.08] bg-white/[0.08]" : "border border-transparent"}`}
            >
              <div className={`h-1 rounded ${i === 0 ? "w-[85%] bg-white/20" : "w-[70%] bg-white/[0.08]"}`} title={label} />
            </div>
          ))}
        </aside>

        <div className="flex min-w-0 flex-1 flex-col bg-[#0c0e11]/95">
          <div className="flex flex-wrap items-center gap-1 border-b border-white/[0.06] bg-[#12151a] px-2 py-1">
            {topNav.map((n, i) => (
              <div
                key={n}
                className={`rounded px-2 py-0.5 font-mono text-[7px] uppercase tracking-wide sm:text-[8px] ${i === 0 ? "bg-white/[0.1] text-[#c8cdd5]" : "text-[#5c6370]"}`}
              >
                {n}
              </div>
            ))}
          </div>

          <div className="flex flex-1 flex-col gap-2 p-2 sm:gap-2.5 sm:p-2.5">
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded border border-white/[0.07] bg-black/35 p-1.5 shadow-inner shadow-black/40"
                >
                  <div className="h-0.5 w-6 rounded bg-white/[0.18]" />
                  <div className="mt-1.5 h-2 w-9 rounded bg-white/[0.14]" />
                </div>
              ))}
            </div>

            <div className="flex h-[4.5rem] min-h-[4.5rem] items-end gap-0.5 rounded border border-white/[0.07] bg-black/40 px-1 pb-1 pt-2 sm:h-[5rem]">
              {barHeights.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-white/[0.08] to-white/[0.22]"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            <div className="space-y-1">
              {[1, 2, 3].map((row) => (
                <div
                  key={row}
                  className="flex items-center gap-2 rounded border border-white/[0.06] bg-black/30 px-2 py-1"
                >
                  <div className="h-1 w-10 shrink-0 rounded bg-white/[0.12]" />
                  <div className="h-1 flex-1 rounded bg-white/[0.06]" />
                  <div className="h-1 w-6 shrink-0 rounded bg-emerald-400/15" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const ctaLinkClass =
  "text-[#9cdcfe]/90 underline-offset-2 transition-colors hover:text-cyan-200 hover:underline";
const ctaMutedClass = "text-[#6b7288]";

export function FeaturedProjectCard({ project, index }: { project: Project; index: number }) {
  const reversePreview = index % 2 === 1;
  const tone = project.previewTone ?? "cyan";
  const fromHighlights = project.highlights?.slice(0, 2);
  const highlights =
    fromHighlights && fromHighlights.length > 0 ? fromHighlights : (project.features?.slice(0, 2) ?? []);
  const st = statusLabel(project.status);
  const stackSnippet = project.technologies.slice(0, 3).map((t) => `"${t}"`).join(", ");

  const ctaParts: { key: string; node: ReactNode }[] = [];
  if (project.liveUrl) {
    ctaParts.push({
      key: "live",
      node: (
        <Link href={project.liveUrl} target="_blank" rel="noreferrer" className={ctaLinkClass}>
          View project
        </Link>
      ),
    });
  }
  if (project.githubUrl) {
    ctaParts.push({
      key: "gh",
      node: (
        <Link href={project.githubUrl} target="_blank" rel="noreferrer" className={ctaLinkClass}>
          GitHub
        </Link>
      ),
    });
  }
  if (project.caseStudyUrl) {
    ctaParts.push({
      key: "cs",
      node: (
        <Link href={project.caseStudyUrl} target="_blank" rel="noreferrer" className={ctaLinkClass}>
          Case study
        </Link>
      ),
    });
  }

  return (
    <motion.article
      className="group/fp min-w-0 max-w-full overflow-hidden rounded-xl border border-[#353535] bg-[#252526] shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_24px_48px_-28px_rgba(0,0,0,0.55)] transition-[border-color,box-shadow] duration-300 hover:border-white/[0.12] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.045),0_0_48px_-14px_rgba(34,211,238,0.14)]"
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
    >
      <div className="grid min-w-0 max-w-full divide-y divide-[#2d2d2d] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        <div
          className={`relative flex min-h-0 min-w-0 flex-col p-5 sm:p-6 lg:min-h-[288px] ${reversePreview ? "lg:order-2" : "lg:order-1"}`}
        >
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <h3 className="font-sans text-lg font-semibold tracking-tight text-[#ececec] sm:text-xl">{project.name}</h3>
            {st ? <span className={statusPillClass(project.status)}>{st}</span> : null}
            <span className="font-mono text-[9px] tabular-nums text-[#5f6674] sm:text-[10px]">{project.year}</span>
          </div>
          {project.role ? (
            <p className="mt-1 font-mono text-[10px] text-[#6b7288] sm:text-[11px]">{project.role}</p>
          ) : null}

          <p className="mt-2 line-clamp-2 text-[12px] leading-snug text-[#aeb6c2] sm:text-[13px]">{project.shortDescription}</p>

          {highlights.length ? (
            <ul className="mt-3 space-y-1.5 border-l border-cyan-400/18 pl-2.5">
              {highlights.map((h) => (
                <li key={h} className="text-[11px] leading-snug text-[#c8ced6] sm:text-[12px]">
                  {h}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-3 flex flex-wrap gap-1">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded border border-white/[0.07] bg-white/[0.035] px-1.5 py-0.5 font-mono text-[9px] text-[#c4cad3] sm:text-[10px]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-3 rounded border border-white/[0.05] bg-[#1a1a1c]/60 px-2.5 py-1.5 font-mono text-[9px] leading-relaxed opacity-[0.42] transition-opacity duration-300 group-hover/fp:opacity-[0.88] sm:text-[10px]">
            <span className="text-[#c586c0]">const</span> <span className="text-[#4fc1ff]">project</span>
            <span className="text-[#d4d4d4]"> = {"{"}</span> <span className="text-[#9cdcfe]">name</span>
            <span className="text-[#d4d4d4]">: </span>
            <span className="text-[#ce9178]">&quot;{project.name}&quot;</span>
            <span className="text-[#d4d4d4]">, </span>
            <span className="text-[#9cdcfe]">stack</span>
            <span className="text-[#d4d4d4]">: [</span>
            <span className="text-[#ce9178]">{stackSnippet}</span>
            <span className="text-[#d4d4d4]">] {"}"}</span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-1 font-mono text-[10px] sm:text-[11px]">
            {ctaParts.length ? (
              ctaParts.map((part, i) => (
                <span key={part.key} className="inline-flex items-center gap-x-1">
                  {i > 0 ? <span className={ctaMutedClass}>·</span> : null}
                  {part.node}
                </span>
              ))
            ) : (
              <Link href="/contact" className={ctaLinkClass}>
                Request details
              </Link>
            )}
          </div>
        </div>

        <div
          className={`flex min-w-0 flex-col bg-[#141416] p-3 sm:p-4 lg:min-h-[288px] ${reversePreview ? "lg:order-1" : "lg:order-2"}`}
        >
          <ProjectPreviewMock name={project.name} tone={tone} />
        </div>
      </div>
    </motion.article>
  );
}
