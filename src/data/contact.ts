// Contact channels and page copy. Email is the single source of truth for mailto + form “send” actions.

export type ContactSocial = {
  id: string;
  label: string;
  url: string;
};

export type ContactNextStep = {
  command: string;
  outcome: string;
};

export type Contact = {
  email: string;
  phone?: string;
  location?: string;
  availability?: string;
  /** Short line used in compact surfaces (e.g. home contact preview). */
  intro?: string;
  /** Legacy one-liner; kept for consistency with other data modules. */
  headline: string;
  /** Short paragraph for SEO + fallback prose. */
  lead: string;
  /** Metadata API description (concise). */
  metaDescription: string;
  openToHeading: string;
  openTo: string[];
  outro?: string;
  socials: ContactSocial[];
  /** Value for `status` in the `const contact = { … }` code snapshot. */
  codeStatus: string;
  /** Shown as `responseTime` in the code snapshot (e.g. `"< 24h"`). */
  responseTime: string;
  /** Short trust lines (rendered as `//` comments under channels). */
  trustSignals: readonly string[];
  /** Terminal-style footer log (`> command` / `✓ outcome`). */
  nextStepLog: readonly ContactNextStep[];
  /** Primary submit control label. */
  formCta: string;
  /** One line under the submit button. */
  formMicrocopy: string;
  /** Editor chrome + terminal section labels. */
  editorFileLabel: string;
  labelChannels: string;
  labelCompose: string;
  labelNextStep: string;
};

export const contact: Contact = {
  email: "swccho263@gmail.com",
  phone: "+880 1700 780080",
  location: "Jessore, Bangladesh",
  availability: "Available for new work",
  intro: "Have a project in mind? Let’s build something great together.",
  headline: "Let’s build something together",
  lead: "Full-stack engineer open to full-time roles, contracts, and remote teams — thoughtful replies, usually within a day.",
  metaDescription:
    "Reach Swccho by email or phone, or send a prefilled message — full-time, contract, and remote collaboration.",
  openToHeading: "Open to",
  openTo: ["Full-time", "Contract", "Remote teams"],
  codeStatus: "available",
  responseTime: "< 24h",
  trustSignals: [
    "Typically responds within 24 hours.",
    "Experience shipping for distributed and global teams.",
  ],
  nextStepLog: [
    { command: "next_step.compose()", outcome: "send a clear brief" },
    { command: "next_step.reply()", outcome: "get a direct reply" },
    { command: "next_step.ship()", outcome: "build something solid" },
  ],
  formCta: "Start a conversation",
  formMicrocopy: "Opens your email client with a prefilled draft — no server, no tracking.",
  editorFileLabel: "contact.ts",
  labelChannels: "// channels",
  labelCompose: "// send_message",
  labelNextStep: "// next_step",
  socials: [
    { id: "github", label: "GitHub", url: "https://github.com/alihaider" },
    { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/alihaider/" },
  ],
};
