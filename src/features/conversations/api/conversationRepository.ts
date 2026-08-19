import type { ChatMessage, ConversationThread } from "@/shared/types/domain";

export interface ConversationRepository {
  getThread(guestId: string): Promise<ConversationThread>;
  listThreads(): Promise<ConversationThread[]>;
  postMessage(guestId: string, content: string): Promise<ChatMessage>;
}
