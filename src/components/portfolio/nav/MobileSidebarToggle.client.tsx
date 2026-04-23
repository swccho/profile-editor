"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { SidebarNav } from "@/components/portfolio/nav/SidebarNav.client";

export function MobileSidebarToggle() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);

  const focusableSelector = useMemo(
    () =>
      [
        "a[href]",
        "button:not([disabled])",
        "input:not([disabled])",
        "select:not([disabled])",
        "textarea:not([disabled])",
        "[tabindex]:not([tabindex='-1'])",
      ].join(","),
    []
  );

  useEffect(() => {
    if (!open) return;

    const previousActive = document.activeElement as HTMLElement | null;
    const toggleEl = toggleRef.current;

    queueMicrotask(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }

      if (e.key !== "Tab") return;

      const drawer = drawerRef.current;
      if (!drawer) return;

      const focusables = Array.from(
        drawer.querySelectorAll<HTMLElement>(focusableSelector)
      ).filter((el) => !el.hasAttribute("disabled"));

      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (e.shiftKey) {
        if (active === first || !drawer.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      queueMicrotask(() => {
        if (toggleEl) {
          toggleEl.focus();
          return;
        }
        previousActive?.focus?.();
      });
    };
  }, [open, focusableSelector]);

  return (
    <>
      <button
        type="button"
        ref={toggleRef}
        className="inline-flex h-10 min-h-[2.75rem] w-10 min-w-[2.75rem] shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-white/5 text-text-secondary hover:bg-white/10 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/30 md:hidden"
        aria-label="Open explorer"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span aria-hidden="true" className="font-mono text-sm">
          ≡
        </span>
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Explorer"
          className="fixed inset-0 z-50 md:hidden"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Close explorer"
            onClick={() => setOpen(false)}
          />
          <aside
            ref={drawerRef}
            className="absolute left-0 top-0 flex h-[100dvh] max-h-[100dvh] w-[min(320px,min(84vw,100vw-1rem))] flex-col border-r border-border bg-background pt-[env(safe-area-inset-top)]"
          >
            <div className="flex h-11 shrink-0 items-center justify-between border-b border-border-subtle px-3">
              <span className="min-w-0 truncate text-sm font-mono text-text-secondary">Explorer</span>
              <button
                type="button"
                ref={closeButtonRef}
                className="inline-flex h-10 min-h-[2.75rem] w-10 min-w-[2.75rem] shrink-0 items-center justify-center rounded-lg text-text-secondary hover:bg-white/5 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/30"
                aria-label="Close explorer"
                onClick={() => setOpen(false)}
              >
                <span aria-hidden="true" className="font-mono text-lg leading-none">
                  ×
                </span>
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)]">
              <SidebarNav onNavigate={() => setOpen(false)} />
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}

