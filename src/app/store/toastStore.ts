import { create } from "zustand";

// 保存成功などの一過性フィードバックは、トースト表示という横断的なUI状態のため
// Zustandで管理する（SKILL.md §33の方針に沿ったLocal/横断UI State）。
type ToastStore = {
  message: string | null;
  showToast: (message: string) => void;
};

let hideTimeoutId: ReturnType<typeof setTimeout> | undefined;

export const useToastStore = create<ToastStore>((set) => ({
  message: null,
  showToast: (message) => {
    set({ message });
    clearTimeout(hideTimeoutId);
    hideTimeoutId = setTimeout(() => set({ message: null }), 2200);
  },
}));
