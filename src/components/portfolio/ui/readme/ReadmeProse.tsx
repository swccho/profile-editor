import type { ReactNode } from "react";

import { editorReadmeBody } from "@/lib/editorReadme";

export function ReadmeProse({ children }: { children: ReactNode }) {
  return (
    <div
      className={`min-w-0 max-w-full break-words ${editorReadmeBody} [&_a]:inline-flex [&_a]:min-h-10 [&_a]:items-center [&_a]:text-[#4fc1ff] [&_a]:underline [&_a]:decoration-[#4fc1ff]/40 [&_a]:underline-offset-4 [&_p+p]:mt-3 [&_strong]:font-semibold [&_strong]:text-[#d7ba7d] [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:marker:text-[#858585] [&_ul]:text-[#cccccc]`}
    >
      {children}
    </div>
  );
}
