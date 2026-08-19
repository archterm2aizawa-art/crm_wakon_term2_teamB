import { create } from "zustand";

// Drawer開閉はどのページからも参照される横断的なUI状態のため、Zustandで管理する。
// SKILL.md §33: Modal/Drawer開閉/選択中タブ等はLocal Stateでよいという方針に沿う。
type UiStore = {
  isSideMenuOpen: boolean;
  openSideMenu: () => void;
  closeSideMenu: () => void;
};

export const useUiStore = create<UiStore>((set) => ({
  isSideMenuOpen: false,
  openSideMenu: () => set({ isSideMenuOpen: true }),
  closeSideMenu: () => set({ isSideMenuOpen: false }),
}));
