"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

import type { HomeCodeLine, HomeCodeTokenKind } from "@/data/home";
import { projects, type Project, type ProjectStatus } from "@/data/projects";
import { projectsMainLines } from "@/data/projectsWorkspace";

import { FeaturedProjectCard } from "@/components/portfolio/projects/FeaturedProjectCard.client";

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

function compactStatusLabel(s?: ProjectStatus): string | null {
  if (!s) return null;
  const m: Record<ProjectStatus, string> = {
    production: "Prod",
    mvp: "MVP",
    in_progress: "WIP",
  };
  return m[s];
}

function CompactProjectCard({ project }: { project: Project }) {
  const st = compactStatusLabel(project.status);
  const ctaRow =
    project.liveUrl || project.githubUrl || project.caseStudyUrl ? (
      <div className="mt-2.5 flex flex-wrap items-center gap-x-1 border-t border-white/[0.04] pt-2 font-mono text-[10px]">
        {project.liveUrl ? (
          <>
            <Link href={project.liveUrl} target="_blank" rel="noreferrer" className="text-cyan-300/85 hover:text-cyan-200">
              View
            </Link>
            {(project.githubUrl || project.caseStudyUrl) && <span className="text-[#4b5260]">·</span>}
          </>
        ) : null}
        {project.githubUrl ? (
          <>
            <Link href={project.githubUrl} target="_blank" rel="noreferrer" className="text-[#aeb6c0] hover:text-[#e4e4e7]">
              GitHub
            </Link>
            {project.caseStudyUrl ? <span className="text-[#4b5260]">·</span> : null}
          </>
        ) : null}
        {project.caseStudyUrl ? (
          <Link href={project.caseStudyUrl} target="_blank" rel="noreferrer" className="text-[#aeb6c0] hover:text-[#e4e4e7]">
            Case study
          </Link>
        ) : null}
      </div>
    ) : (
      <div className="mt-2.5 border-t border-white/[0.04] pt-2 font-mono text-[10px]">
        <Link href="/contact" className="text-cyan-300/80 hover:text-cyan-200">
          Request details
        </Link>
      </div>
    );

  return (
    <motion.article
      whileHover={{ y: -2, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 480, damping: 32 }}
      className="group/cp flex min-w-0 max-w-full flex-col rounded-lg border border-white/[0.06] bg-[#1e1e1e]/55 p-3 shadow-sm transition-[border-color,box-shadow,background-color] duration-300 hover:border-cyan-400/22 hover:bg-[#222224]/90 hover:shadow-[0_12px_36px_-14px_rgba(0,0,0,0.55),0_0_28px_-12px_rgba(34,211,238,0.12)] sm:p-3.5"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="min-w-0 font-sans text-[14px] font-semibold tracking-tight text-[#e4e4e7]">{project.name}</h3>
        <div className="flex shrink-0 items-center gap-1.5">
          {st ? (
            <span className="rounded border border-white/[0.08] px-1.5 py-0.5 font-mono text-[8px] font-medium uppercase tracking-wide text-[#8b9199]">
              {st}
            </span>
          ) : null}
          <span className="font-mono text-[10px] tabular-nums text-[#5f6674]">{project.year}</span>
        </div>
      </div>
      <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-[#9ca3af] sm:text-[12px]">{project.shortDescription}</p>
      <div className="mt-2.5 flex flex-wrap gap-1">
        {project.technologies.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="rounded border border-white/[0.06] bg-black/20 px-1.5 py-0.5 font-mono text-[9px] text-[#b8bec8] sm:text-[10px]"
          >
            {tech}
          </span>
        ))}
      </div>
      {ctaRow}
    </motion.article>
  );
}

export function ProjectsEditorView() {
  const featured = useMemo(() => projects.filter((p) => p.featured), []);
  const rest = useMemo(() => projects.filter((p) => !p.featured), []);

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
            className="group/proj min-h-0 overflow-hidden rounded-xl border border-[#353535] bg-[#252526] shadow-[inset_0_1px_0_rgba(255,255,255,0.045),0_28px_56px_-26px_rgba(0,0,0,0.58)] transition-[border-color,box-shadow] duration-300 hover:border-white/[0.08] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_0_32px_-14px_rgba(34,211,238,0.06)]"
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
                <span className="truncate font-mono text-[12px] text-[#cccccc]">projects.tsx</span>
              </div>
              <span className="shrink-0 rounded border border-[#3d3d3d] bg-[#1b1b1b] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-[#858585]">
                read-only
              </span>
            </div>

            <div className={`min-w-0 overflow-x-auto bg-[#1e1e1e] ${workspacePadBalanced}`}>
              {projectsMainLines.map((line, i) => (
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

          {featured.length ? (
            <section aria-labelledby="projects-featured-heading" className="space-y-4">
              <h2
                id="projects-featured-heading"
                className="font-mono text-[8px] font-medium uppercase tracking-[0.2em] text-[#4e5561] sm:text-[9px]"
              >
                // featured.workspace
              </h2>
              <div className="flex flex-col gap-6">
                {featured.map((project, i) => (
                  <FeaturedProjectCard key={project.id} project={project} index={i} />
                ))}
              </div>
            </section>
          ) : null}

          <section aria-labelledby="projects-all-heading" className="space-y-3.5">
            <h2
              id="projects-all-heading"
              className="font-mono text-[8px] font-medium uppercase tracking-[0.2em] text-[#4e5561] sm:text-[9px]"
            >
              {featured.length ? "// all.projects" : "// projects.inventory"}
            </h2>
            <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-4">
              {(featured.length ? rest : projects).map((project) => (
                <CompactProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
