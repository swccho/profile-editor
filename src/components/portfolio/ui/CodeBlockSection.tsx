import type { ReactNode } from "react";

export function CodeBlockSection({
  title,
  language,
  children,
}: {
  title: string;
  language?: "bash" | "text";
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-lg border border-[#3c3c3c] bg-[#252526]">
      <div className="flex items-center justify-between gap-3 border-b border-[#3c3c3c] bg-[#2d2d2d] px-4 py-2.5">
        <h3 className="text-[13px] font-mono text-[#cccccc]">{title}</h3>
        {language ? (
          <span className="rounded border border-[#3c3c3c] bg-[#1e1e1e] px-2 py-0.5 text-[10px] font-mono uppercase tracking-wide text-[#858585]">
            {language}
          </span>
        ) : null}
      </div>
      <div className="bg-[#1e1e1e] px-4 py-4 font-mono text-[13px] text-[#d4d4d4]">{children}</div>
    </section>
  );
}

