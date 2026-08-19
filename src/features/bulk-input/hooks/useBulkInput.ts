import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getBulkInputRepository, getGuestRepository } from "@/app/config/repositories";
import { queryKeys } from "@/shared/constants/queryKeys";
import { mergeBulkInputResultIntoProfile } from "@/features/bulk-input/utils/mergeBulkInputResultIntoProfile";
import type { Guest } from "@/shared/types/domain";

// 本番ではFlaskがLLM抽出結果をそのままGuest Profileへ反映する（SKILL.md §14）。
// Demoではバックエンドが存在しないため、抽出後のGuest Profile更新をこのHookが担う。
export function useBulkInput(guestId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (text: string) => {
      const bulkInputResult = await getBulkInputRepository().submit(guestId, text);
      const currentGuest = queryClient.getQueryData<Guest>(queryKeys.guest(guestId));
      const guest = currentGuest ?? (await getGuestRepository().getGuest(guestId));

      const mergedProfile = mergeBulkInputResultIntoProfile(guest.profile, bulkInputResult);
      return getGuestRepository().updateGuest(guestId, {
        roomNumber: guest.roomNumber,
        profile: { ...mergedProfile, lastBulkInputText: text },
      });
    },
    onSuccess: (updatedGuest) => {
      queryClient.setQueryData(queryKeys.guest(guestId), updatedGuest);
    },
  });
}
