import type { ReactNode } from "react";

type Level = 1 | 2 | 3;

// Section titles: sans (UI), VS Code keyword blue + rule; body copy stays `font-mono` in `ReadmeProse`.
const title = "font-sans font-semibold tracking-tight text-[#569cd6]";

/** Same visual as `<ReadmeHeading level={2} />` (e.g. home “Overview” label outside the heading tree). */
export const readmeSectionTitleH2Class = `${title} mt-0 border-b border-[#3c3c3c] pb-2 text-lg first:mt-0 sm:text-xl`;

const styles: Record<Level, string> = {
  1: `${title} border-b border-[#3c3c3c] pb-2 text-2xl sm:text-3xl`,
  2: readmeSectionTitleH2Class,
  3: "font-sans text-sm font-semibold tracking-tight text-[#9cdcfe] sm:text-base",
};

export function ReadmeHeading({
  level,
  children,
  className = "",
}: {
  level: Level;
  children: ReactNode;
  className?: string;
}) {
  const cls = `${styles[level]} ${className}`.trim();

  if (level === 1) return <h1 className={cls}>{children}</h1>;
  if (level === 2) return <h2 className={cls}>{children}</h2>;
  return <h3 className={cls}>{children}</h3>;
}
