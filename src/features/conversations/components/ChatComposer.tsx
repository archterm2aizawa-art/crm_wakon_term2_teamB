import { useEffect, useState } from "react";
import { usePostMessage } from "@/features/conversations/hooks/usePostMessage";
import { useSpeechRecognition } from "@/shared/hooks/useSpeechRecognition";

export function ChatComposer({ guestId }: { guestId: string }) {
  const [text, setText] = useState("");
  const postMessage = usePostMessage(guestId);
  const { isSupported, isListening, transcript, startListening, stopListening } =
    useSpeechRecognition();

  useEffect(() => {
    if (isListening) {
      setText(transcript);
    }
  }, [transcript, isListening]);

  const handleSend = () => {
    const trimmedText = text.trim();
    if (!trimmedText) {
      return;
    }
    postMessage.mutate(trimmedText, {
      onSuccess: () => setText(""),
    });
  };

  return (
    <div className="sticky bottom-[76px] z-10 mx-5 mb-3 mt-2 grid grid-cols-[1fr_42px_42px] items-center gap-1.5 rounded-full border border-line bg-white p-1.5">
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            handleSend();
          }
        }}
        placeholder="この人について質問する..."
        className="min-w-0 border-0 bg-transparent px-2.5 text-sm outline-none placeholder:text-muted"
      />
      <button
        type="button"
        onClick={isListening ? stopListening : startListening}
        disabled={!isSupported}
        aria-pressed={isListening}
        aria-label="音声入力"
        className={`flex h-[42px] w-[42px] items-center justify-center rounded-full text-base disabled:opacity-30 ${
          isListening ? "bg-accent text-white" : "bg-accent-light text-accent-dark"
        }`}
      >
        🎙
      </button>
      <button
        type="button"
        onClick={handleSend}
        disabled={!text.trim() || postMessage.isPending}
        className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-dark text-white disabled:opacity-40"
        aria-label="送信"
      >
        {postMessage.isPending ? "…" : "→"}
      </button>
    </div>
  );
}
