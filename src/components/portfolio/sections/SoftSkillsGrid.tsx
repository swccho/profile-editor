// About-page grid for collaboration traits (sourced from `src/data/softSkills.ts`).
import { softSkillItems } from "@/data/softSkills";
import { editorReadmeBody } from "@/lib/editorReadme";
import { Surface } from "@/components/portfolio/ui/Surface";

export function SoftSkillsGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {softSkillItems.map((item) => (
        <Surface key={item.id} className="p-4">
          <h3 className="font-sans text-[15px] font-medium text-[#d4d4d4]">{item.title}</h3>
          <p className={`mt-2 ${editorReadmeBody}`}>{item.description}</p>
        </Surface>
      ))}
    </div>
  );
}
