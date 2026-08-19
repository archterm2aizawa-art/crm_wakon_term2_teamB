import { useEffect, useState } from "react";
import { useBulkInput } from "@/features/bulk-input/hooks/useBulkInput";
import { useSpeechRecognition } from "@/shared/hooks/useSpeechRecognition";
import { useToastStore } from "@/app/store/toastStore";

export function BulkInputModal({
  guestId,
  isOpen,
  onClose,
}: {
  guestId: string;
  isOpen: boolean;
  onClose: () => void;
}) {
  const [text, setText] = useState("");
  const bulkInput = useBulkInput(guestId);
  const showToast = useToastStore((state) => state.showToast);
  const { isSupported, isListening, transcript, startListening, stopListening } =
    useSpeechRecognition();

  useEffect(() => {
    if (isListening) {
      setText(transcript);
    }
  }, [transcript, isListening]);

  useEffect(() => {
    if (!isOpen) {
      setText("");
      bulkInput.reset();
    }
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!isOpen) {
    return null;
  }

  const handleSubmit = () => {
    if (!text.trim()) {
      showToast("入力内容がありません");
      return;
    }
    bulkInput.mutate(text, {
      onSuccess: () => {
        onClose();
        showToast("一括入力を反映しました");
      },
    });
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#1f1433]/34 p-5" onClick={onClose}>
      <section
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md rounded-3xl border border-line bg-white p-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="m-0 text-[10px] font-extrabold text-accent-dark">BULK INPUT</p>
            <h3 className="m-0 mt-0.5 font-serif text-xl text-ink">この人のヒアリング内容を一括入力</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="閉じる"
            className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[14px] border border-line text-muted"
          >
            ×
          </button>
        </div>

        <p className="mt-2.5 text-[11px] leading-relaxed text-muted">
          聞き取った内容を一度テキストでまとめて送信します。バックエンドでラベリングし、この人の個別情報へ自動反映する想定です。
        </p>

        <div className="mt-3.5 rounded-2xl border border-dashed border-[#dacff0] bg-surface-muted p-3">
          <strong className="text-[11px] text-ink">入力例</strong>
          <p className="mt-1.5 text-[11px] leading-relaxed text-[#55496a]">
            「牛乳アレルギーがあります。明日は朝6時に空港へ行くためタクシー希望。説明は短めで静かにお願いしたいです。」
          </p>
        </div>

        <div className="relative mt-3.5">
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={7}
            placeholder="聞き取った内容をそのまま入力してください。"
            className="min-h-[160px] w-full resize-none rounded-2xl border border-line bg-white px-3.5 py-3.5 pr-14 text-sm text-ink outline-none focus:border-accent"
          />
          <button
            type="button"
            onClick={isListening ? stopListening : startListening}
            disabled={!isSupported}
            aria-pressed={isListening}
            aria-label="音声入力"
            className={`absolute bottom-2.5 right-2.5 flex h-[38px] w-[38px] items-center justify-center rounded-full text-base transition disabled:opacity-30 ${
              isListening ? "bg-accent text-white" : "bg-accent-light text-accent-dark"
            }`}
          >
            🎙
          </button>
        </div>
        {!isSupported && (
          <p className="mt-1.5 text-[10px] text-muted">このブラウザは音声入力に対応していません。</p>
        )}

        <div className="mt-3.5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setText("")}
            className="rounded-xl bg-accent-light px-3.5 py-2.5 text-[11px] font-extrabold text-accent-dark"
          >
            クリア
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={bulkInput.isPending}
            className="rounded-xl bg-gradient-to-br from-accent to-accent-dark px-3.5 py-2.5 text-[11px] font-extrabold text-white disabled:opacity-40"
          >
            {bulkInput.isPending ? "反映中..." : "送信して自動整理"}
          </button>
        </div>
      </section>
    </div>
  );
}
