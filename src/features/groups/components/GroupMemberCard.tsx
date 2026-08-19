import { useNavigate } from "react-router-dom";
import { Chip } from "@/shared/components/Chip";
import type { GuestSummary } from "@/shared/types/domain";

export function GroupMemberCard({ member }: { member: GuestSummary }) {
  const navigate = useNavigate();

  return (
    <article className="grid grid-cols-[42px_1fr_auto] items-center gap-3 rounded-[20px] border border-line bg-white p-3.5">
      <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-dark text-sm font-extrabold text-white">
        {member.displayName.slice(0, 1)}
      </span>
      <span className="min-w-0">
        <p className="m-0 mb-1 truncate text-sm font-extrabold text-ink">{member.displayName}</p>
        <p className="m-0 text-[11px] text-muted">Room {member.roomNumber}</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {member.tags.length > 0 ? (
            member.tags.map((tag) => <Chip key={tag}>{tag}</Chip>)
          ) : (
            <Chip>未入力</Chip>
          )}
        </div>
      </span>
      <button
        type="button"
        onClick={() => navigate(`/guests/${member.id}`)}
        className="shrink-0 rounded-xl bg-accent-light px-3.5 py-2.5 text-[11px] font-extrabold text-accent-dark"
      >
        この人へ
      </button>
    </article>
  );
}
