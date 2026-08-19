export type KnowledgeCategory =
  | "country"
  | "religion"
  | "culture"
  | "hotel"
  | "restaurant"
  | "tourism"
  | "accessibility";

export type KnowledgeArticle = {
  id: string;
  category: KnowledgeCategory;
  title: string;
  summary: string;
  details: string;
  caution?: string[];
  ngActions?: string[];
  tags: string[];
};

export type KnowledgeAttributeType =
  | "country"
  | "religion"
  | "language"
  | "dietary"
  | "accessibility";

export type KnowledgeAttribute = {
  type: KnowledgeAttributeType;
  value: string;
};

export type KnowledgeSearchRequest = {
  attributes: KnowledgeAttribute[];
};
