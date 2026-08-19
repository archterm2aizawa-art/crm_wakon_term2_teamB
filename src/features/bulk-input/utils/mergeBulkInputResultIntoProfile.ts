import type { GuestProfile } from "@/shared/types/domain";
import type { BulkInputResult } from "@/features/bulk-input/types";

function mergeUnique(existing: string[] | undefined, additions: string[] | undefined): string[] {
  const merged = new Set([...(existing ?? []), ...(additions ?? [])]);
  return Array.from(merged);
}

function formatScheduleAsNote(schedule: BulkInputResult["schedule"]): string[] {
  if (!schedule || schedule.length === 0) {
    return [];
  }
  return schedule.map((item) => `${item.time} ${item.action}`);
}

// BulkInputRepositoryが返した抽出結果を、既存のGuestProfileへ非破壊でマージする。
// GuestProfileにtransport/schedule専用フィールドがないため、
// transportPreferencesはservicePreferencesへ、scheduleはnotesへ統合する。
export function mergeBulkInputResultIntoProfile(
  currentProfile: GuestProfile,
  bulkInputResult: BulkInputResult,
): GuestProfile {
  const scheduleNotes = formatScheduleAsNote(bulkInputResult.schedule);
  const mergedServicePreferences = mergeUnique(currentProfile.servicePreferences, [
    ...(bulkInputResult.servicePreferences ?? []),
    ...(bulkInputResult.transportPreferences ?? []),
  ]);

  const existingNotes = currentProfile.notes?.trim() ? [currentProfile.notes.trim()] : [];
  const mergedNotes = [...existingNotes, ...scheduleNotes].join("\n");

  return {
    ...currentProfile,
    foodRestrictions: mergeUnique(currentProfile.foodRestrictions, bulkInputResult.foodRestrictions),
    servicePreferences: mergedServicePreferences,
    notes: mergedNotes || undefined,
  };
}
