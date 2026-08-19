import { useState } from "react";
import { BulkInputModal } from "@/features/bulk-input/components/BulkInputModal";

export function BulkInputButton({ guestId }: { guestId: string }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="rounded-xl bg-accent-light px-3.5 py-2.5 text-[11px] font-extrabold text-accent-dark"
      >
        まとめて入力
      </button>
      <BulkInputModal guestId={guestId} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
