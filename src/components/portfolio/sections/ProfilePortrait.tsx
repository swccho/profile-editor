"use client";

// Local portrait via `next/image` for predictable layout (CLS) and LCP when `priority` is set on `/`.
// Client boundary so the same component can render from `SidebarNav.client` without crossing RSC import rules.
// Renders nothing when `src` is missing so routes stay clean until `public/` assets exist.

import Image from "next/image";

export type ProfilePortraitVariant = "hero" | "card" | "sidebar" | "contact";

const variantStyles: Record<ProfilePortraitVariant, { frame: string; sizes: string }> = {
  hero: {
    // Explicit widths (grid `auto` + `fill` needs a real box). Home-only: soft cyan/violet lift
    // on the editor surface—restrained glow, no heavy “card chrome.”
    frame:
      "group relative aspect-[3.5/5] w-[12rem] shrink-0 overflow-hidden rounded-2xl ring-1 ring-inset ring-white/[0.07] shadow-[0_0_0_1px_rgba(34,211,238,0.14),0_28px_70px_-22px_rgba(0,0,0,0.72),0_0_72px_-28px_rgba(167,139,250,0.12)] transition-[transform,box-shadow,ring-color] duration-300 ease-out hover:scale-[1.015] hover:shadow-[0_0_0_1px_rgba(34,211,238,0.28),0_32px_80px_-20px_rgba(0,0,0,0.65),0_0_88px_-26px_rgba(34,211,238,0.14)] hover:ring-cyan-400/25 sm:w-[13.5rem] lg:w-[15rem]",
    sizes: "(min-width: 1280px) 240px, (min-width: 1024px) 220px, (min-width: 640px) 216px, 192px",
  },
  card: {
    frame:
      "group relative aspect-[4/5] w-full max-w-[9.5rem] shrink-0 overflow-hidden rounded-lg ring-1 ring-inset ring-white/[0.08] shadow-[0_14px_36px_-12px_rgba(0,0,0,0.55),0_0_0_1px_rgba(34,211,238,0.12)] transition-[transform,box-shadow] duration-300 ease-out hover:shadow-[0_18px_44px_-12px_rgba(0,0,0,0.5),0_0_0_1px_rgba(34,211,238,0.22)] sm:max-w-[10.5rem]",
    sizes: "(min-width: 1280px) 168px, (min-width: 640px) 168px, 152px",
  },
  sidebar: {
    frame:
      "relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/10 shadow-[0_0_20px_rgba(59,130,246,0.12)]",
    sizes: "40px",
  },
  contact: {
    frame:
      "relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10 shadow-[0_0_24px_rgba(59,130,246,0.12)]",
    sizes: "56px",
  },
};

export function ProfilePortrait({
  src,
  alt,
  variant,
  priority = false,
}: {
  src?: string;
  alt: string;
  variant: ProfilePortraitVariant;
  priority?: boolean;
}) {
  if (!src) return null;

  const v = variantStyles[variant];
  const isSvg = src.endsWith(".svg");

  return (
    <div className={v.frame}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={v.sizes}
        unoptimized={isSvg}
        className="object-cover object-center transition-[filter,transform] duration-300 ease-out group-hover:brightness-[1.04] group-hover:contrast-[1.02]"
      />
    </div>
  );
}
