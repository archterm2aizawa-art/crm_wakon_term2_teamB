import { Chip } from "@/shared/components/Chip";
import type { GroupSharedInfo } from "@/shared/types/domain";

export function GroupSharedInfoCard({ sharedInfo }: { sharedInfo: GroupSharedInfo }) {
  const items = [
    sharedInfo.breakfastTime && `朝食 ${sharedInfo.breakfastTime}`,
    ...(sharedInfo.schedules ?? []),
    ...(sharedInfo.servicePreferences ?? []),
  ].filter((item): item is string => Boolean(item));

  if (items.length === 0 && !sharedInfo.notes) {
    return null;
  }

  return (
    <article className="mb-3.5 rounded-[20px] border border-line bg-white p-4">
      <p className="m-0 text-[10px] font-extrabold text-accent-dark">SHARED INFO</p>
      <h3 className="m-0 mt-0.5 font-serif text-xl text-ink">団体共通情報</h3>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {items.map((item) => (
          <Chip key={item}>{item}</Chip>
        ))}
      </div>
      {sharedInfo.notes && <p className="mt-2 text-xs leading-relaxed text-muted">{sharedInfo.notes}</p>}
    </article>
  );
}
