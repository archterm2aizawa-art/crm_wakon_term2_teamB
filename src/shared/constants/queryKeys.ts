export const queryKeys = {
  groups: ["groups"] as const,
  group: (groupId: string) => ["groups", groupId] as const,
  guest: (guestId: string) => ["guests", guestId] as const,
  conversationThread: (guestId: string) => ["conversations", guestId] as const,
  conversationThreads: ["conversations"] as const,
  knowledgeSearch: (attributeKey: string) => ["knowledge", "search", attributeKey] as const,
  knowledgeKeyword: (keyword: string) => ["knowledge", "keyword", keyword] as const,
  account: ["account"] as const,
};
