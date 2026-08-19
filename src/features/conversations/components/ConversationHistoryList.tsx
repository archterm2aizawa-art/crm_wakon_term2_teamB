import { useConversationThreads } from "@/features/conversations/hooks/useConversationThreads";
import { ConversationHistoryItem } from "@/features/conversations/components/ConversationHistoryItem";
import { EmptyState } from "@/shared/components/EmptyState";
import { LoadingState } from "@/shared/components/LoadingState";

export function ConversationHistoryList({ onSelectThread }: { onSelectThread: () => void }) {
  const { data: threads, isLoading, isError } = useConversationThreads();

  if (isLoading) {
    return <LoadingState label="履歴を読み込み中..." />;
  }

  if (isError) {
    return <p className="px-3 py-4 text-xs text-red-400">履歴を取得できませんでした。</p>;
  }

  if (!threads || threads.length === 0) {
    return <EmptyState title="AI相談履歴はまだありません" />;
  }

  return (
    <div>
      {threads.map((thread) => (
        <ConversationHistoryItem key={thread.id} thread={thread} onSelect={onSelectThread} />
      ))}
    </div>
  );
}
