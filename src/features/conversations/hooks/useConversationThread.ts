import { useQuery } from "@tanstack/react-query";
import { getConversationRepository } from "@/app/config/repositories";
import { queryKeys } from "@/shared/constants/queryKeys";

export function useConversationThread(guestId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.conversationThread(guestId ?? ""),
    queryFn: () => getConversationRepository().getThread(guestId as string),
    enabled: Boolean(guestId),
  });
}
