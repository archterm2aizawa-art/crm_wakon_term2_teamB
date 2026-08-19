import type { GroupRepository } from "@/features/groups/api/groupRepository";
import type { GuestRepository } from "@/features/guests/api/guestRepository";
import type { ConversationRepository } from "@/features/conversations/api/conversationRepository";
import type { KnowledgeRepository } from "@/features/knowledge/api/knowledgeRepository";
import type { BulkInputRepository } from "@/features/bulk-input/api/bulkInputRepository";
import type { AccountRepository } from "@/features/account/api/accountRepository";
import { localStorageAdapter } from "@/shared/utils/storage";
import { MockGroupRepository } from "@/mocks/repositories/MockGroupRepository";
import { MockGuestRepository } from "@/mocks/repositories/MockGuestRepository";
import { MockConversationRepository } from "@/mocks/repositories/MockConversationRepository";
import { MockKnowledgeRepository } from "@/mocks/repositories/MockKnowledgeRepository";
import { MockBulkInputRepository } from "@/mocks/repositories/MockBulkInputRepository";
import { MockAccountRepository } from "@/mocks/repositories/MockAccountRepository";

// Mock→Flask API切替時は、この各関数の返り値を
// Api*Repository実装へ差し替えるだけでよい。UI・Hook側の変更は不要。
const groupRepository = new MockGroupRepository(localStorageAdapter);
const guestRepository = new MockGuestRepository(localStorageAdapter);
const knowledgeRepository = new MockKnowledgeRepository();
const conversationRepository = new MockConversationRepository(
  localStorageAdapter,
  guestRepository,
  groupRepository,
  knowledgeRepository,
);
const bulkInputRepository = new MockBulkInputRepository();
const accountRepository = new MockAccountRepository();

export function getGroupRepository(): GroupRepository {
  return groupRepository;
}

export function getGuestRepository(): GuestRepository {
  return guestRepository;
}

export function getConversationRepository(): ConversationRepository {
  return conversationRepository;
}

export function getKnowledgeRepository(): KnowledgeRepository {
  return knowledgeRepository;
}

export function getBulkInputRepository(): BulkInputRepository {
  return bulkInputRepository;
}

export function getAccountRepository(): AccountRepository {
  return accountRepository;
}
