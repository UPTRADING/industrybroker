import { Link } from "react-router-dom";
import { Hero } from "../components/Hero";
import { Section } from "../components/Section";
import { assetCategories, comparisonHighlights } from "../data/assets";
import { ArrowUpRight, Route, ShieldCheck, Sparkles } from "lucide-react";

export const Landing = () => (
  <main>
    <Hero />

    <Section>
      <div className="grid gap-10 lg:grid-cols-[0.45fr_0.55fr]">
        <div className="space-y-4">
          <p className="section-label">How it works</p>
          <h2 className="section-title">Industrial asset routing in three moves</h2>
          <p className="text-muted">
            IndustryBroker sits above fragmented platforms, translating your asset
            details into a clear channel decision. We do not own inventory or
            replace marketplaces.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Assess",
              detail: "Capture asset, condition, urgency, and outcome."
            },
            {
              title: "Compare",
              detail: "Benchmark fees, reach, and speed across channels."
            },
            {
              title: "Route",
              detail: "Select the best platform path with fit scores."
            }
          ].map((item) => (
            <div key={item.title} className="surface-panel p-5">
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="mt-2 text-xs text-steel-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>

    <Section className="pt-0">
      <div className="surface-card p-10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="section-label">Asset categories</p>
            <h3 className="section-title text-3xl">
              Designed for every industrial disposition case
            </h3>
          </div>
          <Link to="/intake" className="btn-secondary">
            Start assessment
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {assetCategories.map((category) => (
            <div key={category.title} className="surface-panel p-5">
              <p className="text-sm font-semibold">{category.title}</p>
              <p className="mt-2 text-xs text-steel-600">{category.description}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>

    <Section className="pt-0">
      <div className="grid gap-8 lg:grid-cols-[0.55fr_0.45fr]">
        <div className="surface-panel p-8">
          <p className="section-label">Comparison engine</p>
          <h3 className="section-title text-3xl">Decision intelligence, not a marketplace</h3>
          <p className="mt-3 text-sm text-steel-600">
            IndustryBroker builds a normalized view of sales platforms, auction houses,
            and specialist networks. You keep control of listings and pricing.
          </p>
          <div className="mt-6 space-y-4">
            {comparisonHighlights.map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-ink-900" />
                <div>
                  <p className="text-sm font-semibold">{item.label}</p>
                  <p className="text-xs text-steel-600">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/compare" className="btn-primary">
              Compare platforms
            </Link>
            <Link to="/premium" className="btn-ghost">
              See premium report
            </Link>
          </div>
        </div>
        <div className="space-y-4">
          {[Route, ShieldCheck, Sparkles].map((Icon, index) => (
            <div key={index} className="surface-panel p-6">
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-accent-500" />
                <p className="text-sm font-semibold">
                  {index === 0
                    ? "Route selection logic"
                    : index === 1
                    ? "Transparent fee modeling"
                    : "AI-guided shortlist"}
                </p>
              </div>
              <p className="mt-2 text-xs text-steel-600">
                {index === 0
                  ? "Balance liquidity, reach, and effort with a clear routing path."
                  : index === 1
                  ? "See expected fees and trade-offs before listing anywhere."
                  : "Get platform recommendations with explainable fit scores."}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>

    <Section className="pt-0">
      <div className="surface-card p-10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="section-label">Recommendation logic</p>
            <h3 className="section-title text-3xl">AI-guided routing, clearly explained</h3>
            <p className="mt-2 text-sm text-steel-600">
              Fit scores blend demand signals, asset liquidity, and seller effort.
              You can override any recommendation with your own strategy.
            </p>
          </div>
          <Link to="/intake" className="btn-primary">
            Analyse my asset
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {[
            "Market reach scores",
            "Urgency-weighted routing",
            "Specialist network fit"
          ].map((item) => (
            <div key={item} className="surface-panel p-5">
              <p className="text-sm font-semibold">{item}</p>
              <p className="mt-2 text-xs text-steel-600">
                We surface why a platform leads, not just that it does.
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  </main>
);
