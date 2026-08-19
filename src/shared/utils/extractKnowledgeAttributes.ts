import type { Guest } from "@/shared/types/domain";
import type { KnowledgeAttribute } from "@/features/knowledge/types";

// Knowledge APIへPIIを送らないため、Guest全体ではなく
// 匿名化可能な属性（国籍・宗教・言語・食事区分・アクセシビリティ）だけを抽出する。
// guestId / displayName / roomNumber はここで意図的に落とす。
export function extractKnowledgeAttributes(guest: Guest): KnowledgeAttribute[] {
  const attributes: KnowledgeAttribute[] = [];
  const { profile } = guest;

  if (profile.nationality) {
    attributes.push({ type: "country", value: profile.nationality });
  }

  if (profile.religion) {
    attributes.push({ type: "religion", value: profile.religion });
  }

  profile.languages?.forEach((language) => {
    attributes.push({ type: "language", value: language });
  });

  profile.foodRestrictions?.forEach((restriction) => {
    attributes.push({ type: "dietary", value: restriction });
  });

  profile.mobilityPreferences?.forEach((mobilityPreference) => {
    attributes.push({ type: "accessibility", value: mobilityPreference });
  });

  return attributes;
}
