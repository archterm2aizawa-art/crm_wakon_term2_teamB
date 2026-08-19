import type { KnowledgeArticle, KnowledgeSearchRequest } from "@/features/knowledge/types";

export interface KnowledgeRepository {
  search(request: KnowledgeSearchRequest): Promise<KnowledgeArticle[]>;
  searchByKeyword(keyword: string): Promise<KnowledgeArticle[]>;
}
