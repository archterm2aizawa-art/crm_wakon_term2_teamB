import type { Group } from "@/shared/types/domain";

function formatMonthDay(isoDate: string): string {
  const date = new Date(isoDate);
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

function countNights(checkInDate: string, checkOutDate: string): number {
  const oneDayMs = 1000 * 60 * 60 * 24;
  const diffMs = new Date(checkOutDate).getTime() - new Date(checkInDate).getTime();
  return Math.max(1, Math.round(diffMs / oneDayMs));
}

export function GroupHero({ group }: { group: Group }) {
  const roomNumbers = Array.from(
    new Set(group.members.map((member) => member.roomNumber).filter(Boolean)),
  ).join(" / ");
  const { checkInDate, checkOutDate } = group.stayPeriod;

  return (
    <div className="flex items-center justify-between gap-3.5 px-5 pb-4.5 pt-2">
      <div className="min-w-0">
        <p className="mb-1.5 text-[10px] font-extrabold tracking-[0.18em] text-accent">GROUP PROFILE</p>
        <h1 className="truncate font-serif text-[28px] leading-tight text-ink">{group.name}</h1>
        <p className="mt-1.5 text-xs leading-relaxed text-muted">
          {group.members.length}名 ・ Room {roomNumbers} ・ {formatMonthDay(checkInDate)} -{" "}
          {formatMonthDay(checkOutDate)}
        </p>
      </div>
      <span className="shrink-0 rounded-full bg-accent-light px-2.5 py-1.5 text-[10px] font-extrabold text-accent-dark">
        {countNights(checkInDate, checkOutDate)} nights
      </span>
    </div>
  );
}
