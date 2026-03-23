import { ChatApp } from "@/components/chat-app";

export default function HomePage() {
  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <header className="rounded-3xl border border-slate-200/80 bg-white/90 px-6 py-6 shadow-sm backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
            Generative AI Assignment
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
            Your Own ChatGPT
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
            A clean, demo-ready chat app with model selection, editable system prompt, API
            parameter controls, streaming responses, and short-term memory.
          </p>
        </header>

        <ChatApp />
      </div>
    </main>
  );
}
