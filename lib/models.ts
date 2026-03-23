import type { ModelOption } from "@/lib/types";

export const MODEL_OPTIONS: ModelOption[] = [
  {
    value: "gpt-4.1-nano",
    label: "GPT-4.1 Nano",
    description: "Fastest and cheapest option for demos.",
  },
  {
    value: "gpt-4.1-mini",
    label: "GPT-4.1 Mini",
    description: "Balanced quality, speed, and cost.",
  },
  {
    value: "gpt-4.1",
    label: "GPT-4.1",
    description: "Highest quality option in this assignment app.",
  },
];

export const DEFAULT_MODEL = MODEL_OPTIONS[0].value;

export const DEFAULT_SYSTEM_PROMPT =
  "You are a helpful AI assistant for a university assignment demo. Give clear, concise, and accurate answers.";

export const DEFAULT_TEMPERATURE = 0.7;
export const DEFAULT_MAX_TOKENS = 400;

export const MIN_TEMPERATURE = 0;
export const MAX_TEMPERATURE = 2;
export const MIN_MAX_TOKENS = 50;
export const MAX_MAX_TOKENS = 2000;
