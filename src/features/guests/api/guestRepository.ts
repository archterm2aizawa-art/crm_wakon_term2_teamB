import type { Guest, UpdateGuestInput } from "@/shared/types/domain";

export interface GuestRepository {
  getGuest(guestId: string): Promise<Guest>;
  updateGuest(guestId: string, input: UpdateGuestInput): Promise<Guest>;
}
