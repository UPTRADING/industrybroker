import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Compass, Database, Sparkles } from "lucide-react";

export const Hero = () => (
  <section className="px-6 pb-16 pt-8">
    <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr]">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <p className="section-label">Asset routing intelligence</p>
        <h1 className="font-display text-5xl md:text-6xl text-ink-900">
          Find the right channel for your industrial asset
        </h1>
        <p className="text-lg text-steel-600">
          Compare marketplaces, auction houses, and specialist platforms for
          surplus stock, used machinery, and obsolete industrial parts.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link to="/intake" className="btn-primary">
            Analyse my asset
          </Link>
          <Link to="/compare" className="btn-secondary">
            Compare platforms
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: <Sparkles className="h-5 w-5" />,
              title: "AI-guided routing",
              detail: "Match assets to the fastest, highest-fit channel."
            },
            {
              icon: <Database className="h-5 w-5" />,
              title: "Live platform matrix",
              detail: "Side-by-side comparisons across channels."
            },
            {
              icon: <Compass className="h-5 w-5" />,
              title: "Decision layer",
              detail: "IndustryBroker is a meta-layer, not inventory owner."
            }
          ].map((item) => (
            <div key={item.title} className="surface-panel p-4">
              <div className="flex items-center gap-3 text-ink-900">
                {item.icon}
                <p className="font-semibold text-sm">{item.title}</p>
              </div>
              <p className="mt-2 text-xs text-steel-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="surface-card p-8"
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="badge">Routing summary</span>
            <span className="text-sm text-steel-500">Live preview</span>
          </div>
          <h2 className="font-display text-3xl">Asset routing snapshot</h2>
          <p className="text-sm text-steel-600">
            Enter asset details once. IndustryBroker routes it across the right
            channels based on liquidity, buyer reach, and effort.
          </p>
          <div className="space-y-4">
            {[
              "Route automation spares to Automa.Net",
              "Use Surplex for rapid auctions",
              "Benchmark listing fees across platforms"
            ].map((line) => (
              <div
                key={line}
                className="rounded-2xl border border-haze-100 bg-haze-50 px-4 py-3 text-sm"
              >
                {line}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="badge">Fit score 92</span>
            <span className="badge">Best route: Specialist network</span>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);
