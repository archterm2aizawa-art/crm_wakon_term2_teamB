export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 rounded-[20px] border border-dashed border-line bg-white py-14 text-center">
      <p className="text-xs font-bold text-muted">{title}</p>
      {description && <p className="text-[11px] text-muted">{description}</p>}
    </div>
  );
}
