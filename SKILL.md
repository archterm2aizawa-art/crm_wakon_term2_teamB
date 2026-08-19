---
name: wakon-ai-development
description: >
  ホテルコンシェルジュ向けWebアプリ「WAKON AI」を開発するための統合開発スキル。
  React + TypeScriptのデモ実装を中心に、将来のFlaskバックエンド、PostgreSQL、
  生成AI、RAG / Knowledge Base、認証、権限管理、外部ホテルシステム連携まで見据える。
---

# WAKON AI Development Skill

## 0. このファイルの役割

この `SKILL.md` を、WAKON AIプロジェクトにおける設計・実装判断の基準として扱うこと。

短期的に実装しやすい方法と、長期的に保守しやすい方法が衝突した場合は、
過剰設計にならない範囲で後者を優先する。

ただし、将来必要になるかもしれないという理由だけで不要な抽象化を大量に追加しない。

現在必要な責務分離を行い、
将来Mock実装からFlask APIへ置き換えられる境界を明確にする。

---

# 1. Product Purpose

WAKON AIは、ホテル・宿泊施設のコンシェルジュスタッフ向けWebアプリである。

主な目的は以下。

- 団体客の情報を管理する
- 団体共通情報と個人差を分離して把握する
- 各顧客について必要な情報を素早く検索する
- 顧客ごとにAIへ相談する
- ホテル共通知識・国・宗教・文化・接客NG行動などをKnowledge Baseから取得する
- 接客中に得た自然文情報をまとめて入力し、将来的にAIでラベリングして顧客情報へ自動反映する

現段階ではデモアプリだが、将来的には以下へ拡張可能な構造にする。

- 多数ホテル
- 多数スタッフ
- 多数顧客
- 団体客
- Flask Backend
- PostgreSQL
- 生成AI
- RAG / Vector Search
- 認証
- 権限管理
- Audit Log
- PMS / CRM / 予約システム連携
- 多言語対応

---

# 2. Core Product Concept

WAKON AIには大きく3つの情報レイヤーが存在する。

## 2.1 Group Context

団体全体に共通する情報。

例：

- 朝食 7:00
- 観光予定あり
- チェックインはまとめて説明
- 静かな案内を希望

## 2.2 Guest Fact

特定人物に紐づく本人情報。

例：

- 牛乳アレルギー
- 甘党
- 翌朝6時に空港へ出発
- タクシー希望

## 2.3 Knowledge Context

国・宗教・文化・ホテルマニュアルなどから取得する一般Knowledge。

例：

- Germany
- Islam
- Halal
- Accessibility
- 接客NG行動
- ホテル内ルール

重要：

`Guest Fact` と `Knowledge Context` は明確に区別する。

Knowledgeは本人の事実ではなく、一般的な参考情報である。

---

# 3. Main User Flow

基本導線は以下。

```text
団体一覧
  ↓
団体詳細
  ↓
メンバー一覧
  ↓
個人詳細
  ↓
この人についてAIに相談
```

AI相談の単位は必ず「人物」とする。

禁止：

```text
この団体についてAIに相談
```

使用：

```text
この人についてAIに相談
```

団体情報はPerson AIが参照するContextの一部として扱う。

---

# 4. Technology Stack

## Frontend

必須：

- React
- TypeScript
- Vite
- React Router
- TanStack Query
- React Hook Form
- Zod

推奨：

- CSS Modules または Tailwind CSS
- Zustand または React Context
- MSW
- ESLint
- Prettier

JavaScriptではなくTypeScriptを使用する。

`any` は原則禁止。

やむを得ず使用する場合は理由をコメントに残す。

## Future Backend

将来以下を想定する。

- Python
- Flask
- Flask Blueprint
- App Factory Pattern
- SQLAlchemy
- Alembic
- PostgreSQL

---

# 5. Frontend Architecture Principle

React Componentとデータ取得処理を密結合させない。

基本依存関係：

```text
Page / Component
      ↓
Custom Hook
      ↓
Repository Interface
      ↓
Repository Implementation
      ↓
Mock / REST API
```

React Componentから直接 `fetch()` を呼ばない。

React Componentから直接 `localStorage` を触らない。

---

# 6. Recommended Folder Structure

```text
src/
├── app/
│   ├── router/
│   ├── providers/
│   └── config/
│
├── features/
│   ├── groups/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── types/
│   │
│   ├── guests/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── types/
│   │
│   ├── conversations/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── types/
│   │
│   ├── knowledge/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── types/
│   │
│   ├── bulk-input/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── types/
│   │
│   └── account/
│       ├── api/
│       ├── components/
│       ├── pages/
│       └── types/
│
├── shared/
│   ├── api/
│   ├── components/
│   ├── hooks/
│   ├── types/
│   ├── utils/
│   └── constants/
│
└── mocks/
    ├── handlers/
    ├── repositories/
    └── data/
```

