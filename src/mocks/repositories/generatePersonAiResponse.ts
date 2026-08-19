import type { Group, Guest } from "@/shared/types/domain";
import type { KnowledgeArticle } from "@/features/knowledge/types";

// TODO:
// Productionでは生成AI（Flaskバックエンド経由）がGuest Facts / Group Shared Info /
// Knowledge Contextを踏まえて応答を生成する（SKILL.md §24, §26参照）。
// Demo段階ではテンプレート文字列によるMock応答とする。
//
// Knowledgeは本人Factではないため、断定表現を避け「〜な場合があります。本人へご確認ください。」
// という言い回しに統一する（SKILL.md §22）。
export function generatePersonAiResponse(params: {
  guest: Guest;
  group?: Group;
  knowledgeArticles: KnowledgeArticle[];
  userMessage: string;
}): string {
  const { guest, group, knowledgeArticles, userMessage } = params;
  const lines: string[] = [];

  lines.push(`「${userMessage}」について、${guest.displayName}の情報をもとにお答えします。`);

  const guestFacts = [
    ...(guest.profile.foodRestrictions ?? []),
    ...(guest.profile.servicePreferences ?? []),
    ...(guest.profile.preferences ?? []),
  ];
  if (guestFacts.length > 0) {
    lines.push("");
    lines.push(`本人情報として ${guestFacts.join(" / ")} が登録されています。`);
  }

  if (group && group.sharedInfo.servicePreferences && group.sharedInfo.servicePreferences.length > 0) {
    lines.push("");
    lines.push(`団体共通情報として ${group.sharedInfo.servicePreferences.join(" / ")} も共有されています。`);
  }

  if (knowledgeArticles.length > 0) {
    lines.push("");
    const titles = knowledgeArticles.map((article) => article.title).join(" / ");
    lines.push(
      `また ${titles} に関する一般Knowledgeでは、配慮が必要な場合があるとされています。本人へ最終確認のうえご案内ください。`,
    );
  }

  lines.push("");
  lines.push("上記を踏まえ、本人の希望を確認しながらご案内することをおすすめします。");

  return lines.join("\n");
}
