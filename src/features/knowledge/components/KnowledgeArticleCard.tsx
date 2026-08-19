import { Chip } from "@/shared/components/Chip";
import type { KnowledgeArticle } from "@/features/knowledge/types";

const CATEGORY_LABELS: Record<KnowledgeArticle["category"], string> = {
  country: "国",
  religion: "宗教",
  culture: "文化",
  hotel: "ホテル",
  restaurant: "レストラン",
  tourism: "観光",
  accessibility: "Accessibility",
};

export function KnowledgeArticleCard({ article }: { article: KnowledgeArticle }) {
  return (
    <article className="mb-3 rounded-[18px] border border-line bg-white p-4">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <h3 className="m-0 font-serif text-base text-ink">{article.title}</h3>
        <Chip>{CATEGORY_LABELS[article.category]}</Chip>
      </div>
      <p className="m-0 text-[13px] leading-relaxed text-[#3f3a49]">{article.summary}</p>
      <p className="mt-1.5 text-[11px] leading-relaxed text-muted">{article.details}</p>
      {article.caution && article.caution.length > 0 && (
        <div className="mt-2.5 rounded-xl bg-surface-muted px-3 py-2.5 text-[11px] leading-relaxed text-accent-dark">
          {article.caution.map((item) => (
            <p key={item} className="m-0">
              ⚠ {item}
            </p>
          ))}
        </div>
      )}
    </article>
  );
}
