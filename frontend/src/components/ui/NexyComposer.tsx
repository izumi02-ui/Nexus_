import { useState } from "react";
import { Send } from "lucide-react";

export function NexyComposer({
  value,
  onChange,
  onSend,
  disabled,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  onSend: (v: string) => void;
  disabled?: boolean;
  placeholder?: string;
}) {
  return (
    <div className="flex items-end gap-2 bg-surface border border-border rounded-2xl px-4 py-3">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            if (value.trim() && !disabled) onSend(value.trim());
          }
        }}
        placeholder={placeholder || "What can Nexy help you with?"}
        className="flex-1 bg-transparent resize-none text-sm text-text-primary placeholder:text-text-secondary outline-none min-h-[36px] max-h-[120px] py-1"
        rows={1}
      />
      <button
        onClick={() => {
          if (value.trim() && !disabled) onSend(value.trim());
        }}
        disabled={disabled || !value.trim()}
        className="p-2 rounded-xl bg-primary text-primary-fixed hover:bg-primary-fixed hover:text-primary-fixed-variant transition-colors disabled:opacity-40"
        aria-label="Send"
      >
        <Send className="w-4 h-4" />
      </button>
    </div>
  );
}
