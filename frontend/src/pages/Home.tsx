import { motion } from "framer-motion";
import { Home as HomeIcon, Sparkles, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";

export function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-text-primary">
      {/* Top accent bar */}
      <div className="h-1 bg-primary/5 border-b border-border" />

      {/* Page container */}
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Hero section */}
        <section className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-xs font-medium text-accent mb-6">
            <Sparkles className="w-2 h-2" />
            <span>Nexus Alpha — V4 Generation Active</span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight text-on-surface mb-4">
            Intelligent AI
          </h1>

          <p className="text-lg text-text-secondary leading-relaxed mb-8">
            A premium workspace where reasoning, synthesis, and exploration converge — with precise control and cinematic depth.
          </p>

          <div className="flex gap-3">
            <Link
              to="/login"
              className="h-10 px-6 rounded-xl bg-primary text-primary-fixed hover:bg-primary-fixed hover:text-primary-fixed-variant text-sm font-medium transition-all shadow-[0_0_24px_rgba(99,102,241,0.35)]"
            >
              Launch Nexus
            </Link>
            <Link
              to="/register"
              className="h-10 px-6 rounded-xl bg-surface/30 border border-border hover:border-border text-on-surface/60 text-sm font-medium transition-colors"
            >
              Create Account
            </Link>
          </div>
        </section>

        {/* Feature cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {[
            {
              title: "Alpha Intelligence",
              desc: "Public Alpha generations — V1 through V4 — optimized for reasoning, speed, and context.",
            },
            {
              title: "Private Routing",
              desc: "Back-end provider names and raw IDs are hidden. Only safe public model information surfaces.",
            },
            {
              title: "Cinematic Depth",
              desc: "Subtle glass surfaces, controlled glow, and atmospheric motion without noise or distraction.",
            },
          ].map((f) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="group rounded-[24px] bg-surface border border-border rounded-lg p-6 hover:border-accent hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)] transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-surface/30 border border-border flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,0,0,0.1)]">
                <Sparkles className="w-4 h-4 text-accent" />
              </div>
              <h3 className="text-base font-semibold text-on-surface mb-2">{f.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </section>
      </div>
    </div>
  );
}