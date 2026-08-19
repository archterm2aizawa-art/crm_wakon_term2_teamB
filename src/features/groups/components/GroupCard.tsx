import { Link } from "react-router-dom";
import type { Group } from "@/shared/types/domain";

function getRoomNumbers(group: Group): string {
  const roomNumbers = Array.from(
    new Set(group.members.map((member) => member.roomNumber).filter(Boolean)),
  );
  return roomNumbers.join(" / ");
}

export function GroupCard({ group }: { group: Group }) {
  const representative = group.members.find(
    (member) => member.id === group.representativeGuestId,
  );

  return (
    <Link
      to={`/groups/${group.id}`}
      className="grid grid-cols-[48px_1fr_auto] items-center gap-3 rounded-[20px] border border-line bg-white p-3.5 text-left transition active:scale-[0.99] active:bg-surface-muted"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-dark text-base font-extrabold text-white">
        {group.members.length}
      </span>
      <span className="min-w-0">
        <p className="m-0 mb-1 truncate text-sm font-extrabold text-ink">{group.name}</p>
        <p className="m-0 truncate text-[11px] leading-relaxed text-muted">
          {representative && `代表 ${representative.displayName} ・ `}
          {group.members.length}名 ・ Room {getRoomNumbers(group)}
        </p>
      </span>
      <span className="text-muted">›</span>
    </Link>
  );
}
