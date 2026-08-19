import type { AccountRepository } from "@/features/account/api/accountRepository";
import type { UserAccount } from "@/shared/types/domain";
import { mockNetworkDelay } from "@/shared/utils/delay";
import { seedAccount } from "@/mocks/data/account";

export class MockAccountRepository implements AccountRepository {
  async getCurrentAccount(): Promise<UserAccount> {
    await mockNetworkDelay();
    return seedAccount;
  }
}
