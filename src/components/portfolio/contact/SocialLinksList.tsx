import type { ContactSocial } from "@/data/contact";
import { editorReadmeLinkRow } from "@/lib/editorReadme";

export function SocialLinksList({ socials }: { socials: ContactSocial[] }) {
  if (!socials.length) return null;

  return (
    <ul className="mt-2 space-y-2">
      {socials.map((s) => (
        <li key={s.id}>
          <a className={editorReadmeLinkRow} href={s.url} rel="noreferrer" target="_blank">
            {s.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

