import { useState } from "react";
import { useKnowledgeKeywordSearch } from "@/features/knowledge/hooks/useKnowledgeKeywordSearch";
import { KnowledgeArticleCard } from "@/features/knowledge/components/KnowledgeArticleCard";
import { AppHeader } from "@/shared/components/AppHeader";
import { PageHero } from "@/shared/components/PageHero";
import { LoadingState } from "@/shared/components/LoadingState";
import { ErrorState } from "@/shared/components/ErrorState";
import { EmptyState } from "@/shared/components/EmptyState";

export function KnowledgePage() {
  const [keyword, setKeyword] = useState("");
  const { data: articles, isLoading, isError } = useKnowledgeKeywordSearch(keyword);

  return (
    <div className="flex flex-1 flex-col pb-28">
      <AppHeader subtitle="Hotel Knowledge Base" showBackButton />
      <PageHero
        eyebrow="HOTEL KNOWLEDGE BASE"
        title="WAKON Knowledge"
        description="一般ナレッジ用のホテルWikiです。個人情報とは紐づきません。"
      />
      <div className="flex-1 px-5">
        <label className="flex items-center gap-2.5 rounded-[18px] border border-line bg-white px-3.5 py-3.5">
          <span className="text-muted">⌕</span>
          <input
            type="search"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="例：団体客のチェックイン対応"
            className="flex-1 border-0 bg-transparent text-sm outline-none placeholder:text-muted"
          />
        </label>

        <div className="mt-4">
          {isLoading && <LoadingState label="検索中..." />}
          {isError && <ErrorState message="Knowledgeの取得に失敗しました。" />}
          {!isLoading && !isError && (articles ?? []).length === 0 && (
            <EmptyState title="該当するKnowledgeがありません" />
          )}

          {(articles ?? []).map((article) => (
            <KnowledgeArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
}
