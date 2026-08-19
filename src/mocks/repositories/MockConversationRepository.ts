import type { ConversationRepository } from "@/features/conversations/api/conversationRepository";
import type { GroupRepository } from "@/features/groups/api/groupRepository";
import type { GuestRepository } from "@/features/guests/api/guestRepository";
import type { KnowledgeRepository } from "@/features/knowledge/api/knowledgeRepository";
import type { ChatMessage, ConversationThread } from "@/shared/types/domain";
import type { StorageAdapter } from "@/shared/utils/storage";
import { mockNetworkDelay } from "@/shared/utils/delay";
import { extractKnowledgeAttributes } from "@/shared/utils/extractKnowledgeAttributes";
import { seedConversationThreads } from "@/mocks/data/conversations";
import { readOrSeed } from "@/mocks/repositories/seedHelper";
import { generatePersonAiResponse } from "@/mocks/repositories/generatePersonAiResponse";

const STORAGE_KEY = "wakon.conversations";

function createEmptyThread(guestId: string): ConversationThread {
  return {
    id: `thread-${guestId}`,
    guestId,
    messages: [],
    updatedAt: new Date().toISOString(),
  };
}

export class MockConversationRepository implements ConversationRepository {
  constructor(
    private readonly storage: StorageAdapter,
    private readonly guestRepository: GuestRepository,
    private readonly groupRepository: GroupRepository,
    private readonly knowledgeRepository: KnowledgeRepository,
  ) {}

  async getThread(guestId: string): Promise<ConversationThread> {
    await mockNetworkDelay();
    const threads = readOrSeed(this.storage, STORAGE_KEY, seedConversationThreads);
    return threads.find((thread) => thread.guestId === guestId) ?? createEmptyThread(guestId);
  }

  async listThreads(): Promise<ConversationThread[]> {
    await mockNetworkDelay();
    const threads = readOrSeed(this.storage, STORAGE_KEY, seedConversationThreads);
    return [...threads].sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
  }

  async postMessage(guestId: string, content: string): Promise<ChatMessage> {
    // guest/group/knowledgeの取得自体がそれぞれ人工遅延を持つため、
    // ここで追加の遅延は重ねない（本番ではサーバー内部処理でネットワーク往復は発生しない）。
    const guest = await this.guestRepository.getGuest(guestId);
    const group = guest.groupId ? await this.groupRepository.getGroup(guest.groupId) : undefined;
    const knowledgeAttributes = extractKnowledgeAttributes(guest);
    const knowledgeArticles = await this.knowledgeRepository.search({
      attributes: knowledgeAttributes,
    });

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: "user",
      content,
      createdAt: new Date().toISOString(),
    };

    const assistantMessage: ChatMessage = {
      id: `msg-${Date.now()}-assistant`,
      role: "assistant",
      content: generatePersonAiResponse({ guest, group, knowledgeArticles, userMessage: content }),
      createdAt: new Date().toISOString(),
    };

    const threads = readOrSeed(this.storage, STORAGE_KEY, seedConversationThreads);
    const existingThreadIndex = threads.findIndex((thread) => thread.guestId === guestId);
    const targetThread = existingThreadIndex >= 0 ? threads[existingThreadIndex] : createEmptyThread(guestId);

    const updatedThread: ConversationThread = {
      ...targetThread,
      messages: [...targetThread.messages, userMessage, assistantMessage],
      updatedAt: assistantMessage.createdAt,
    };

    const updatedThreads =
      existingThreadIndex >= 0
        ? threads.map((thread, index) => (index === existingThreadIndex ? updatedThread : thread))
        : [...threads, updatedThread];

    this.storage.write(STORAGE_KEY, updatedThreads);

    return assistantMessage;
  }
}
