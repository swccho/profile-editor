// Experience route: git-log style career timeline (`ExperienceEditorView`).
import type { Metadata } from "next";

import { ExperienceEditorView } from "@/components/portfolio/experience/ExperienceEditorView.client";
import { experiencePageIntro } from "@/data/experience";
import { site } from "@/data/site";
import { ReadmeDoc } from "@/components/portfolio/ui/readme";

export const metadata: Metadata = {
  title: "Experience",
  description: experiencePageIntro,
  alternates: {
    canonical: new URL("/experience", site.siteUrl),
  },
};

export default function ExperiencePage() {
  return (
    <main className="box-border flex min-h-0 min-w-0 w-full flex-1 flex-col">
      <ReadmeDoc variant="fullWidth">
        <ExperienceEditorView />
      </ReadmeDoc>
    </main>
  );
}