巨大な `App.tsx` や巨大なPage Componentを作らない。

---

# 7. Domain Models

最低限以下を定義する。

```ts
export type Group = {
  id: string;
  name: string;
  representativeGuestId?: string;
  stayPeriod: StayPeriod;
  sharedInfo: GroupSharedInfo;
  members: GuestSummary[];
};

export type StayPeriod = {
  checkInDate: string;
  checkOutDate: string;
};

export type GuestSummary = {
  id: string;
  displayName: string;
  roomNumber?: string;
  tags: string[];
};

export type Guest = {
  id: string;
  groupId?: string;
  displayName: string;
  roomNumber?: string;
  profile: GuestProfile;
};

export type GuestProfile = {
  nationality?: string;
  religion?: string;
  languages?: string[];
  foodRestrictions?: string[];
  preferences?: string[];
  dislikes?: string[];
  servicePreferences?: string[];
  mobilityPreferences?: string[];
  restaurantPreferences?: string[];
  activityPreferences?: string[];
  roomPreferences?: string[];
  anniversary?: string;
  notes?: string;
};

export type GroupSharedInfo = {
  breakfastTime?: string;
  schedules?: string[];
  servicePreferences?: string[];
  notes?: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
};

export type ConversationThread = {
  id: string;
  guestId: string;
  messages: ChatMessage[];
  updatedAt: string;
};

export type UserAccount = {
  id: string;
  displayName: string;
  role: string;
  hotelId: string;
  avatarUrl?: string;
};
```

---

# 8. Group List Page

団体一覧では以下を表示する。

- 団体名
- 代表者
- 人数
- 使用客室
- 宿泊期間

例：

```text
A様御一行

代表 A様
3名
Room 1208 / 1209
```

選択すると `GroupDetailPage` へ遷移する。

---

# 9. Group Detail Page

表示例：

```text
A様御一行

3名
Room 1208 / 1209
8/18 - 8/20
```

## Group Shared Information

例：

```text
朝食 7:00
観光あり
チェックイン一括説明
静かな案内
```

その下にメンバー一覧。

```text
A様
Room 1208

[牛乳アレルギー]
[甘党]

B様
Room 1208

[辛いものNG]

C様
Room 1209

[早朝出発]
```

人物を選択すると `GuestDetailPage` へ遷移する。

---

# 10. Guest Detail Page

v6の個人顧客画面を基本イメージとする。

表示：

```text
A 様
Room 1208
A様御一行
```

その下に以下。

## Group Context

```text
朝食 7:00
観光あり
静かな案内
```

## Personal Information

```text
食事・制限
牛乳アレルギー

移動・行動
未入力

接客上の注意
静かな案内

追記メモ
...
```

---

# 11. Guest Profile Editing

以下の項目を編集可能にする。

- 食事・制限
- 移動・行動
- 接客上の注意
- 記念日
- 好み
- 苦手
- アクティビティ
- レストラン
- 客室
- その他メモ

未入力項目も編集可能にする。

フォームは `React Hook Form + Zod` を使用する。

---

# 12. Bulk Input

Guest Detailに `まとめて入力` ボタンを配置する。

押すとModalを開く。

Modalには大きなTextareaを配置。

例：

```text
牛乳アレルギーがあります。
明日は朝6時に空港へ行くためタクシー希望。
説明は短めで静かにお願いしたいです。
```

これを一括送信できる。

---

# 13. Voice Input

Bulk Input Modalにはマイクボタンを配置する。

デモではWeb Speech APIを使用してよい。

ただしUI Componentへ音声認識処理を直接埋め込みすぎない。

推奨：

```text
useSpeechRecognition()
```

---

# 14. Bulk Input Architecture

本番想定：

```text
BulkInputModal
      ↓
useBulkInput()
      ↓
BulkInputRepository
      ↓
POST /api/v1/guests/:guestId/bulk-input
      ↓
Flask
      ↓
LLM Structured Extraction
      ↓
Validation
      ↓
Guest Profile Update
```

DemoではMock Repositoryを使用する。

---

# 15. Bulk Input API

将来：

```http
POST /api/v1/guests/{guestId}/bulk-input
```

Request：

```json
{
  "text": "牛乳アレルギーがあります。明日は朝6時に..."
}
```

Response例：

