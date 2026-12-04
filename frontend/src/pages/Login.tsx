import { useState } from "react";
import { Link } from "react-router-dom";
import { Shield, Sparkles } from "lucide-react";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "demo@nexus.local" && password === "NexusDemo2026!") {
      setLoading(true);
      setTimeout(() => window.location.href = "/chat", 700);
    }
  };

  return (
    <div className="min-h-screen bg-surface font-sans">
      <div className="max-w-md mx-auto p-6 lg:p-8">
        <div className="bg-surface/80 backdrop-blur-md rounded-2xl border border-border p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 5v.01M12 12h.01M12 19v.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
            </svg>
            <span className="ml-2 font-bold text-primary">Nexus</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="sr-only">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full rounded-xl bg-surface/50 border border-border text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/50 py-2.5 px-4 transition-colors"
              />
            </div>
            <div>
              <label className="sr-only">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full rounded-xl bg-surface/50 border border-border text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/50 py-2.5 px-4 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !email.trim() || !password.trim()}
              className="w-full rounded-xl bg-primary text-primary-fixed hover:bg-primary-fixed hover:text-primary-fixed-variant text-sm font-medium transition-colors shadow-[0_0_16px_rgba(99,102,241,0.35)] py-2.5 py-3"
            >
              {loading ? "Entering..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 text-sm text-on-surface-variant">
            <span className="text-xs text-on-surface-variant">Demo credentials:</span>
            <span className="ml-2 font-medium text-primary">demo@nexus.local / NexusDemo2026!</span>
          </div>
          <div className="mt-4 text-xs text-on-surface-variant">
            <Link to="/register" className="underline underline-offset-2 hover:text-primary">Create account</Link>
          </div>
        </div>
      </div>
    </div>
  );
}