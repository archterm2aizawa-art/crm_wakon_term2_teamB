import type { Group } from "@/shared/types/domain";

export interface GroupRepository {
  listGroups(): Promise<Group[]>;
  getGroup(groupId: string): Promise<Group>;
}
