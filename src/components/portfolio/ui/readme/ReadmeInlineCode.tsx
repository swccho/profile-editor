import type { ReactNode } from "react";

export function ReadmeInlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded border border-[#3c3c3c] bg-[#2d2d2d] px-1.5 py-0.5 text-[0.9em] font-mono text-[#ce9178]">
      {children}
    </code>
  );
}
