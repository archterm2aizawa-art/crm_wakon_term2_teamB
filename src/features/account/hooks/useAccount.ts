import { useQuery } from "@tanstack/react-query";
import { getAccountRepository } from "@/app/config/repositories";
import { queryKeys } from "@/shared/constants/queryKeys";

export function useAccount() {
  return useQuery({
    queryKey: queryKeys.account,
    queryFn: () => getAccountRepository().getCurrentAccount(),
  });
}