```json
{
  "foodRestrictions": [
    "milk allergy"
  ],
  "transportPreferences": [
    "taxi"
  ],
  "schedule": [
    {
      "time": "06:00",
      "action": "airport departure"
    }
  ],
  "servicePreferences": [
    "quiet explanation",
    "short explanation"
  ]
}
```

React Component内で文字列分類ロジックを本番仕様として実装しない。

---

# 16. Knowledge Base

Knowledge Baseはホテルスタッフ向けWiki / RAG。

検索例：

```text
アメリカ
イスラム
ドイツ
ハラール
ヴィーガン
車椅子対応
雨の日の東京観光
団体客のチェックイン
```

扱うKnowledge：

- 国
- 宗教
- 文化
- 食文化
- ホテルマニュアル
- 接客マニュアル
- レストラン
- 観光
- Accessibility
- NG行動
- トラブル対応

---

# 17. Knowledge Article Model

```ts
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
```

---

# 18. GuestとKnowledgeの連携

Knowledge Baseは個人情報そのものとは切り離す。

ただし、Guestの属性から関連Knowledgeを取得し、Person AI Contextへ利用する。

Flow：

```text
Guest
  ↓
Knowledge Attribute Extraction
  ↓
PII Removal
  ↓
Knowledge Search
  ↓
Knowledge Context
  ↓
Person AI
```

---

# 19. Knowledgeへ送信可能な属性

送信可能：

- nationality
- religion
- language
- dietary category
- accessibility needs

送信禁止：

- guestId
- name
- roomNumber
- email
- phone
- reservationId

---

# 20. Knowledge Search Request

Guest Objectそのものを `KnowledgeRepository` へ渡さない。

禁止：

```ts
knowledgeRepository.search(guest);
```

使用：

```ts
export type KnowledgeAttribute = {
  type:
    | "country"
    | "religion"
    | "language"
    | "dietary"
    | "accessibility";

  value: string;
};

export type KnowledgeSearchRequest = {
  attributes: KnowledgeAttribute[];
};
```

例：

```ts
const attributes = extractKnowledgeAttributes(guest);

await knowledgeRepository.search({
  attributes,
});
```

コメント例：

```ts
// Knowledge APIへPIIを送らないため、
// Guest全体ではなく匿名化可能な属性だけを抽出する。
const attributes = extractKnowledgeAttributes(guest);
```

---

# 21. KnowledgeとGuest Factを区別する

UI上でも明確に分ける。

例：

```text
[Guest]
牛乳アレルギー

[Group]
朝食7時

[Knowledge]
イスラム文化：食事上の一般的配慮
```

Knowledgeは本人Factではない。

---

# 22. Knowledge利用時の原則

Knowledgeから本人の行動を断定しない。

悪い：

```text
イスラム教なので豚肉を食べません。
```

良い：

```text
イスラム文化では豚肉を避ける場合があります。
本人へ希望を確認してください。
```

国籍・宗教は「決めつけ」に使わない。

一般Knowledgeとして扱う。

---

# 23. Person AI

Guest Detail右下にFloating Action Buttonを配置。

表示：

```text
✦

この人についてAIに相談

団体共通情報と個別情報を参照
```

紫色で目立たせる。

---

# 24. Person AI Context

Person AIは以下を参照する。

```text
Guest Facts
+
Group Shared Information
+
Knowledge Context
```

---

# 25. AI Context Chips

入力欄周辺に日本語入力の変換候補のようなChip UIを表示する。

例：

```text
[Group: 朝食7時]

[Guest: 牛乳アレルギー]

[Guest: 甘党]

[Knowledge: Islam]

[Knowledge: Germany]
```

Group / Guest / Knowledgeの種類をUIで区別する。

---

# 26. AI Conversation

ChatGPTのようなThread形式。

例：

```text
User

この人におすすめの夕食を提案して


AI

牛乳アレルギーが本人情報として登録されています。

またIslamに関する一般Knowledgeでは、
食事制限への配慮が必要な場合があります。

本人へ最終確認した上で、
以下の候補が考えられます。

1. ...
2. ...
3. ...
```

---

# 27. Conversation Thread

基本：

```text
1 Person = 1 Thread
```

Threadタイトルは質問内容ではなく人物名中心。

例：

```text
A 様
A様御一行
最終更新 15:32
```

---

# 28. Side Menu

右上 `☰` を押すと右側からDrawerが開く。

v4のような形式を基本とする。

## Upper Area

```text
WAKON AI

個人別AI履歴
```

## History

```text
A 様
A様御一行
最終更新 15:32

B 様
A様御一行
最終更新 14:20
```

## Bottom Fixed Account Area

