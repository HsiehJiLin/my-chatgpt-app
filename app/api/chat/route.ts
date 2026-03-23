import { NextResponse } from "next/server";
import { MODEL_OPTIONS, MAX_MAX_TOKENS, MAX_TEMPERATURE, MIN_MAX_TOKENS, MIN_TEMPERATURE } from "@/lib/models";
import { getOpenAIClient } from "@/lib/openai";
import type { ChatRequestBody, ChatRequestMessage } from "@/lib/types";

export const runtime = "nodejs";

const validModels = new Set(MODEL_OPTIONS.map((model) => model.value));

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function isValidMessage(message: unknown): message is ChatRequestMessage {
  if (!message || typeof message !== "object") {
    return false;
  }

  const candidate = message as ChatRequestMessage;
  return (
    (candidate.role === "user" || candidate.role === "assistant") &&
    typeof candidate.content === "string" &&
    candidate.content.trim().length > 0
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ChatRequestBody>;

    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const model = typeof body.model === "string" && validModels.has(body.model) ? body.model : null;
    const systemPrompt = typeof body.systemPrompt === "string" ? body.systemPrompt.trim() : "";
    const messages = Array.isArray(body.messages) ? body.messages.filter(isValidMessage) : [];
    const temperatureValue =
      typeof body.temperature === "number" ? clamp(body.temperature, MIN_TEMPERATURE, MAX_TEMPERATURE) : null;
    const maxTokensValue =
      typeof body.max_tokens === "number"
        ? Math.round(clamp(body.max_tokens, MIN_MAX_TOKENS, MAX_MAX_TOKENS))
        : null;

    if (!model) {
      return NextResponse.json({ error: "Invalid model selection." }, { status: 400 });
    }

    if (!systemPrompt) {
      return NextResponse.json({ error: "System prompt cannot be empty." }, { status: 400 });
    }

    if (messages.length === 0) {
      return NextResponse.json({ error: "At least one message is required." }, { status: 400 });
    }

    if (temperatureValue === null || maxTokensValue === null) {
      return NextResponse.json({ error: "Invalid API parameter values." }, { status: 400 });
    }

    const client = getOpenAIClient();
    const stream = await client.chat.completions.create({
      model,
      stream: true,
      temperature: temperatureValue,
      max_completion_tokens: maxTokensValue,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.map((message) => ({
          role: message.role,
          content: message.content,
        })),
      ],
    });

    const encoder = new TextEncoder();

    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content;

            if (content) {
              controller.enqueue(encoder.encode(content));
            }
          }
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected server error.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
