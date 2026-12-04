import { useState } from "react";
import { ChevronDown } from "lucide-react";

const models = ["Alpha - V1", "Alpha - V2", "Alpha - V3", "Alpha - V4"];

export function ModelSelector({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (m: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-medium text-text-primary hover:border-accent transition-colors"
      >
        <span>{selected}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute top-full mt-2 left-0 bg-surface border border-border rounded-xl shadow-2xl overflow-hidden z-50 min-w-[160px]">
          {models.map((m) => (
            <button
              key={m}
              onClick={() => {
                onSelect(m);
                setOpen(false);
              }}
              className={`w-full text-left px-3 py-2 text-xs hover:bg-surface-bright transition-colors ${m === selected ? "text-accent font-medium" : "text-text-secondary"}`}
            >
              {m}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
