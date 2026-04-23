// Home route: full editor-workspace experience (`HomeEditorView`); structured copy in `homeWorkspace`.
import type { Metadata } from "next";

import { homeWorkspace } from "@/data/home";
import { site } from "@/data/site";
import { HomeEditorView } from "@/components/portfolio/home/HomeEditorView.client";
import { ReadmeDoc } from "@/components/portfolio/ui/readme";

export const metadata: Metadata = {
  title: { absolute: site.homeTitle },
  description: site.defaultDescription,
  alternates: {
    canonical: new URL("/", site.siteUrl),
  },
};

export default function HomePage() {
  return (
    <main className="box-border flex min-h-0 min-w-0 w-full flex-1 flex-col">
      <ReadmeDoc variant="fullWidth">
        <HomeEditorView data={homeWorkspace} />
      </ReadmeDoc>
    </main>
  );
}
