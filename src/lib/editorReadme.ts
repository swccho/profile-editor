/**
 * Typography tokens for the readme/editor pane so headings, `ReadmeProse`, and
 * nested cards share one VS Code–style stack without drifting styles.
 */
export const editorReadmeBody =
  "font-mono text-[13px] leading-7 tracking-[0.015em] text-[#cccccc] sm:text-sm sm:leading-8";

export const editorReadmeMuted =
  "font-mono text-[12px] font-normal leading-5 tracking-wide text-[#858585] sm:text-[13px] sm:leading-6";

export const editorReadmeLink =
  "text-[#4fc1ff] underline decoration-[#4fc1ff]/40 underline-offset-4 hover:brightness-110";

/** Standalone `<a>` row: mono sizing + link color (avoids conflicting `text-*` with `editorReadmeBody`). */
export const editorReadmeLinkRow =
  "font-mono text-[13px] leading-7 text-[#4fc1ff] underline decoration-[#4fc1ff]/40 underline-offset-4 hover:brightness-110 sm:text-sm sm:leading-8";
