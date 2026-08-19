import type { BulkInputResult } from "@/features/bulk-input/types";

// TODO:
// ProductionではFlaskバックエンド上のLLM Structured Extractionで
// 自然文からGuest Profile更新項目を抽出する（SKILL.md §15 参照）。
// Demo段階ではキーワードマッチによる簡易抽出に留める。

const FOOD_RESTRICTION_PATTERNS = [
  /([^\s。、]{1,10}アレルギー)/g,
  /([^\s。、]{1,10}NG)/g,
];

const TRANSPORT_KEYWORDS: Array<{ keyword: string; label: string }> = [
  { keyword: "タクシー", label: "タクシー希望" },
  { keyword: "送迎", label: "送迎希望" },
  { keyword: "レンタカー", label: "レンタカー希望" },
];

const SERVICE_KEYWORDS: Array<{ keyword: string; label: string }> = [
  { keyword: "静か", label: "静かな案内" },
  { keyword: "短め", label: "短めの説明" },
  { keyword: "手短", label: "短めの説明" },
  { keyword: "ゆっくり", label: "ゆっくりした案内" },
  { keyword: "まとめて", label: "まとめて説明" },
];

const SCHEDULE_TIME_PATTERN = /(\d{1,2})\s*時/;
const SCHEDULE_ACTION_KEYWORDS: Array<{ keyword: string; action: string }> = [
  { keyword: "空港", action: "空港へ出発" },
  { keyword: "チェックアウト", action: "チェックアウト" },
  { keyword: "出発", action: "出発" },
];

function extractFoodRestrictions(text: string): string[] {
  const matches = new Set<string>();
  for (const pattern of FOOD_RESTRICTION_PATTERNS) {
    for (const match of text.matchAll(pattern)) {
      matches.add(match[1]);
    }
  }
  return Array.from(matches);
}

function extractTransportPreferences(text: string): string[] {
  return TRANSPORT_KEYWORDS.filter(({ keyword }) => text.includes(keyword)).map(
    ({ label }) => label,
  );
}

function extractServicePreferences(text: string): string[] {
  return SERVICE_KEYWORDS.filter(({ keyword }) => text.includes(keyword)).map(
    ({ label }) => label,
  );
}

function extractSchedule(text: string): BulkInputResult["schedule"] {
  const timeMatch = text.match(SCHEDULE_TIME_PATTERN);
  const actionMatch = SCHEDULE_ACTION_KEYWORDS.find(({ keyword }) => text.includes(keyword));

  if (!timeMatch || !actionMatch) {
    return [];
  }

  const hour = timeMatch[1].padStart(2, "0");
  return [{ time: `${hour}:00`, action: actionMatch.action }];
}

export function extractBulkInputResult(text: string): BulkInputResult {
  return {
    foodRestrictions: extractFoodRestrictions(text),
    transportPreferences: extractTransportPreferences(text),
    schedule: extractSchedule(text),
    servicePreferences: extractServicePreferences(text),
  };
}
