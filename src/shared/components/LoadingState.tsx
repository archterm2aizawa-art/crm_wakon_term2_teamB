export function LoadingState({ label = "読み込み中..." }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-light border-t-accent" />
      <p className="text-xs">{label}</p>
    </div>
  );
}
