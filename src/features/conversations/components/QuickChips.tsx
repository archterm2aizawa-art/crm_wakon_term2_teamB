const QUICK_QUESTIONS = ["この人におすすめの夕食を提案して", "接客時に気をつけることは？", "この人向けの明日の動きを整理して"];

export function QuickChips({ onSelect }: { onSelect: (question: string) => void }) {
  return (
    <div className="flex gap-1.5 overflow-x-auto px-5 py-3">
      {QUICK_QUESTIONS.map((question) => (
        <button
          key={question}
          type="button"
          onClick={() => onSelect(question)}
          className="shrink-0 whitespace-nowrap rounded-full border border-line bg-white px-2.5 py-2 text-[10px] text-[#59496b]"
        >
          {question}
        </button>
      ))}
    </div>
  );
}
