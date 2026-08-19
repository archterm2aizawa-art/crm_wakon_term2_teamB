import { useQuery } from "@tanstack/react-query";
import { getGroupRepository } from "@/app/config/repositories";
import { queryKeys } from "@/shared/constants/queryKeys";

export function useGroups() {
  return useQuery({
    queryKey: queryKeys.groups,
    queryFn: () => getGroupRepository().listGroups(),
  });
}
