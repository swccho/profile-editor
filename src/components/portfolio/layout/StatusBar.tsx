import { site } from "@/data/site";

export function StatusBar() {
  return (
    <div className="flex min-h-8 items-center justify-between gap-2 border-t border-border-subtle bg-surface-2 px-3 py-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] text-[12px] leading-4 text-text-muted">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-accent-cyan/80" />
        <span className="min-w-0 truncate font-mono">{site.siteName}</span>
      </div>
      <div className="hidden shrink-0 items-center gap-3 sm:flex">
        <span className="font-mono">SSG</span>
        <span className="font-mono">Next.js</span>
      </div>
    </div>
  );
}
