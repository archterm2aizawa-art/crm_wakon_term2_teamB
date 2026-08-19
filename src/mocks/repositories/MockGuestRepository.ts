import type { GuestRepository } from "@/features/guests/api/guestRepository";
import type { Guest, UpdateGuestInput } from "@/shared/types/domain";
import type { StorageAdapter } from "@/shared/utils/storage";
import { mockNetworkDelay } from "@/shared/utils/delay";
import { seedGuests } from "@/mocks/data/guests";
import { readOrSeed } from "@/mocks/repositories/seedHelper";

const STORAGE_KEY = "wakon.guests";

export class MockGuestRepository implements GuestRepository {
  constructor(private readonly storage: StorageAdapter) {}

  async getGuest(guestId: string): Promise<Guest> {
    await mockNetworkDelay();
    const guests = readOrSeed(this.storage, STORAGE_KEY, seedGuests);
    const guest = guests.find((candidate) => candidate.id === guestId);
    if (!guest) {
      throw new Error(`Guest not found: ${guestId}`);
    }
    return guest;
  }

  async updateGuest(guestId: string, input: UpdateGuestInput): Promise<Guest> {
    await mockNetworkDelay();
    const guests = readOrSeed(this.storage, STORAGE_KEY, seedGuests);
    const targetIndex = guests.findIndex((candidate) => candidate.id === guestId);
    if (targetIndex === -1) {
      throw new Error(`Guest not found: ${guestId}`);
    }

    const updatedGuest: Guest = {
      ...guests[targetIndex],
      roomNumber: input.roomNumber ?? guests[targetIndex].roomNumber,
      profile: input.profile,
    };

    const updatedGuests = [...guests];
    updatedGuests[targetIndex] = updatedGuest;
    this.storage.write(STORAGE_KEY, updatedGuests);

    return updatedGuest;
  }
}
