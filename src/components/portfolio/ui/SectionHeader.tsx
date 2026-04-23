export function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="space-y-1">
      <h2 className="text-lg font-semibold">{title}</h2>
      {subtitle ? (
        <p className="text-sm leading-6 text-text-secondary">{subtitle}</p>
      ) : null}
    </header>
  );
}

