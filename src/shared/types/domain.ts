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

export type GroupSharedInfo = {
  breakfastTime?: string;
  schedules?: string[];
  servicePreferences?: string[];
  notes?: string;
};

export type Group = {
  id: string;
  name: string;
  representativeGuestId?: string;
  stayPeriod: StayPeriod;
  sharedInfo: GroupSharedInfo;
  members: GuestSummary[];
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
  lastBulkInputText?: string;
};

export type Guest = {
  id: string;
  groupId?: string;
  displayName: string;
  roomNumber?: string;
  profile: GuestProfile;
};

export type UpdateGuestInput = {
  roomNumber?: string;
  profile: GuestProfile;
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
