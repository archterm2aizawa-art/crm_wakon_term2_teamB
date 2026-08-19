import { useLocation, useNavigate } from "react-router-dom";

const NAV_ITEMS = [
  { label: "団体", path: "/groups", isActive: (pathname: string) => pathname.startsWith("/groups") || pathname.startsWith("/guests") },
  { label: "ナレッジ", path: "/knowledge", isActive: (pathname: string) => pathname.startsWith("/knowledge") },
];

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="absolute inset-x-0 bottom-0 z-30 px-4 pb-4">
      <div className="grid grid-cols-2 gap-1 rounded-full border border-line bg-white/95 p-1.5 shadow-card backdrop-blur">
        {NAV_ITEMS.map((item) => {
          const isActive = item.isActive(location.pathname);
          return (
            <button
              key={item.path}
              type="button"
              onClick={() => navigate(item.path)}
              className={`rounded-full py-2.5 text-xs font-extrabold transition ${
                isActive ? "bg-gradient-to-br from-accent to-accent-dark text-white" : "text-muted"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
