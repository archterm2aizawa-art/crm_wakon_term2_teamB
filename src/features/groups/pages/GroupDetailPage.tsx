import { useParams } from "react-router-dom";
import { useGroup } from "@/features/groups/hooks/useGroup";
import { GroupHero } from "@/features/groups/components/GroupHero";
import { GroupSharedInfoCard } from "@/features/groups/components/GroupSharedInfoCard";
import { GroupMemberList } from "@/features/groups/components/GroupMemberList";
import { AppHeader } from "@/shared/components/AppHeader";
import { LoadingState } from "@/shared/components/LoadingState";
import { ErrorState } from "@/shared/components/ErrorState";

export function GroupDetailPage() {
  const { groupId } = useParams<{ groupId: string }>();
  const { data: group, isLoading, isError } = useGroup(groupId);

  return (
    <div className="flex flex-1 flex-col pb-28">
      <AppHeader subtitle="Group Detail" showBackButton />

      {isLoading && <LoadingState label="団体詳細を読み込み中..." />}
      {isError && <ErrorState message="団体詳細の取得に失敗しました。" />}

      {group && (
        <>
          <GroupHero group={group} />
          <div className="flex-1 px-5">
            <GroupSharedInfoCard sharedInfo={group.sharedInfo} />
            <GroupMemberList members={group.members} />
          </div>
        </>
      )}
    </div>
  );
}
