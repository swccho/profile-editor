"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useRef } from "react";

import type { HomeWorkspace } from "@/data/home";
import { ProfilePortrait } from "@/components/portfolio/sections/ProfilePortrait";

export function HomeProfileCard({
  card,
  portrait,
  badges,
  embedded = true,
}: {
  card: HomeWorkspace["card"];
  portrait: HomeWorkspace["portrait"];
  badges: HomeWorkspace["stackBadges"];
  /** When true, omit floating halo so the column reads as part of the editor panel. */
  embedded?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(50);
  const my = useMotionValue(32);
  const shine = useMotionTemplate`radial-gradient(380px circle at ${mx}% ${my}%, rgba(255,255,255,0.09), transparent 52%)`;

  return (
    <div
      ref={ref}
      className={embedded ? "relative flex min-h-0 flex-1 flex-col" : "relative mx-auto w-full max-w-sm"}
      onPointerMove={(e) => {
        if (!ref.current || !embedded) return;
        const r = ref.current.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
      onPointerLeave={() => {
        mx.set(50);
        my.set(32);
      }}
    >
      {!embedded ? (
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-cyan-400/15 via-white/[0.05] to-violet-400/12 opacity-90 blur-xl"
        />
      ) : null}

      <motion.div
        whileHover={
          embedded
            ? { scale: 1.005, rotate: 0.2, transition: { type: "spring", stiffness: 480, damping: 30 } }
            : { scale: 1.008, transition: { type: "spring", stiffness: 400, damping: 28 } }
        }
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className={[
          "relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/[0.065] bg-gradient-to-b from-white/[0.055] via-[#18181b] to-[#121214] shadow-[inset_0_1px_0_rgba(255,255,255,0.055)] backdrop-blur-sm duration-300",
          embedded
            ? "p-3.5 sm:p-4 hover:border-cyan-400/[0.17] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.065),0_0_0_1px_rgba(34,211,238,0.08),0_16px_42px_-22px_rgba(34,211,238,0.11)]"
            : "p-5 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.75)] sm:p-6",
        ].join(" ")}
      >
        {embedded ? (
          <motion.div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.72]" style={{ backgroundImage: shine }} />
        ) : null}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-cyan-400/[0.06] to-transparent ${embedded ? "h-14 sm:h-[4.25rem]" : "h-28"}`}
        />

        <div
          className={`relative flex flex-col items-center sm:flex-row sm:items-start lg:flex-col lg:items-center ${embedded ? "gap-3 sm:gap-3.5" : "gap-5"}`}
        >
          <ProfilePortrait src={portrait.src} alt={portrait.alt} variant="card" priority />
          <div
            className={`min-w-0 flex-1 text-center sm:text-left lg:text-center ${embedded ? "space-y-2 sm:space-y-2.5" : "space-y-3.5"}`}
          >
            <div
              className={`flex flex-col items-center sm:flex-row sm:flex-wrap sm:items-center sm:justify-start lg:flex-col lg:items-center ${embedded ? "gap-1.5 sm:gap-2" : "gap-2 sm:gap-3"}`}
            >
              {card.openToWork ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300/95">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/50 opacity-50" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.65)]" />
                  </span>
                  {card.openToWorkLabel}
                </span>
              ) : null}
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#5c8cbd]">Profile</p>
            </div>
            <h2
              className={`font-sans font-semibold tracking-tight text-[#f4f4f4] ${embedded ? "text-base sm:text-lg" : "text-xl"}`}
            >
              {card.greeting}
            </h2>
            <p
              className={`break-words ${embedded ? "text-[12px] leading-relaxed text-[#a8aeb6] sm:text-[13px] sm:leading-relaxed" : "text-[13px] leading-relaxed text-[#aeaeae]"}`}
            >
              {card.lead}
            </p>
            <div className="flex flex-wrap justify-center gap-1.5 sm:justify-start lg:justify-center">
              {badges.map((b) => (
                <span
                  key={b.id}
                  className="rounded-md border border-white/[0.085] bg-black/32 px-2 py-0.5 font-mono text-[11px] text-[#cbcfd4] transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-px hover:border-cyan-400/28 hover:shadow-[0_6px_18px_-10px_rgba(34,211,238,0.14)]"
                >
                  {b.label}
                </span>
              ))}
            </div>
            <div
              className={[
                "border-t border-white/[0.06] font-mono text-[11px] leading-relaxed",
                embedded ? "space-y-1 pt-2.5 sm:space-y-1.5 sm:pt-3" : "space-y-2 pt-4",
              ].join(" ")}
            >
              <p className="text-[#757575]">{card.locationLine}</p>
              <p className="text-[#b4b4b4]">{card.availability}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
