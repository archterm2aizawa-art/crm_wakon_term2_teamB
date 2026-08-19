export function SectionHeading({ label, count }: { label: string; count?: string }) {
  return (
    <div className="mb-2.5 mt-5 flex items-center justify-between px-0.5 text-xs font-extrabold text-muted">
      <span>{label}</span>
      {count && (
        <span className="rounded-full bg-accent-light px-2.5 py-1 text-[10px] font-extrabold text-accent-dark">
          {count}
        </span>
      )}
    </div>
  );
}
