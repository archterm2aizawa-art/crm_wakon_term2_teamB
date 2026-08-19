import type { ConversationThread } from "@/shared/types/domain";

export const seedConversationThreads: ConversationThread[] = [
  {
    id: "thread-guest-a",
    guestId: "guest-a",
    updatedAt: "2026-08-19T15:32:00+09:00",
    messages: [
      {
        id: "msg-a-1",
        role: "user",
        content: "この人におすすめの朝食メニューを教えて",
        createdAt: "2026-08-19T15:31:00+09:00",
      },
      {
        id: "msg-a-2",
        role: "assistant",
        content:
          "牛乳アレルギーが本人情報として登録されています。乳製品を含まないメニューを優先してご案内ください。\n\nまたIslamに関する一般Knowledgeでは、食事上の配慮が必要な場合があるとされています。本人へ最終確認のうえご案内ください。",
        createdAt: "2026-08-19T15:32:00+09:00",
      },
    ],
  },
  {
    id: "thread-guest-b",
    guestId: "guest-b",
    updatedAt: "2026-08-19T14:20:00+09:00",
    messages: [
      {
        id: "msg-b-1",
        role: "user",
        content: "夕食のレストランで注意することは？",
        createdAt: "2026-08-19T14:19:00+09:00",
      },
      {
        id: "msg-b-2",
        role: "assistant",
        content: "辛いものNGが本人情報として登録されています。香辛料を控えめにしたメニューをご案内ください。",
        createdAt: "2026-08-19T14:20:00+09:00",
      },
    ],
  },
];
