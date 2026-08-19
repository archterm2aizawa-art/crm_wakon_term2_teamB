import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getGuestRepository } from "@/app/config/repositories";
import { queryKeys } from "@/shared/constants/queryKeys";
import type { UpdateGuestInput } from "@/shared/types/domain";

export function useUpdateGuest(guestId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateGuestInput) => getGuestRepository().updateGuest(guestId, input),
    onSuccess: (updatedGuest) => {
      queryClient.setQueryData(queryKeys.guest(guestId), updatedGuest);
    },
  });
}