```text
[FD]

Front Desk Staff

Concierge

アカウント設定
```

Account部分はDrawer下部固定。

履歴部分だけスクロールする。

---

# 29. Account Model

```ts
export type UserAccount = {
  id: string;
  displayName: string;
  role: string;
  hotelId: string;
  avatarUrl?: string;
};
```

将来以下へ利用する。

- Login
- Staff Role
- Admin
- Hotel Permission
- Audit Log

---

# 30. Required Repositories

最低限以下を用意する。

```text
GroupRepository
GuestRepository
ConversationRepository
KnowledgeRepository
BulkInputRepository
AccountRepository
```

---

# 31. Repository Pattern

例：

```ts
export interface GuestRepository {
  getGuest(
    guestId: string
  ): Promise<Guest>;

  updateGuest(
    guestId: string,
    input: UpdateGuestInput
  ): Promise<Guest>;
}
```

Demo：

```text
MockGuestRepository
```

Production：

```text
ApiGuestRepository
```

UIはどちらを利用しているか意識しない。

---

# 32. Server State

TanStack Queryを利用。

例：

```text
useGroups()
useGroup()
useGuest()
useConversation()
useKnowledgeSearch()
useUpdateGuest()
useBulkInput()
```

Server由来のデータをContextへ大量保存しない。

---

# 33. Local State

以下はLocal Stateでよい。

- Modal開閉
- Drawer開閉
- 選択中タブ
- Temporary Input
- UI Filter

---

# 34. Mock Persistence

DemoではlocalStorageまたはMSWを使用してよい。

ただしComponentから直接：

```ts
localStorage.getItem(...)
```

を書かない。

RepositoryまたはStorage Adapterへ隠蔽する。

---

# 35. API Client

共通API Clientを作る。

例：

```text
shared/api/apiClient.ts
```

API Base URLはEnvironment Variableから取得。

```text
VITE_API_BASE_URL
```

---

# 36. Future REST API

想定：

```http
GET    /api/v1/groups
GET    /api/v1/groups/{groupId}

GET    /api/v1/guests/{guestId}
PATCH  /api/v1/guests/{guestId}

POST   /api/v1/guests/{guestId}/bulk-input

GET    /api/v1/guests/{guestId}/knowledge

GET    /api/v1/conversations/{guestId}
POST   /api/v1/conversations/{guestId}/messages

POST   /api/v1/knowledge/search

GET    /api/v1/account/me
```

API Versionは `/api/v1/` を使用する。

---

# 37. Future Flask Structure

```text
backend/
└── app/
    ├── api/
    │   └── v1/
    │       ├── groups.py
    │       ├── guests.py
    │       ├── conversations.py
    │       ├── knowledge.py
    │       └── bulk_input.py
    │
    ├── domain/
    ├── services/
    ├── repositories/
    ├── models/
    ├── schemas/
    ├── infrastructure/
    ├── ai/
    ├── rag/
    └── database/
```

Flask側は将来的に以下を使用する想定。

- App Factory Pattern
- Blueprint
- Service Layer
- Repository Pattern
- SQLAlchemy
- Alembic
- PostgreSQL

FrontendはBackend内部構造を知らない。

---

# 38. DTOとDomain Model

API ResponseをそのままUIに渡さない。

必要に応じて分離する。

例：

```text
GuestDto
  ↓ mapper
Guest
```

Backend API変更がUI全体へ波及しない設計にする。

---

# 39. Error States

最低限以下を実装する。

- Loading
- Empty
- Error
- Success

TanStack Queryの状態を適切にUIへ反映する。

---

# 40. UI Design

Mobile First。

ホテルコンシェルジュがスマートフォンまたは小型タブレットで利用する想定。

Design Keywords：

- Luxury
- Professional
- Simple
- AI
- Hotel Concierge

Base：

- White
- Light Gray
- Very Light Purple

Accent：

```text
#A100FF
```

Accentureを想起させる鮮やかな紫をベースとする。

ただしブランドUIをコピーしない。

---

# 41. UX Rules

重要な操作は片手で操作しやすくする。

個人詳細の：

```text
この人についてAIに相談
```

は右下Floating Action Button。

Bulk Inputも個人詳細からすぐアクセスできる。

---

# 42. Demo Data

最低限以下を用意する。

## A様御一行

Group Shared：

```text
朝食 7:00
観光あり
静かな案内
```

### Guest A

```text
A 様
Room 1208

牛乳アレルギー
甘党

Nationality:
Germany

Religion:
Islam
```

### Guest B

```text
B 様
Room 1208

辛いものNG
```

### Guest C

