import { useNavigate } from "react-router-dom";
import { useAccount } from "@/features/account/hooks/useAccount";

function getInitials(displayName: string): string {
  return displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function AccountMenu({ onNavigate }: { onNavigate: () => void }) {
  const { data: account } = useAccount();
  const navigate = useNavigate();

  if (!account) {
    return null;
  }

  return (
    <div className="border-t border-line bg-white px-4.5 py-3.5">
      <div className="mb-2.5 flex items-center gap-2.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-dark text-xs font-extrabold text-white">
          {getInitials(account.displayName)}
        </span>
        <div className="min-w-0">
          <p className="m-0 truncate text-xs font-extrabold text-ink">{account.displayName}</p>
          <p className="m-0 mt-0.5 text-[10px] text-muted">{account.role}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => {
          onNavigate();
          navigate("/account");
        }}
        className="w-full rounded-xl bg-accent-light py-2.5 text-[11px] font-extrabold text-accent-dark"
      >
        アカウント設定
      </button>
    </div>
  );
}
