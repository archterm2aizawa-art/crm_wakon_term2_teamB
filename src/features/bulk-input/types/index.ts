export type BulkInputScheduleItem = {
  time: string;
  action: string;
};

export type BulkInputResult = {
  foodRestrictions?: string[];
  transportPreferences?: string[];
  schedule?: BulkInputScheduleItem[];
  servicePreferences?: string[];
};
