// Home “by the numbers” strip sourced from `about.stats` (static marketing metrics).
import { about } from "@/data/about";
import { Surface } from "@/components/portfolio/ui/Surface";

export function StatsStrip() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {about.stats.map((item) => (
        <Surface key={item.label} className="p-4 text-center sm:text-left">
          <p className="font-mono text-2xl font-semibold tracking-tight text-[#dcdcaa]">{item.value}</p>
          <p className="mt-1 text-sm text-text-secondary">{item.label}</p>
        </Surface>
      ))}
    </div>
  );
}
