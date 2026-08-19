import { useNavigate } from "react-router-dom";
import { useUiStore } from "@/app/store/uiStore";
import { ConversationHistoryList } from "@/features/conversations/components/ConversationHistoryList";
import { AccountMenu } from "@/features/account/components/AccountMenu";

export function SideMenu() {
  const isOpen = useUiStore((state) => state.isSideMenuOpen);
  const closeSideMenu = useUiStore((state) => state.closeSideMenu);
  const navigate = useNavigate();

  const jumpTo = (path: string) => {
    closeSideMenu();
    navigate(path);
  };

  return (
    <>
      <div
        aria-hidden={!isOpen}
        onClick={closeSideMenu}
        className={`absolute inset-0 z-40 bg-[#1f1433]/34 transition-opacity ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-label="メニュー"
        className={`absolute inset-y-0 right-0 z-50 flex w-[84%] max-w-sm flex-col bg-surface-paper shadow-2xl transition-transform duration-200 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="min-h-0 flex-1 overflow-y-auto px-4.5 pb-4.5 pt-7">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="m-0 text-[10px] font-extrabold tracking-[0.18em] text-accent">SIDE MENU</p>
              <h2 className="m-0 mt-1 font-serif text-[23px] text-ink">AI履歴</h2>
            </div>
            <button
              type="button"
              onClick={closeSideMenu}
              aria-label="メニューを閉じる"
              className="flex h-[34px] w-[34px] items-center justify-center rounded-[14px] border border-line text-muted"
            >
              ×
            </button>
          </div>
          <p className="mb-3.5 mt-2.5 text-[11px] leading-relaxed text-muted">
            AI会話は「この人」単位で保存されます。
          </p>

          <div className="mb-3.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => jumpTo("/groups")}
              className="rounded-xl bg-accent-light py-2.5 text-[11px] font-extrabold text-accent-dark"
            >
              団体一覧
            </button>
            <button
              type="button"
              onClick={() => jumpTo("/knowledge")}
              className="rounded-xl bg-accent-light py-2.5 text-[11px] font-extrabold text-accent-dark"
            >
              Knowledge検索
            </button>
          </div>

          <ConversationHistoryList onSelectThread={closeSideMenu} />
        </div>

        <AccountMenu onNavigate={closeSideMenu} />
      </aside>
    </>
  );
}
