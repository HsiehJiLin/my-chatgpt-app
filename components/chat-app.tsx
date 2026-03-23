"use client";

import { useState } from "react";
import { ChatControls } from "@/components/chat-controls";
import { ChatInput } from "@/components/chat-input";
import { MessageList } from "@/components/message-list";
import {
  DEFAULT_MAX_TOKENS,
  DEFAULT_MODEL,
  DEFAULT_SYSTEM_PROMPT,
  DEFAULT_TEMPERATURE,
  MAX_MAX_TOKENS,
  MAX_TEMPERATURE,
  MIN_MAX_TOKENS,
  MIN_TEMPERATURE,
} from "@/lib/models";
import type { ChatMessage, ChatRequestMessage } from "@/lib/types";

function createMessage(role: ChatMessage["role"], content: string): ChatMessage {
  return {
    id: crypto.randomUUID(),
    role,
    content,
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function ChatApp() {
  const [model, setModel] = useState(DEFAULT_MODEL);
  const [systemPrompt, setSystemPrompt] = useState(DEFAULT_SYSTEM_PROMPT);
  const [temperature, setTemperature] = useState(DEFAULT_TEMPERATURE);
  const [maxTokens, setMaxTokens] = useState(DEFAULT_MAX_TOKENS);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSend() {
    const trimmedInput = input.trim();

    if (!trimmedInput || isSending) {
      return;
    }

    const userMessage = createMessage("user", trimmedInput);
    const assistantMessage = createMessage("assistant", "");
    const nextMessages = [...messages, userMessage];
    const requestMessages: ChatRequestMessage[] = nextMessages.map(({ role, content }) => ({
      role,
      content,
    }));

    setError(null);
    setInput("");
    setIsSending(true);
    setMessages([...nextMessages, assistantMessage]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          systemPrompt,
          messages: requestMessages,
          temperature,
          max_tokens: maxTokens,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error || "Failed to get a response from the server.");
      }

      if (!response.body) {
        throw new Error("Streaming is not available in this browser.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantContent = "";

      while (true) {
        const { done, value } = await reader.read();

        if (done) {
          break;
        }

        assistantContent += decoder.decode(value, { stream: true });

        setMessages((currentMessages) =>
          currentMessages.map((message) =>
            message.id === assistantMessage.id
              ? {
                  ...message,
                  content: assistantContent,
                }
              : message,
          ),
        );
      }

      assistantContent += decoder.decode();

      setMessages((currentMessages) =>
        currentMessages.map((message) =>
          message.id === assistantMessage.id
            ? {
                ...message,
                content: assistantContent.trim() ? assistantContent : "No response received.",
              }
            : message,
        ),
      );
    } catch (caughtError) {
      const message =
        caughtError instanceof Error ? caughtError.message : "Something went wrong while sending the message.";

      setError(message);
      setMessages((currentMessages) =>
        currentMessages.filter(
          (chatMessage) => !(chatMessage.id === assistantMessage.id && chatMessage.content.length === 0),
        ),
      );
    } finally {
      setIsSending(false);
    }
  }

  function handleClearChat() {
    if (isSending) {
      return;
    }

    setMessages([]);
    setError(null);
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
      <ChatControls
        model={model}
        systemPrompt={systemPrompt}
        temperature={temperature}
        maxTokens={maxTokens}
        disabled={isSending}
        onModelChange={setModel}
        onSystemPromptChange={setSystemPrompt}
        onTemperatureChange={(value) => setTemperature(clamp(value, MIN_TEMPERATURE, MAX_TEMPERATURE))}
        onMaxTokensChange={(value) =>
          setMaxTokens(Math.round(clamp(Number.isFinite(value) ? value : DEFAULT_MAX_TOKENS, MIN_MAX_TOKENS, MAX_MAX_TOKENS)))
        }
        onClearChat={handleClearChat}
      />

      <div className="flex min-h-[700px] flex-col gap-4 rounded-3xl border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Conversation</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              The latest user message and previous chat history are sent together on each request.
            </p>
          </div>
          <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-slate-600">
            {isSending ? "Live stream" : "Ready"}
          </div>
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        <div className="flex-1 overflow-hidden">
          <MessageList messages={messages} isStreaming={isSending} />
        </div>

        <ChatInput value={input} disabled={isSending} isSending={isSending} onChange={setInput} onSend={handleSend} />
      </div>
    </section>
  );
}
