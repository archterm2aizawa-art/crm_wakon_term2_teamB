import { useParams } from "react-router-dom";
import { useGuest } from "@/features/guests/hooks/useGuest";
import { useGroup } from "@/features/groups/hooks/useGroup";
import { useConversationThread } from "@/features/conversations/hooks/useConversationThread";
import { usePostMessage } from "@/features/conversations/hooks/usePostMessage";
import { useKnowledgeAttributeSearch } from "@/features/knowledge/hooks/useKnowledgeAttributeSearch";
import { AiContextChips } from "@/features/conversations/components/AiContextChips";
import { QuickChips } from "@/features/conversations/components/QuickChips";
import { ChatMessageList } from "@/features/conversations/components/ChatMessageList";
import { ChatComposer } from "@/features/conversations/components/ChatComposer";
import { AppHeader } from "@/shared/components/AppHeader";
import { PageHero } from "@/shared/components/PageHero";
import { LoadingState } from "@/shared/components/LoadingState";
import { ErrorState } from "@/shared/components/ErrorState";

export function PersonAiPage() {
  const { guestId } = useParams<{ guestId: string }>();
  const { data: guest, isLoading: isGuestLoading, isError: isGuestError } = useGuest(guestId);
  const { data: group } = useGroup(guest?.groupId);
  const { data: thread, isLoading: isThreadLoading } = useConversationThread(guestId);
  const { data: knowledgeArticles } = useKnowledgeAttributeSearch(guest);
  const postMessage = usePostMessage(guestId ?? "");

  const isLoading = isGuestLoading || isThreadLoading;

  return (
    <div className="flex flex-1 flex-col pb-28">
      <AppHeader subtitle="Guest-specific Assistant" showBackButton />

      {isLoading && <LoadingState label="会話を読み込み中..." />}
      {isGuestError && <ErrorState message="個人情報の取得に失敗しました。" />}

      {guest && (
        <>
          <PageHero
            eyebrow="PERSONALIZED CONCIERGE"
            title={`${guest.displayName} × AI`}
            description={group ? `${group.name}の一員として、この人の個別情報を参照中` : undefined}
          />
          <AiContextChips guest={guest} group={group} knowledgeArticles={knowledgeArticles ?? []} />
          <QuickChips onSelect={(question) => postMessage.mutate(question)} />
          <ChatMessageList messages={thread?.messages ?? []} />
          <ChatComposer guestId={guest.id} />
        </>
      )}
    </div>
  );
}
