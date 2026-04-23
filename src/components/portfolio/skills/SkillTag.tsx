import type { SkillItem } from "@/data/skills";

export function SkillTag({
  skill,
  className = "",
  density = "default",
}: {
  skill: SkillItem;
  className?: string;
  density?: "default" | "compact";
}) {
  const size =
    density === "compact"
      ? "rounded-md border px-2 py-0.5 font-mono text-[11px] sm:text-[12px]"
      : "rounded-lg border px-2.5 py-1 text-sm font-mono text-[12px]";

  return (
    <span
      className={[
        "inline-flex items-center transition-[border-color,box-shadow,background-color] duration-200",
        size,
        skill.highlight
          ? "border-cyan-400/22 bg-cyan-400/[0.08] text-[#d4d4d4] group-hover/cat:border-cyan-400/42 group-hover/cat:shadow-[0_0_20px_-5px_rgba(34,211,238,0.32)] group-hover/scan:border-cyan-400/38 group-hover/scan:shadow-[0_0_18px_-5px_rgba(34,211,238,0.28)]"
          : "border-white/[0.06] bg-white/[0.04] text-[#cccccc] group-hover/cat:border-white/[0.12] group-hover/scan:border-white/[0.1]",
        className,
      ].join(" ")}
    >
      {skill.name}
    </span>
  );
}

