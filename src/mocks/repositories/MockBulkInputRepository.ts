import type { BulkInputRepository } from "@/features/bulk-input/api/bulkInputRepository";
import type { BulkInputResult } from "@/features/bulk-input/types";
import { mockNetworkDelay } from "@/shared/utils/delay";
import { extractBulkInputResult } from "@/mocks/repositories/extractBulkInputResult";

export class MockBulkInputRepository implements BulkInputRepository {
  async submit(_guestId: string, text: string): Promise<BulkInputResult> {
    await mockNetworkDelay();
    return extractBulkInputResult(text);
  }
}
