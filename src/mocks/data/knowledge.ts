import type { KnowledgeArticle } from "@/features/knowledge/types";

export const seedKnowledgeArticles: KnowledgeArticle[] = [
  {
    id: "kb-germany",
    category: "country",
    title: "Germany",
    summary: "ドイツ出身のお客様に関する一般的な文化背景。",
    details:
      "時間厳守を重視する傾向があるとされます。あくまで一般的傾向であり、本人の希望を優先して確認してください。",
    tags: ["Germany", "country"],
  },
  {
    id: "kb-islam",
    category: "religion",
    title: "Islam",
    summary: "イスラム文化における一般的な食事・礼拝への配慮。",
    details:
      "食事面ではハラール対応や豚肉・アルコールを避ける場合があります。礼拝時間への配慮が必要な場合があります。",
    caution: ["本人へ食事制限の詳細を必ず確認する", "断定的な提案を避ける"],
    ngActions: ["確認なしに豚肉・アルコールを含む料理を提供する"],
    tags: ["Islam", "religion", "halal"],
  },
  {
    id: "kb-halal",
    category: "culture",
    title: "Halal",
    summary: "ハラール食に関する一般知識。",
    details:
      "ハラール認証食材や調理器具の共用可否など、施設ごとに対応可能範囲が異なります。事前確認を推奨します。",
    tags: ["halal", "food", "culture"],
  },
  {
    id: "kb-accessibility",
    category: "accessibility",
    title: "Accessibility",
    summary: "車椅子利用等、館内移動に関する一般配慮事項。",
    details:
      "客室・レストラン・エレベーター動線のバリアフリー状況を事前に確認し、案内時は段差や導線を具体的に伝えます。",
    tags: ["accessibility", "wheelchair"],
  },
  {
    id: "kb-vegan",
    category: "culture",
    title: "Vegan",
    summary: "ヴィーガン対応に関する一般知識。",
    details:
      "動物由来食材・出汁を含む料理を避ける場合があります。厨房への確認を推奨します。",
    tags: ["vegan", "food"],
  },
  {
    id: "kb-hotel-checkin",
    category: "hotel",
    title: "団体客のチェックイン",
    summary: "団体客チェックイン時のホテル内マニュアル。",
    details:
      "代表者へまとめて説明し、個別の希望（静かな案内等）がある場合は担当スタッフ間で共有します。",
    tags: ["hotel", "checkin", "group"],
  },
  {
    id: "kb-tourism-rain",
    category: "tourism",
    title: "雨の日の東京観光",
    summary: "雨天時に案内しやすい屋内中心の観光情報。",
    details:
      "美術館・商業施設・屋内型アトラクションなど、天候に左右されない観光先を複数用意しておくと案内がスムーズです。",
    tags: ["tourism", "tokyo", "rain"],
  },
  {
    id: "kb-restaurant-manner",
    category: "restaurant",
    title: "レストラン接客マニュアル",
    summary: "食事制限がある場合のレストラン接客上の注意点。",
    details:
      "アレルギーや宗教上の食事制限を厨房へ正確に伝達し、提供前に本人へ最終確認を行います。",
    ngActions: ["確認を省略して提供する"],
    tags: ["restaurant", "manner"],
  },
];
