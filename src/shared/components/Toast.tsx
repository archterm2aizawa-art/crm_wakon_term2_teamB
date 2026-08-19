import { useToastStore } from "@/app/store/toastStore";

export function Toast() {
  const message = useToastStore((state) => state.message);

  return (
    <div
      aria-live="polite"
      className={`pointer-events-none absolute inset-x-0 bottom-8 z-50 flex justify-center transition ${
        message ? "opacity-100" : "opacity-0"
      }`}
    >
      <span className="rounded-full bg-ink px-4 py-2.5 text-xs text-white shadow-card">{message}</span>
    </div>
  );
}
