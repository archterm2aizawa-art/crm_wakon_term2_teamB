import type { ButtonHTMLAttributes } from "react";

type FloatingActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  sublabel?: string;
};

export function FloatingActionButton({ label, sublabel, ...buttonProps }: FloatingActionButtonProps) {
  return (
    <button
      type="button"
      className="absolute bottom-24 right-4 z-30 grid w-[min(330px,calc(100%-2rem))] grid-cols-[38px_1fr_auto] items-center gap-2.5 rounded-[20px] bg-gradient-to-br from-accent to-accent-dark px-3.5 py-3 text-left text-white shadow-fab transition active:scale-[0.98]"
      {...buttonProps}
    >
      <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[13px] bg-white/15 text-base leading-none">
        ✦
      </span>
      <span className="min-w-0">
        <strong className="block truncate text-xs font-bold">{label}</strong>
        {sublabel && <small className="block truncate text-[9px] text-white/80">{sublabel}</small>}
      </span>
      <span className="text-sm">→</span>
    </button>
  );
}
