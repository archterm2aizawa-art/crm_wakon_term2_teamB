import { useQuery } from "@tanstack/react-query";
import { getKnowledgeRepository } from "@/app/config/repositories";
import { queryKeys } from "@/shared/constants/queryKeys";
import { extractKnowledgeAttributes } from "@/shared/utils/extractKnowledgeAttributes";
import type { Guest } from "@/shared/types/domain";

// GuestオブジェクトそのものをKnowledgeRepositoryへ渡さないよう、
// このHook内でPII除去済みの属性のみを抽出してから検索する。
export function useKnowledgeAttributeSearch(guest: Guest | undefined) {
  const attributes = guest ? extractKnowledgeAttributes(guest) : [];
  const attributeKey = attributes.map((attribute) => `${attribute.type}:${attribute.value}`).join(",");

  return useQuery({
    queryKey: queryKeys.knowledgeSearch(attributeKey),
    queryFn: () => getKnowledgeRepository().search({ attributes }),
    enabled: Boolean(guest) && attributes.length > 0,
  });
}
