import { useQuery } from "@tanstack/react-query";
import { getConversationRepository } from "@/app/config/repositories";
import { queryKeys } from "@/shared/constants/queryKeys";

export function useConversationThreads() {
  return useQuery({
    queryKey: queryKeys.conversationThreads,
    queryFn: () => getConversationRepository().listThreads(),
  });
}
