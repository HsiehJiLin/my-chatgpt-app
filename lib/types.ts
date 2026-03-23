export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
};

export type ChatRequestMessage = {
  role: ChatRole;
  content: string;
};

export type ChatRequestBody = {
  model: string;
  systemPrompt: string;
  messages: ChatRequestMessage[];
  temperature: number;
  max_tokens: number;
};

export type ModelOption = {
  label: string;
  value: string;
  description: string;
};
