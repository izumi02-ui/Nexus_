import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import { NexyComposer } from "../components/ui/NexyComposer";
import { ModelSelector } from "../components/chat/ModelSelector";
import { cn } from "../lib/cn";

export function Chat() {
  const [selectedModel, setSelectedModel] = useState("Alpha - V4");
  const [value, setValue] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "nexy"; text: string }[]>([]);

  const handleSend = (text: string) => {
    setMessages([...messages, { role: "user", text }]);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "nexy", text: "I'm processing that through Nexus Alpha V4. What else can I help with?" },
      ]);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-background font-sans text-text-primary">
      {/* Atmospheric background layer */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[10%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[5%] w-[400px] h-[400px] rounded-full bg-surface/5 blur-[100px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between h-14 px-4 lg:px-8 border-b border-border bg-surface/60">
        <div className="flex items-center gap-3">
          <span className="font-medium text-primary">Nexus</span>
        </div>
        <div className="flex items-center gap-3">
          <ModelSelector selected={selectedModel} onSelect={setSelectedModel} />
        </div>
      </header>

      {/* Main workspace */}
      <main className="relative z-10 max-w-3xl mx-auto px-4 lg:px-8 pt-6 pb-32 min-h-[calc(100vh-3.5rem)]">
        {/* Empty state */}
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center pt-24 text-center">
            <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-3">Welcome to Nexus</h1>
            <p className="text-lg text-text-secondary">Alpha V4 is ready. Ask anything — reasoning, synthesis, or exploration.</p>
          </motion.div>
        )}

        {/* Conversation */}
        <div className="space-y-6">
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className={cn(
                "flex gap-3",
                m.role === "user" ? "flex-row-reverse" : "flex-row"
              )}
            >
              <div
                className={cn(
                  "max-w-[85%] lg:max-w-[75%] rounded-2xl p-4 text-sm leading-relaxed",
                  m.role === "user"
                    ? "bg-surface border border-border text-text-primary"
                    : "bg-surface/20 border border-border text-text-primary/60"
                )}
              >
                {m.text}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Composer */}
        <div className="fixed bottom-0 left-0 right-0 z-30 bg-surface/95 pt-4 pb-4 px-4 lg:px-8">
          <NexyComposer
            value={value}
            onChange={setValue}
            onSend={handleSend}
            disabled={false}
            placeholder="What can Nexy help you with?"
          />
        </div>
      </main>
    </div>
  );
}