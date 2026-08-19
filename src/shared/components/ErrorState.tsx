export function ErrorState({ message = "情報の取得に失敗しました。" }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 rounded-[20px] border border-red-100 bg-red-50 py-14 text-center">
      <p className="text-xs font-bold text-red-500">{message}</p>
      <p className="text-[11px] text-red-400">時間をおいて再度お試しください。</p>
    </div>
  );
}
