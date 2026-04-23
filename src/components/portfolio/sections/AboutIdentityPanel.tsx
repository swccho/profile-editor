// Identity surface for the About route: name, role, location, tagline, availability, CTAs.
import Link from "next/link";

import { about } from "@/data/about";
import { editorReadmeBody, editorReadmeMuted } from "@/lib/editorReadme";
import { Surface } from "@/components/portfolio/ui/Surface";

export function AboutIdentityPanel({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const Heading = headingAs;

  return (
    <Surface className="p-5">
      <div className="space-y-3">
        <p className={editorReadmeMuted}>{about.location}</p>
        <Heading className="text-3xl font-semibold tracking-tight text-text-primary">{about.name}</Heading>
        <p className={editorReadmeBody}>{about.role}</p>
        <p className={editorReadmeBody}>{about.tagline}</p>
        {about.availability ? (
          <p className={editorReadmeBody}>{about.availability}</p>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {about.resumeUrl ? (
          <Link
            href={about.resumeUrl}
            className="inline-flex items-center justify-center rounded-lg border border-border-subtle bg-white/5 px-3 py-2 text-sm text-text-primary hover:bg-white/10"
          >
            Resume
          </Link>
        ) : null}
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-lg border border-border-subtle bg-white/5 px-3 py-2 text-sm text-text-primary hover:bg-white/10"
        >
          Contact
        </Link>
      </div>
    </Surface>
  );
}
