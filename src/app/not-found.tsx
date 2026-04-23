import type { Metadata } from "next";
import Link from "next/link";

import { site } from "@/data/site";
import { ReadmeDoc, ReadmeHeading, ReadmeProse } from "@/components/portfolio/ui/readme";

export const metadata: Metadata = {
  title: "Not Found",
  description: `The requested page could not be found on ${site.siteName}.`,
};

export default function NotFound() {
  return (
    <main className="box-border flex min-h-0 w-full min-w-0 max-w-full flex-1 flex-col">
      <ReadmeDoc>
        <header className="min-w-0 space-y-4">
          <ReadmeHeading level={1}>Not Found</ReadmeHeading>
          <ReadmeProse>
            <p>The page you’re looking for doesn’t exist.</p>
            <p className="mt-4">
              <Link
                href="/"
                className="inline-flex min-h-10 items-center rounded-md font-mono text-sm text-[#4fc1ff] underline decoration-[#4fc1ff]/40 underline-offset-4 transition-colors hover:text-cyan-200 hover:decoration-cyan-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/35"
              >
                Back to home
              </Link>
            </p>
          </ReadmeProse>
        </header>
      </ReadmeDoc>
    </main>
  );
}
