import type { ReactNode } from "react";

// Fills the editor pane height from the layout grid (not 100vh) so scrolling isn’t clipped by chrome.
export function ReadmeDoc({
  children,
  /** Home workspace: use full editor width (no inset padding on the scroll container). */
  variant = "default",
}: {
  children: ReactNode;
  variant?: "default" | "fullWidth";
}) {
  const pad =
    variant === "fullWidth"
      ? "px-0 py-0 pb-3 sm:pb-4"
      : "px-4 py-4 pb-[20px] md:px-5 md:py-5 md:pb-[20px]";

  return (
    <article className="flex min-h-0 w-full min-w-0 max-w-full flex-1 flex-col border-y border-[#2b2b2b] bg-[#1e1e1e] text-[#d4d4d4]">
      <div
        className={`editor-scroll min-h-0 min-w-0 max-w-full flex-1 ${variant === "fullWidth" ? "overflow-x-auto overflow-y-auto" : "overflow-x-auto overflow-y-auto"} ${pad}`}
      >
        {variant === "fullWidth" ? (
          <div className="flex min-h-full min-w-0 max-w-full flex-1 flex-col">{children}</div>
        ) : (
          <div className="min-w-0 max-w-full space-y-8 break-words">{children}</div>
        )}
      </div>
    </article>
  );
}
