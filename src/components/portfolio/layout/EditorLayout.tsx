import type { ReactNode } from "react";

import { EditorWindow } from "@/components/portfolio/layout/EditorWindow";
import { StatusBar } from "@/components/portfolio/layout/StatusBar";
import { MobileSidebarToggle } from "@/components/portfolio/nav/MobileSidebarToggle.client";
import { SidebarNav } from "@/components/portfolio/nav/SidebarNav.client";
import { TopTabs } from "@/components/portfolio/nav/TopTabs.client";

export function EditorLayout({ children }: { children: ReactNode }) {
  return (
    <div className="h-full min-w-0 bg-background text-text-primary">
      <div className="grid h-full min-h-0 min-w-0 grid-rows-[auto_1fr_auto] md:grid-cols-[248px_1fr] md:grid-rows-[auto_1fr_auto] lg:grid-cols-[264px_1fr]">
        <aside className="hidden md:block md:row-span-3 border-r border-border-subtle bg-surface-2">
          <SidebarNav />
        </aside>

        <header className="min-w-0 border-b border-[#2b2b2b] bg-[#252526] md:col-start-2">
          <div className="flex min-w-0 items-center gap-2 border-b border-[#2b2b2b] bg-[#252526] px-3 py-2.5 pt-[max(0.5rem,env(safe-area-inset-top))] md:hidden">
            <MobileSidebarToggle />
            <span className="min-w-0 truncate text-sm font-mono text-[#969696]">Editor</span>
          </div>
          <TopTabs />
        </header>

        <div className="min-h-0 md:col-start-2">
          <EditorWindow>{children}</EditorWindow>
        </div>

        <footer className="md:col-span-2">
          <StatusBar />
        </footer>
      </div>
    </div>
  );
}

