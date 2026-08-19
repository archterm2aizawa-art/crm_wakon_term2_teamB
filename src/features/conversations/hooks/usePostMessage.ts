import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getConversationRepository } from "@/app/config/repositories";
import { queryKeys } from "@/shared/constants/queryKeys";

export function usePostMessage(guestId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) => getConversationRepository().postMessage(guestId, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.conversationThread(guestId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.conversationThreads });
    },
  });
}
