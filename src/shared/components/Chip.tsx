import type { ReactNode } from "react";

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-surface-muted px-2.5 py-[7px] text-[10px] font-bold text-accent-dark">
      {children}
    </span>
  );
}
