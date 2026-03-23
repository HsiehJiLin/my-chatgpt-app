type ChatInputProps = {
  value: string;
  disabled: boolean;
  isSending: boolean;
  onChange: (value: string) => void;
  onSend: () => void;
};

export function ChatInput({ value, disabled, isSending, onChange, onSend }: ChatInputProps) {
  const canSend = value.trim().length > 0 && !disabled;

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/95 p-4 shadow-sm backdrop-blur sm:p-5">
      <label className="mb-3 block text-sm font-medium text-slate-700" htmlFor="chat-input">
        Your Message
      </label>
      <textarea
        id="chat-input"
        rows={4}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            if (canSend) {
              onSend();
            }
          }
        }}
        placeholder="Type a message and press Enter to send. Use Shift + Enter for a new line."
        className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      />

      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-slate-500">
          Memory lasts only for this page session. Refreshing the page clears the conversation.
        </p>
        <button
          type="button"
          onClick={onSend}
          disabled={!canSend}
          className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {isSending ? "Streaming..." : "Send"}
        </button>
      </div>
    </div>
  );
}
