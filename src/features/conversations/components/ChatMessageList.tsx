import type { ChatMessage } from "@/shared/types/domain";
import { EmptyState } from "@/shared/components/EmptyState";

export function ChatMessageList({ messages }: { messages: ChatMessage[] }) {
  if (messages.length === 0) {
    return (
      <div className="flex-1 px-5 py-6">
        <EmptyState
          title="まだ会話はありません"
          description="この人について気になることをAIに相談してみましょう"
        />
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-5 py-1.5">
      {messages.map((message) =>
        message.role === "user" ? (
          <div key={message.id} className="mt-3 flex justify-end">
            <p className="max-w-[84%] rounded-2xl bg-gradient-to-br from-accent to-accent-dark px-3.5 py-2.5 text-[13px] leading-relaxed text-white">
              {message.content}
            </p>
          </div>
        ) : (
          <article
            key={message.id}
            className="mt-3 rounded-[18px] border border-line bg-white p-4"
          >
            <h3 className="m-0 mb-1.5 font-serif text-base text-ink">AIからの提案</h3>
            <p className="m-0 whitespace-pre-line text-[13px] leading-relaxed text-[#3f3a49]">
              {message.content}
            </p>
          </article>
        ),
      )}
    </div>
  );
}
