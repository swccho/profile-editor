"use client";

import { Fragment, useMemo, useState } from "react";
import { motion } from "framer-motion";

import type { HomeCodeLine, HomeCodeTokenKind } from "@/data/home";
import { contact } from "@/data/contact";
import { site } from "@/data/site";
import { contactMainLines } from "@/data/contactWorkspace";
import { ContactForm } from "@/components/portfolio/contact/ContactForm.client";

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

type ChannelRow = { prefix: string; value: string; href?: string };

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(contact.email);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        } catch {
          /* clipboard may be denied */
        }
      }}
      className="shrink-0 rounded border border-white/[0.12] bg-white/[0.04] px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wide text-[#9cdcfe]/90 transition-[border-color,background-color,color] duration-200 hover:border-cyan-400/35 hover:bg-cyan-500/10 hover:text-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/35"
      aria-label="Copy email address"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function NextStepTerminal({
  title,
  entries,
}: {
  title: string;
  entries: readonly { command: string; outcome: string }[];
}) {
  return (
    <div
      className={`border-t border-white/[0.028] bg-gradient-to-b from-[#121216]/95 to-[#0a0a0c] py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.015)] sm:py-3.5 ${workspacePadBalanced}`}
    >
      <p className="mb-3 pl-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#5f6674] sm:text-[10px]">
        {title}
      </p>
      <ul className="flex flex-col gap-6 pl-1.5 font-mono text-[11px] leading-snug text-[#d2d6de] sm:gap-7 sm:text-[12px]">
        {entries.map((entry) => (
          <li key={entry.command} className="min-w-0">
            <div className="flex min-w-0 gap-2.5">
              <span className="shrink-0 select-none text-[#569cd6]/90" aria-hidden>
                {">"}
              </span>
              <span className="min-w-0 text-[#9cdcfe]/90">{entry.command}</span>
            </div>
            <div className="mt-1 flex items-baseline gap-2 pl-5 sm:pl-6">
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

export function ContactEditorView() {
  const channelRows = useMemo((): ChannelRow[] => {
    const rows: ChannelRow[] = [
      { prefix: "email", value: contact.email, href: `mailto:${contact.email}` },
    ];
    if (contact.phone) {
      rows.push({
        prefix: "phone",
        value: contact.phone,
        href: `tel:${contact.phone.replace(/\s+/g, "")}`,
      });
    }
    if (contact.location) {
      rows.push({ prefix: "location", value: contact.location });
    }
    return rows;
  }, []);

  return (
    <div className="relative flex min-h-full min-w-0 max-w-full flex-1 flex-col">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_85%_60%_at_50%_10%,rgba(34,211,238,0.07),transparent_52%),radial-gradient(ellipse_60%_45%_at_92%_18%,rgba(167,139,250,0.06),transparent_48%),radial-gradient(ellipse_125%_95%_at_50%_48%,transparent_38%,rgba(0,0,0,0.62)_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.26] mix-blend-soft-light"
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
          className="relative z-0 flex min-h-0 flex-col gap-6 sm:gap-7"
        >
          <h1 className="sr-only">Contact — {site.author.name}</h1>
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
                <span className="truncate font-mono text-[12px] text-[#cccccc]">{contact.editorFileLabel}</span>
              </div>
              <span className="shrink-0 rounded border border-[#3d3d3d] bg-[#1b1b1b] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-[#858585]">
                read-only
              </span>
            </div>

            <div className={`min-w-0 overflow-x-auto bg-[#1e1e1e] ${workspacePadBalanced}`}>
              {contactMainLines.map((line, i) => (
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

          <motion.div
            initial={{ opacity: 0.94, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04, duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="grid min-w-0 max-w-full gap-6 lg:grid-cols-2 lg:items-start lg:gap-8"
          >
            <div className="min-w-0 space-y-4">
              <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#1a1a1c]/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition-[border-color,box-shadow] duration-300 hover:border-white/[0.1] hover:shadow-[0_0_28px_-18px_rgba(34,211,238,0.06)]">
                <div className={`border-b border-white/[0.06] py-2 ${workspacePad}`}>
                  <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#5f6674] sm:text-[10px]">
                    {contact.labelChannels}
                  </p>
                </div>
                <div className={`py-3.5 ${workspacePadBalanced}`}>
                  <ul className="flex flex-col gap-3 font-mono text-[11px] leading-[1.45] sm:text-[12px]">
                    {channelRows.map((row) => (
                      <li key={row.prefix} className="min-w-0">
                        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1.5 sm:gap-x-2.5">
                          <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:min-w-[12rem]">
                            <span className="shrink-0 select-none text-[#569cd6]/90" aria-hidden>
                              {">"}
                            </span>
                            <span className="shrink-0 text-[#9cdcfe]/85">{row.prefix}:</span>
                            {row.href ? (
                              <a
                                className="min-w-0 flex-1 break-all text-[#ce9178]/95 underline-offset-[3px] transition-colors hover:text-[#e4c09a] hover:underline"
                                href={row.href}
                              >
                                {row.value}
                              </a>
                            ) : (
                              <span className="min-w-0 flex-1 text-[#d2d6de]">{row.value}</span>
                            )}
                          </div>
                          {row.prefix === "email" ? <CopyEmailButton /> : null}
                        </div>
                      </li>
                    ))}
                    {contact.socials.length ? (
                      <li className="min-w-0">
                        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1.5">
                          <span className="shrink-0 select-none text-[#569cd6]/90" aria-hidden>
                            {">"}
                          </span>
                          <span className="shrink-0 text-[#9cdcfe]/85">links:</span>
                          <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                            {contact.socials.map((s, i) => (
                              <Fragment key={s.id}>
                                {i > 0 ? (
                                  <span className="select-none text-[#5f6674]" aria-hidden>
                                    ·
                                  </span>
                                ) : null}
                                <a
                                  className="text-[#4fc1ff]/90 underline-offset-[3px] transition-colors hover:text-[#7dd3fc] hover:underline"
                                  href={s.url}
                                  rel="noreferrer"
                                  target="_blank"
                                >
                                  {s.label}
                                </a>
                              </Fragment>
                            ))}
                          </span>
                        </div>
                      </li>
                    ) : null}
                  </ul>

                  {contact.trustSignals.length ? (
                    <ul className="mt-4 space-y-1.5 border-t border-white/[0.05] pt-3.5">
                      {contact.trustSignals.map((signal) => (
                        <li
                          key={signal}
                          className="font-mono text-[10px] leading-relaxed text-[#6a9955]/[0.72] sm:text-[11px]"
                        >
                          // {signal}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="min-w-0">
              <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#1e1e20]/72 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-[border-color,box-shadow,filter] duration-300 hover:border-cyan-400/22 hover:shadow-[0_0_28px_-20px_rgba(34,211,238,0.12)] sm:p-5">
                <p className="mb-4 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#5f6674] sm:mb-5 sm:text-[10px]">
                  {contact.labelCompose}
                </p>
                <ContactForm />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0.96 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.06, duration: 0.35 }}
            className="overflow-hidden rounded-xl border border-[#353535]/75 bg-[#252526]/98 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]"
          >
            <div className="border-l border-emerald-500/[0.05]">
              <NextStepTerminal title={contact.labelNextStep} entries={contact.nextStepLog} />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
