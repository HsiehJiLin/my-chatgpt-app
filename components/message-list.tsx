import type { ChatMessage } from "@/lib/types";

type MessageListProps = {
  messages: ChatMessage[];
  isStreaming: boolean;
};

export function MessageList({ messages, isStreaming }: MessageListProps) {
  if (messages.length === 0) {
    return (
      <div className="flex min-h-[420px] items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50/80 p-8 text-center">
        <div className="max-w-md">
          <h2 className="text-xl font-semibold text-slate-900">Start your demo conversation</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Choose a model, adjust the system prompt if needed, and send a message. The chat
            history will stay available until the page is refreshed.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[420px] flex-col gap-4 rounded-3xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5">
      {messages.map((message) => {
        const isUser = message.role === "user";

        return (
          <div key={message.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
            <article
              className={`max-w-[85%] rounded-3xl px-4 py-3 shadow-sm sm:max-w-[78%] ${
                isUser
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-900"
              }`}
            >
              <p
                className={`mb-2 text-xs font-semibold uppercase tracking-[0.2em] ${
                  isUser ? "text-slate-300" : "text-slate-500"
                }`}
              >
                {isUser ? "User" : "Assistant"}
              </p>
              <p className="whitespace-pre-wrap break-words text-sm leading-7">
                {message.content || (isStreaming && !isUser ? "Thinking..." : "")}
              </p>
            </article>
          </div>
        );
      })}

      {isStreaming ? (
        <div className="flex items-center gap-2 px-2 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-slate-500" />
          Streaming response
        </div>
      ) : null}
    </div>
  );
}
