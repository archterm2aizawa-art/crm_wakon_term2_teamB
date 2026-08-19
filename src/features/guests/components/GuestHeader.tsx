import type { Guest } from "@/shared/types/domain";

export function GuestHeader({ guest, groupName }: { guest: Guest; groupName?: string }) {
  return (
    <div className="flex items-center gap-3.5 px-5 pb-4.5 pt-2">
      <span className="flex h-[66px] w-[66px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-dark text-base font-extrabold text-white">
        {guest.displayName.slice(0, 1)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="mb-1.5 text-[10px] font-extrabold tracking-[0.18em] text-accent">GUEST PROFILE</p>
        <h1 className="truncate font-serif text-[28px] leading-tight text-ink">{guest.displayName}</h1>
        <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-muted">
          {guest.roomNumber && <span>Room {guest.roomNumber}</span>}
          {guest.roomNumber && groupName && <span className="h-[3px] w-[3px] rounded-full bg-gray-300" />}
          {groupName && <span>{groupName}</span>}
        </div>
      </div>
    </div>
  );
}
