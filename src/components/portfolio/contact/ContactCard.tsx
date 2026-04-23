import { contact } from "@/data/contact";
import { editorReadmeBody, editorReadmeLinkRow, editorReadmeMuted } from "@/lib/editorReadme";
import { SocialLinksList } from "@/components/portfolio/contact/SocialLinksList";
import { Surface } from "@/components/portfolio/ui/Surface";

export function ContactCard({
  showTitle = true,
  showIntro = true,
}: {
  showTitle?: boolean;
  showIntro?: boolean;
}) {
  return (
    <Surface className="p-4">
      <div className="min-w-0">
        {showTitle ? (
          <h2 className="font-sans text-lg font-semibold tracking-tight text-[#569cd6]">Contact</h2>
        ) : null}
        {showIntro && contact.intro ? (
          <p className={`mt-1 ${editorReadmeBody}`}>{contact.intro}</p>
        ) : null}

        <div className="mt-4 space-y-3">
          <section>
            <h3 className={editorReadmeMuted}>Email</h3>
            <a className={`mt-1 inline-block ${editorReadmeLinkRow}`} href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </section>

          {contact.phone ? (
            <section>
              <h3 className={editorReadmeMuted}>Phone</h3>
              <a
                className={`mt-1 inline-block ${editorReadmeLinkRow}`}
                href={`tel:${contact.phone.replace(/\s+/g, "")}`}
              >
                {contact.phone}
              </a>
            </section>
          ) : null}

          {contact.location ? (
            <section>
              <h3 className={editorReadmeMuted}>Location</h3>
              <p className={`mt-1 ${editorReadmeBody}`}>{contact.location}</p>
            </section>
          ) : null}

          {contact.availability ? (
            <section>
              <h3 className={editorReadmeMuted}>Availability</h3>
              <p className={`mt-1 ${editorReadmeBody}`}>{contact.availability}</p>
            </section>
          ) : null}

          <section>
            <h3 className={editorReadmeMuted}>Social</h3>
            <SocialLinksList socials={contact.socials} />
          </section>
        </div>
      </div>
    </Surface>
  );
}