```text
C 様
Room 1209

翌朝6時空港
タクシー希望
```

---

# 43. Readable Code Policy

コードは『リーダブルコード』の考え方を強く意識する。

コメントを大量に書くことを目的としない。

## 43.1 Obvious Commentは禁止

悪い：

```ts
// guestIdを取得する
const guestId = guest.id;
```

不要。

## 43.2 コメントは「なぜ」を書く

良い：

```ts
// Knowledge APIへPIIを送らないため、
// Guest全体ではなく匿名化可能な属性だけを抽出する。
const knowledgeAttributes =
  extractKnowledgeAttributes(guest);
```

## 43.3 Good Naming

悪い：

```ts
const d = ...
const x = ...
const tmp = ...
```

良い：

```ts
const guestProfile
const knowledgeAttributes
const conversationThread
```

## 43.4 Boolean Naming

使用：

```text
isLoading
isEditing
hasAllergy
canEditGuest
shouldIncludeKnowledge
```

## 43.5 Function Responsibility

Functionは原則1つの役割。

悪い：

```text
handleGuest()
```

推奨：

```text
loadGuest()
updateGuestProfile()
extractKnowledgeAttributes()
openGuestConversation()
```

## 43.6 コメントで設計不良を隠さない

複雑な処理に大量コメントが必要なら、まずFunction分割やNaming改善を検討する。

## 43.7 TODO Rule

TODOには理由を書く。

良い：

```ts
// TODO:
// ProductionではFlask APIから取得する。
// Demo段階ではMock Repositoryを利用する。
```

---

# 44. Recommended Components

```text
GroupListPage
GroupCard

GroupDetailPage
GroupSharedInfoCard
GroupMemberList
GroupMemberCard

GuestDetailPage
GuestHeader
GuestGroupContext
GuestProfileForm

BulkInputButton
BulkInputModal

PersonAiPage
AiContextChips
ChatMessageList
ChatComposer

SideMenu
ConversationHistoryList
AccountMenu
```

1 Componentが以下をすべて担当しない。

- API取得
- State管理
- Validation
- Modal
- Rendering
- Data Conversion

---

# 45. Implementation Priority

## Phase 1

- Domain Model
- Frontend Architecture
- Routing

## Phase 2

- Mock Repository

## Phase 3

- Group / Guest UI

## Phase 4

- Guest Profile Editing

## Phase 5

- Bulk Input

## Phase 6

- Knowledge Linking

## Phase 7

- Person AI

## Phase 8

- Conversation History

## Phase 9

- Account UI

## Phase 10

- Flask API切替準備

---

# 46. Before Coding

いきなりコードを書き始めない。

まず以下を提示すること。

1. 要件整理
2. 画面一覧
3. Domain Model
4. Frontend Architecture
5. Folder Structure
6. Data Flow
7. Repository Interfaces
8. API Interface
9. Mock Strategy

設計を提示してから実装を開始する。

---

# 47. Required Demo Functions

完成時に最低限以下が操作可能であること。

- 団体検索
- 団体選択
- メンバー選択
- 個人詳細表示
- 個人情報編集
- 一括入力Modal
- 音声入力
- Mockラベリング
- 個人AI
- AI会話履歴
- Knowledge検索
- Knowledge属性連携
- Side Menu
- Account表示

---

# 48. Deliverables

以下を提出する。

1. React Application
2. README.md
3. Architecture説明
4. Folder Structure説明
5. Domain Model説明
6. Repository Interface説明
7. Mock → Flask切替方法
8. Backend実装時TODO

---

# 49. Critical Rules

必ず守る。

```text
AI相談は人物単位

1 Person = 1 Thread

団体情報はPerson Context

KnowledgeへPIIを送らない

属性からKnowledgeを取得する

Guest FactとKnowledgeを区別する

Knowledgeから本人の行動を断定しない

React Componentからfetchしない

React ComponentからlocalStorageを直接触らない

Repository Layerを使用する

TypeScriptを使用する

anyを原則使わない

巨大Componentを作らない

Readable Codeを意識する

コメントでは「なぜ」を説明する

Demoでも実際に操作可能にする
```

---

# 50. Final Instruction

この `SKILL.md` をプロジェクト全体の設計・実装ルールとして扱う。

短期的に書きやすいコードより、
責務が明確で、MockからFlaskへ置き換えやすい境界を優先する。

ただし過剰設計は禁止。

「将来使うかもしれない」だけを理由に、
不要なFactory、Adapter、Generic、Abstractionを大量に追加しない。

現在必要な責務分離と、
将来変更される可能性が高い境界だけを抽象化する。
