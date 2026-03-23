import { MODEL_OPTIONS, MAX_MAX_TOKENS, MAX_TEMPERATURE, MIN_MAX_TOKENS, MIN_TEMPERATURE } from "@/lib/models";

type ChatControlsProps = {
  model: string;
  systemPrompt: string;
  temperature: number;
  maxTokens: number;
  disabled: boolean;
  onModelChange: (value: string) => void;
  onSystemPromptChange: (value: string) => void;
  onTemperatureChange: (value: number) => void;
  onMaxTokensChange: (value: number) => void;
  onClearChat: () => void;
};

export function ChatControls({
  model,
  systemPrompt,
  temperature,
  maxTokens,
  disabled,
  onModelChange,
  onSystemPromptChange,
  onTemperatureChange,
  onMaxTokensChange,
  onClearChat,
}: ChatControlsProps) {
  return (
    <aside className="flex flex-col gap-5 rounded-3xl border border-slate-200/80 bg-white/95 p-5 shadow-sm backdrop-blur">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Chat Settings</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          Pick a model, adjust the system prompt, and tune the main API parameters.
        </p>
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium text-slate-700">Model</span>
        <select
          value={model}
          onChange={(event) => onModelChange(event.target.value)}
          disabled={disabled}
          className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white"
        >
          {MODEL_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className="text-xs leading-5 text-slate-500">
          {MODEL_OPTIONS.find((option) => option.value === model)?.description}
        </span>
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium text-slate-700">System Prompt</span>
        <textarea
          value={systemPrompt}
          onChange={(event) => onSystemPromptChange(event.target.value)}
          disabled={disabled}
          rows={6}
          className="resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white"
          placeholder="Describe how the assistant should behave."
        />
      </label>

      <label className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-slate-700">Temperature</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            {temperature.toFixed(1)}
          </span>
        </div>
        <input
          type="range"
          min={MIN_TEMPERATURE}
          max={MAX_TEMPERATURE}
          step="0.1"
          value={temperature}
          onChange={(event) => onTemperatureChange(Number(event.target.value))}
          disabled={disabled}
          className="accent-slate-800"
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium text-slate-700">Max Tokens</span>
        <input
          type="number"
          min={MIN_MAX_TOKENS}
          max={MAX_MAX_TOKENS}
          step="50"
          value={maxTokens}
          onChange={(event) => onMaxTokensChange(Number(event.target.value))}
          disabled={disabled}
          className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white"
        />
        <span className="text-xs leading-5 text-slate-500">
          Controls the maximum length of the assistant response.
        </span>
      </label>

      <button
        type="button"
        onClick={onClearChat}
        disabled={disabled}
        className="inline-flex items-center justify-center rounded-2xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Clear Chat
      </button>
    </aside>
  );
}
