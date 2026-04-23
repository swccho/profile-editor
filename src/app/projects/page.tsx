// Projects route: editor-style explorer (`ProjectsEditorView`) + featured / compact inventory.
import type { Metadata } from "next";

import { ProjectsEditorView } from "@/components/portfolio/projects/ProjectsEditorView.client";
import { projectsPageIntro } from "@/data/projects";
import { site } from "@/data/site";
import { ReadmeDoc } from "@/components/portfolio/ui/readme";

export const metadata: Metadata = {
  title: "Projects",
  description: projectsPageIntro,
  alternates: {
    canonical: new URL("/projects", site.siteUrl),
  },
};

export default function ProjectsPage() {
  return (
    <main className="box-border flex min-h-0 min-w-0 w-full flex-1 flex-col">
      <ReadmeDoc variant="fullWidth">
        <ProjectsEditorView />
      </ReadmeDoc>
    </main>
  );
}
