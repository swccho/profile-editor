import type { ReactNode } from "react";

// `min-h-0` lets the nested readme scroller shrink inside the grid `1fr` row instead of overflowing.
export function EditorWindow({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full min-h-0 min-w-0 w-full max-w-full flex-col overflow-hidden bg-surface-2">
      <div className="flex min-h-0 min-w-0 max-w-full flex-1 flex-col">{children}</div>
    </div>
  );
}

