import type { UserAccount } from "@/shared/types/domain";

export interface AccountRepository {
  getCurrentAccount(): Promise<UserAccount>;
}
