import type { GroupRepository } from "@/features/groups/api/groupRepository";
import type { Group } from "@/shared/types/domain";
import type { StorageAdapter } from "@/shared/utils/storage";
import { mockNetworkDelay } from "@/shared/utils/delay";
import { seedGroups } from "@/mocks/data/groups";
import { readOrSeed } from "@/mocks/repositories/seedHelper";

const STORAGE_KEY = "wakon.groups";

export class MockGroupRepository implements GroupRepository {
  constructor(private readonly storage: StorageAdapter) {}

  async listGroups(): Promise<Group[]> {
    await mockNetworkDelay();
    return readOrSeed(this.storage, STORAGE_KEY, seedGroups);
  }

  async getGroup(groupId: string): Promise<Group> {
    await mockNetworkDelay();
    const groups = readOrSeed(this.storage, STORAGE_KEY, seedGroups);
    const group = groups.find((candidate) => candidate.id === groupId);
    if (!group) {
      throw new Error(`Group not found: ${groupId}`);
    }
    return group;
  }
}
