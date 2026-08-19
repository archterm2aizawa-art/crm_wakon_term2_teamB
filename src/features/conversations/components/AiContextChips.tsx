import { Chip } from "@/shared/components/Chip";
import type { Group, Guest } from "@/shared/types/domain";
import type { KnowledgeArticle } from "@/features/knowledge/types";

export function AiContextChips({
  guest,
  group,
  knowledgeArticles,
}: {
  guest: Guest;
  group?: Group;
  knowledgeArticles: KnowledgeArticle[];
}) {
  const guestFacts = [
    ...(guest.profile.foodRestrictions ?? []),
    ...(guest.profile.preferences ?? []),
    ...(guest.profile.servicePreferences ?? []),
  ];
  const groupFacts = group?.sharedInfo.servicePreferences ?? [];

  return (
    <div className="mx-5 rounded-[20px] border border-line bg-white p-3.5">
      <div className="mb-2 flex items-center justify-between text-[10px] font-extrabold text-muted">
        <span>参照中の情報</span>
        <span className="rounded-full bg-accent-light px-2.5 py-1 text-accent-dark">PERSON</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {groupFacts.map((fact) => (
          <Chip key={`group-${fact}`}>団体: {fact}</Chip>
        ))}
        {guestFacts.map((fact) => (
          <Chip key={`guest-${fact}`}>個人: {fact}</Chip>
        ))}
        {knowledgeArticles.map((article) => (
          <Chip key={`knowledge-${article.id}`}>Knowledge: {article.title}</Chip>
        ))}
      </div>
    </div>
  );
}
