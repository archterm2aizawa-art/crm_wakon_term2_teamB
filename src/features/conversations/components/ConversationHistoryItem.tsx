import { Link } from "react-router-dom";
import { useGuest } from "@/features/guests/hooks/useGuest";
import { useGroup } from "@/features/groups/hooks/useGroup";
import type { ConversationThread } from "@/shared/types/domain";

function formatUpdatedAt(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleString("ja-JP", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function ConversationHistoryItem({
  thread,
  onSelect,
}: {
  thread: ConversationThread;
  onSelect: () => void;
}) {
  const { data: guest } = useGuest(thread.guestId);
  const { data: group } = useGroup(guest?.groupId);

  return (
    <Link
      to={`/guests/${thread.guestId}/ai`}
      onClick={onSelect}
      className="mb-2.5 block rounded-[18px] border border-line bg-white p-3.5 transition active:bg-surface-muted"
    >
      <p className="m-0 mb-1 text-[13px] font-extrabold text-ink">{guest?.displayName ?? "..."}</p>
      <p className="m-0 text-[10px] leading-relaxed text-muted">
        {group?.name ?? ""}
        <br />
        {formatUpdatedAt(thread.updatedAt)}
      </p>
    </Link>
  );
}
