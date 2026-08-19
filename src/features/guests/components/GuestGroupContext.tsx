import { Chip } from "@/shared/components/Chip";
import type { GroupSharedInfo } from "@/shared/types/domain";

export function GuestGroupContext({ sharedInfo }: { sharedInfo: GroupSharedInfo }) {
  const items = [
    sharedInfo.breakfastTime && `朝食 ${sharedInfo.breakfastTime}`,
    ...(sharedInfo.schedules ?? []),
    ...(sharedInfo.servicePreferences ?? []),
  ].filter((item): item is string => Boolean(item));

  if (items.length === 0) {
    return null;
  }

  return (
    <article className="mb-3.5 rounded-[20px] border border-line bg-gradient-to-br from-[#f7f3fc] to-white p-4">
      <p className="m-0 text-[10px] font-extrabold text-accent-dark">GROUP CONTEXT</p>
      <h3 className="m-0 mt-0.5 font-serif text-xl text-ink">この人が属する団体の共通情報</h3>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {items.map((item) => (
          <Chip key={item}>{item}</Chip>
        ))}
      </div>
    </article>
  );
}
