import { useQuery } from "@tanstack/react-query";
import { getKnowledgeRepository } from "@/app/config/repositories";
import { queryKeys } from "@/shared/constants/queryKeys";

export function useKnowledgeKeywordSearch(keyword: string) {
  return useQuery({
    queryKey: queryKeys.knowledgeKeyword(keyword),
    queryFn: () => getKnowledgeRepository().searchByKeyword(keyword),
  });
}
