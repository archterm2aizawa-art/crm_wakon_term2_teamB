import { useState } from "react";
import { useGroups } from "@/features/groups/hooks/useGroups";
import { GroupCard } from "@/features/groups/components/GroupCard";
import { AppHeader } from "@/shared/components/AppHeader";
import { PageHero } from "@/shared/components/PageHero";
import { SectionHeading } from "@/shared/components/SectionHeading";
import { LoadingState } from "@/shared/components/LoadingState";
import { ErrorState } from "@/shared/components/ErrorState";
import { EmptyState } from "@/shared/components/EmptyState";

export function GroupListPage() {
  const { data: groups, isLoading, isError } = useGroups();
  const [searchText, setSearchText] = useState("");

  const filteredGroups = (groups ?? []).filter((group) =>
    group.name.toLowerCase().includes(searchText.trim().toLowerCase()),
  );

  return (
    <div className="flex flex-1 flex-col pb-28">
      <AppHeader subtitle="Concierge Workspace" />
      <PageHero
        eyebrow="GROUP GUESTS"
        title="団体情報"
        description="団体共通情報と、各メンバーの個別対応を分けて管理します。"
      />
      <div className="flex-1 px-5">
        <label className="flex items-center gap-2.5 rounded-[18px] border border-line bg-white px-3.5 py-3.5">
          <span className="text-muted">⌕</span>
          <input
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="団体名・代表者・部屋番号から検索"
            className="flex-1 border-0 bg-transparent text-sm outline-none placeholder:text-muted"
          />
        </label>

        <SectionHeading label="本日の団体" count={`${filteredGroups.length}組`} />

        {isLoading && <LoadingState label="団体情報を読み込み中..." />}
        {isError && <ErrorState message="団体一覧の取得に失敗しました。" />}
        {!isLoading && !isError && filteredGroups.length === 0 && (
          <EmptyState title="該当する団体がありません" />
        )}

        <div className="grid gap-2.5">
          {filteredGroups.map((group) => (
            <GroupCard key={group.id} group={group} />
          ))}
        </div>
      </div>
    </div>
  );
}
