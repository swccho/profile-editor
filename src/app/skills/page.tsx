// Skills route: editor-style `skills.tsx` workspace + compact inventory (`SkillsEditorView`).
import type { Metadata } from "next";

import { SkillsEditorView } from "@/components/portfolio/skills/SkillsEditorView.client";
import { skillsPageIntro } from "@/data/skills";
import { site } from "@/data/site";
import { ReadmeDoc } from "@/components/portfolio/ui/readme";

export const metadata: Metadata = {
  title: "Skills",
  description: skillsPageIntro,
  alternates: {
    canonical: new URL("/skills", site.siteUrl),
  },
};

export default function SkillsPage() {
  return (
    <main className="box-border flex min-h-0 min-w-0 w-full flex-1 flex-col">
      <ReadmeDoc variant="fullWidth">
        <SkillsEditorView />
      </ReadmeDoc>
    </main>
  );
}
