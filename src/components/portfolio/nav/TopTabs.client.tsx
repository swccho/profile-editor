"use client";

import { startTransition, useEffect, useRef, useState } from "react";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { navItems } from "@/data/navigation";

const tabBarBg = "bg-[#252526]";
const editorBg = "bg-[#1e1e1e]";
const tabActiveTop = "border-t-2 border-[#007acc]";
const tabLabelActive = "italic text-[#dcdcaa]";
const tabLabelInactive = "text-[#969696]";

function TabIcon({
  name,
  active,
  size = "md",
}: {
  name: (typeof navItems)[number]["icon"];
  active: boolean;
  size?: "sm" | "md";
}) {
  const iconSize = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";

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
          className={`${iconSize} ${baseClass}`}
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
          className={`${iconSize} ${baseClass}`}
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
          className={`${iconSize} ${baseClass}`}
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
          className={`${iconSize} ${baseClass}`}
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
          className={`${iconSize} ${baseClass}`}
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
          className={`${iconSize} ${baseClass}`}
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

function TabBreadcrumb({ item }: { item: (typeof navItems)[number] }) {
  const segs = item.breadcrumb;
  const last = segs.length - 1;

  return (
    <div
      className={`flex min-w-0 flex-wrap items-center border-t border-[#2b2b2b] px-3 py-1.5 text-[12px] leading-5 ${editorBg} text-[#969696]`}
      aria-label="Breadcrumb"
    >
      {segs.map((seg, i) => (
        <span key={`${seg}-${i}`} className="inline-flex min-w-0 max-w-full items-center">
          {i > 0 ? (
            <span className="shrink-0 px-1.5 text-[#6e6e6e]" aria-hidden="true">
              ›
            </span>
          ) : null}
          {i === last ? (
            <span className="inline-flex min-w-0 max-w-full items-center gap-1.5 text-[#cccccc]">
              <TabIcon name={item.icon} active={true} size="sm" />
              <span className="min-w-0 truncate font-mono">{seg}</span>
            </span>
          ) : (
            <span className="min-w-0 break-all font-mono">{seg}</span>
          )}
        </span>
      ))}
    </div>
  );
}

export function TopTabs() {
  const pathname = usePathname();
  const router = useRouter();
  const scrollerRef = useRef<HTMLElement | null>(null);
  const [overflow, setOverflow] = useState({ left: false, right: false });
  const [openIds, setOpenIds] = useState<string[]>(() => ["home"]);
  const pendingNavigateHrefRef = useRef<string | null>(null);

  const currentItem =
    navItems.find((i) => i.href === pathname) ?? navItems.find((i) => i.id === "home")!;

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const update = () => {
      const maxScrollLeft = el.scrollWidth - el.clientWidth;
      setOverflow({
        left: el.scrollLeft > 2,
        right: el.scrollLeft < maxScrollLeft - 2,
      });
    };

    update();
    el.addEventListener("scroll", update, { passive: true });

    const ro = new ResizeObserver(update);
    ro.observe(el);

    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    const current = navItems.find((i) => i.href === pathname);
    if (!current) return;
    startTransition(() => {
      setOpenIds((prev) =>
        prev.includes(current.id) ? prev : [...prev, current.id]
      );
    });
  }, [pathname]);

  useEffect(() => {
    const href = pendingNavigateHrefRef.current;
    if (!href) return;
    pendingNavigateHrefRef.current = null;
    router.push(href);
  }, [router, openIds]);

  const openItems = openIds
    .map((id) => navItems.find((i) => i.id === id))
    .filter((item): item is (typeof navItems)[number] => item !== undefined);

  return (
    <div className={`flex min-w-0 flex-col ${tabBarBg}`}>
      <div className="relative min-w-0">
        {overflow.left ? (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 top-0 z-10 h-10 w-8 bg-gradient-to-r from-[#252526] to-transparent`}
          />
        ) : null}
        {overflow.right ? (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute right-0 top-0 z-10 h-10 w-10 bg-gradient-to-l from-[#252526] to-transparent`}
          />
        ) : null}

        <nav
          ref={scrollerRef}
          aria-label="Tabs"
          className="flex min-h-10 items-end gap-0.5 overflow-x-auto px-2 pt-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {openItems.map((item) => {
            const active = pathname === item.href;
            return (
              <div
                key={item.id}
                className={[
                  "relative flex min-h-10 shrink-0 items-center gap-1 rounded-t-md border border-transparent",
                  active
                    ? `${editorBg} ${tabActiveTop} -mb-px border-x border-t border-[#2b2b2b] border-b-transparent`
                    : "mb-0 border-transparent hover:bg-white/[0.06]",
                ].join(" ")}
              >
                <Link
                  href={item.href}
                  className="group flex min-h-10 min-w-0 items-center gap-2 py-1.5 pl-2.5 pr-0.5"
                >
                  <TabIcon name={item.icon} active={active} />
                  <span
                    className={[
                      "max-w-[min(9.5rem,calc(100vw-8rem))] truncate font-mono text-[13px] tracking-tight",
                      active ? tabLabelActive : tabLabelInactive,
                    ].join(" ")}
                  >
                    {item.fileLabel}
                  </span>
                  {active ? (
                    <span
                      className="font-mono text-[11px] font-medium text-[#cca700] not-italic"
                      aria-hidden="true"
                      title="Decorative tab chrome"
                    >
                      M
                    </span>
                  ) : null}
                </Link>

                <button
                  type="button"
                  aria-label={`Close ${item.label} tab`}
                  className={[
                    "mr-1 inline-flex size-9 min-h-9 min-w-9 shrink-0 items-center justify-center rounded p-0 text-[#8c8c8c] transition-colors",
                    "hover:bg-white/[0.08] hover:text-[#cccccc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007acc]/40",
                  ].join(" ")}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    if (active) {
                      const idx = openIds.indexOf(item.id);
                      const fallbackId =
                        openIds[idx - 1] ??
                        openIds[idx + 1] ??
                        navItems[0]?.id ??
                        "home";
                      const fallback =
                        navItems.find((i) => i.id === fallbackId) ??
                        navItems.find((i) => i.id === "home") ??
                        null;
                      pendingNavigateHrefRef.current = fallback?.href ?? "/";
                    }

                    setOpenIds((prev) => {
                      const next = prev.filter((id) => id !== item.id);
                      if (next.length === 0) return ["home"];
                      return next;
                    });
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="flex h-full w-full items-center justify-center pb-px text-[16px] font-light leading-none"
                  >
                    ×
                  </span>
                </button>
              </div>
            );
          })}
        </nav>
      </div>

      <TabBreadcrumb item={currentItem} />
    </div>
  );
}
