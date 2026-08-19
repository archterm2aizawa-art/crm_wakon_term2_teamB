import { GroupMemberCard } from "@/features/groups/components/GroupMemberCard";
import { SectionHeading } from "@/shared/components/SectionHeading";
import type { GuestSummary } from "@/shared/types/domain";

export function GroupMemberList({ members }: { members: GuestSummary[] }) {
  return (
    <section>
      <SectionHeading label="メンバー一覧" count={`${members.length}名`} />
      <div className="grid gap-2.5">
        {members.map((member) => (
          <GroupMemberCard key={member.id} member={member} />
        ))}
      </div>
    </section>
  );
}
