import { useNavigate, useParams } from "react-router-dom";
import { useGuest } from "@/features/guests/hooks/useGuest";
import { useGroup } from "@/features/groups/hooks/useGroup";
import { GuestHeader } from "@/features/guests/components/GuestHeader";
import { GuestGroupContext } from "@/features/guests/components/GuestGroupContext";
import { GuestProfileForm } from "@/features/guests/components/GuestProfileForm";
import { AppHeader } from "@/shared/components/AppHeader";
import { LoadingState } from "@/shared/components/LoadingState";
import { ErrorState } from "@/shared/components/ErrorState";
import { FloatingActionButton } from "@/shared/components/FloatingActionButton";

export function GuestDetailPage() {
  const { guestId } = useParams<{ guestId: string }>();
  const navigate = useNavigate();
  const { data: guest, isLoading, isError } = useGuest(guestId);
  const { data: group } = useGroup(guest?.groupId);

  return (
    <div className="flex flex-1 flex-col pb-40">
      <AppHeader subtitle="Guest Profile" showBackButton />

      {isLoading && <LoadingState label="個人情報を読み込み中..." />}
      {isError && <ErrorState message="個人情報の取得に失敗しました。" />}

      {guest && (
        <>
          <GuestHeader guest={guest} groupName={group?.name} />
          <div className="flex-1 px-5">
            {group && <GuestGroupContext sharedInfo={group.sharedInfo} />}
            <GuestProfileForm guest={guest} />
          </div>

          <FloatingActionButton
            label="この人についてAIに相談"
            sublabel="団体共通情報と個別情報を参照"
            onClick={() => navigate(`/guests/${guest.id}/ai`)}
          />
        </>
      )}
    </div>
  );
}
