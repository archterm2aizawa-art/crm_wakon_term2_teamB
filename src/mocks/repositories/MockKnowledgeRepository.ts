import type { KnowledgeRepository } from "@/features/knowledge/api/knowledgeRepository";
import type { KnowledgeArticle, KnowledgeSearchRequest } from "@/features/knowledge/types";
import { mockNetworkDelay } from "@/shared/utils/delay";
import { seedKnowledgeArticles } from "@/mocks/data/knowledge";

function matchesAttributeValue(article: KnowledgeArticle, value: string): boolean {
  const normalizedValue = value.toLowerCase();
  return (
    article.title.toLowerCase().includes(normalizedValue) ||
    article.tags.some((tag) => tag.toLowerCase().includes(normalizedValue))
  );
}

export class MockKnowledgeRepository implements KnowledgeRepository {
  async search(request: KnowledgeSearchRequest): Promise<KnowledgeArticle[]> {
    await mockNetworkDelay();
    const matchedArticles = seedKnowledgeArticles.filter((article) =>
      request.attributes.some((attribute) => matchesAttributeValue(article, attribute.value)),
    );
    return matchedArticles;
  }

  async searchByKeyword(keyword: string): Promise<KnowledgeArticle[]> {
    await mockNetworkDelay();
    const normalizedKeyword = keyword.trim().toLowerCase();
    if (!normalizedKeyword) {
      return seedKnowledgeArticles;
    }
    return seedKnowledgeArticles.filter(
      (article) =>
        article.title.toLowerCase().includes(normalizedKeyword) ||
        article.summary.toLowerCase().includes(normalizedKeyword) ||
        article.tags.some((tag) => tag.toLowerCase().includes(normalizedKeyword)),
    );
  }
}
