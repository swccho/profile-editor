"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { sidebarItems } from "@/data/navigation";
import { ui } from "@/data/ui";

function NavIcon({
  name,
  active,
}: {
  name: (typeof sidebarItems)[number]["icon"];
  active: boolean;
}) {
  const colorClass = (() => {
    switch (name) {
      case "home":
        return "text-accent-cyan";
      case "about":
        return "text-accent-violet";
      case "skills":
        return "text-emerald-400";
      case "projects":
        return "text-amber-400";
      case "experience":
        return "text-sky-400";
      case "contact":
        return "text-rose-400";
    }
  })();

  const baseClass = [
    colorClass,
    active ? "opacity-95" : "opacity-60 group-hover:opacity-90",
  ].join(" ");

  switch (name) {
    case "home":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`h-4 w-4 ${baseClass}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V21h14V9.5" />
        </svg>
      );
    case "about":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`h-4 w-4 ${baseClass}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 21a8 8 0 0 0-16 0" />
          <circle cx="12" cy="8" r="4" />
        </svg>
      );
    case "skills":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`h-4 w-4 ${baseClass}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2l1.6 4.2L18 8l-4.4 1.8L12 14l-1.6-4.2L6 8l4.4-1.8L12 2z" />
          <path d="M19 13l.9 2.3L22 16l-2.1.7L19 19l-.9-2.3L16 16l2.1-.7L19 13z" />
        </svg>
      );
    case "projects":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`h-4 w-4 ${baseClass}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 7h18" />
          <path d="M7 7l2-3h6l2 3" />
          <rect x="4" y="7" width="16" height="14" rx="2" />
        </svg>
      );
    case "experience":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`h-4 w-4 ${baseClass}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 6V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" />
          <rect x="4" y="6" width="16" height="15" rx="2" />
          <path d="M8 11h8" />
          <path d="M8 15h6" />
        </svg>
      );
    case "contact":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`h-4 w-4 ${baseClass}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 6h16v12H4z" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );
  }
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Explorer" className="editor-scroll h-full overflow-auto px-2 py-2">
      <div className="px-2 py-2 text-[12px] leading-4 tracking-wide text-text-muted">
        EXPLORER
      </div>
      <details open className="mt-1">
        <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-2 py-1.5 text-[12px] leading-4 tracking-wide text-text-secondary hover:bg-white/5">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="text-text-muted">
              ▾
            </span>
            <span className="font-mono">{ui.explorer.projectName}</span>
          </span>
        </summary>

        <ul className="mt-1 space-y-1 pl-3">
          {sidebarItems.map((item) => {
            const active = pathname === item.href;

            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={[
                    "group flex min-w-0 items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors",
                    active
                      ? "bg-white/6 text-text-primary"
                      : "text-text-secondary hover:bg-white/5 hover:text-text-primary",
                  ].join(" ")}
                >
                  <NavIcon name={item.icon} active={active} />
                  <span className="min-w-0 truncate font-mono">{item.fileLabel}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </details>
    </nav>
  );
}

