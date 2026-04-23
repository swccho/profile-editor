// About route: code-first narrative inside the editor shell (`AboutEditorView`).
import type { Metadata } from "next";

import { AboutEditorView } from "@/components/portfolio/about/AboutEditorView.client";
import { about } from "@/data/about";
import { site } from "@/data/site";
import { ReadmeDoc } from "@/components/portfolio/ui/readme";

export const metadata: Metadata = {
  title: "About",
  description: about.intro,
  alternates: {
    canonical: new URL("/about", site.siteUrl),
  },
};

export default function AboutPage() {
  return (
    <main className="box-border flex min-h-0 min-w-0 w-full flex-1 flex-col">
      <ReadmeDoc variant="fullWidth">
        <AboutEditorView />
      </ReadmeDoc>
    </main>
  );
}
