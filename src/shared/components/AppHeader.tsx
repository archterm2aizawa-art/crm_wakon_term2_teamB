import { useNavigate } from "react-router-dom";
import { useUiStore } from "@/app/store/uiStore";

export function AppHeader({
  subtitle,
  showBackButton = false,
}: {
  subtitle: string;
  showBackButton?: boolean;
}) {
  const navigate = useNavigate();
  const openSideMenu = useUiStore((state) => state.openSideMenu);

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between bg-surface-paper/95 px-5 pb-3 pt-[18px] backdrop-blur">
      <button
        type="button"
        onClick={() => navigate(-1)}
        aria-label="戻る"
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] border border-line bg-white text-accent-dark ${
          showBackButton ? "" : "invisible"
        }`}
      >
        ←
      </button>

      <div className="flex min-w-0 items-center gap-2.5">
        <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[11px] bg-gradient-to-br from-accent to-accent-dark text-sm font-extrabold text-white">
          W
        </span>
        <div className="min-w-0">
          <p className="truncate font-serif text-base font-bold leading-none text-ink">WAKON AI</p>
          <p className="mt-1 truncate text-[10px] text-muted">{subtitle}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={openSideMenu}
        aria-label="サイドメニュー"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] border border-line bg-white text-accent-dark"
      >
        ☰
      </button>
    </header>
  );
}
