export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="px-5 pb-5 pt-2">
      <p className="mb-1.5 text-[10px] font-extrabold tracking-[0.18em] text-accent">{eyebrow}</p>
      <h1 className="font-serif text-[28px] leading-tight text-ink">{title}</h1>
      {description && <p className="mt-1.5 text-xs leading-relaxed text-muted">{description}</p>}
    </div>
  );
}
