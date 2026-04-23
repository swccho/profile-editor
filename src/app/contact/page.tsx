// Contact route: editor + terminal communication surface (mailto form; static-first).
import type { Metadata } from "next";

import { contact } from "@/data/contact";
import { site } from "@/data/site";
import { ContactEditorView } from "@/components/portfolio/contact/ContactEditorView.client";
import { ReadmeDoc } from "@/components/portfolio/ui/readme";

export const metadata: Metadata = {
  title: "Contact",
  description: contact.metaDescription,
  alternates: {
    canonical: new URL("/contact", site.siteUrl),
  },
};

export default function ContactPage() {
  return (
    <main className="box-border flex min-h-0 min-w-0 w-full flex-1 flex-col">
      <ReadmeDoc variant="fullWidth">
        <ContactEditorView />
      </ReadmeDoc>
    </main>
  );
}
