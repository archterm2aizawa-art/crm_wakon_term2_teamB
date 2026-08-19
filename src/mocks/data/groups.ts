import type { Group } from "@/shared/types/domain";

export const seedGroups: Group[] = [
  {
    id: "group-a",
    name: "A様御一行",
    representativeGuestId: "guest-a",
    stayPeriod: {
      checkInDate: "2026-08-18",
      checkOutDate: "2026-08-20",
    },
    sharedInfo: {
      breakfastTime: "7:00",
      schedules: ["観光予定あり"],
      servicePreferences: ["チェックインはまとめて説明", "静かな案内を希望"],
      notes: "",
    },
    members: [
      { id: "guest-a", displayName: "A 様", roomNumber: "1208", tags: ["牛乳アレルギー", "甘党"] },
      { id: "guest-b", displayName: "B 様", roomNumber: "1208", tags: ["辛いものNG"] },
      { id: "guest-c", displayName: "C 様", roomNumber: "1209", tags: ["翌朝6時空港", "タクシー希望"] },
    ],
  },
];
