import { useQuery } from "@tanstack/react-query";
import { getGroupRepository } from "@/app/config/repositories";
import { queryKeys } from "@/shared/constants/queryKeys";

export function useGroup(groupId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.group(groupId ?? ""),
    queryFn: () => getGroupRepository().getGroup(groupId as string),
    enabled: Boolean(groupId),
  });
}
