import type { BulkInputResult } from "@/features/bulk-input/types";

export interface BulkInputRepository {
  submit(guestId: string, text: string): Promise<BulkInputResult>;
}
