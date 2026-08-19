import { useQuery } from "@tanstack/react-query";
import { getGuestRepository } from "@/app/config/repositories";
import { queryKeys } from "@/shared/constants/queryKeys";

export function useGuest(guestId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.guest(guestId ?? ""),
    queryFn: () => getGuestRepository().getGuest(guestId as string),
    enabled: Boolean(guestId),
  });
}
