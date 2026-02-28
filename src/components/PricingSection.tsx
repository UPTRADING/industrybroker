import { Check } from "lucide-react";

const plans = [
  {
    name: "Insight",
    price: "$0",
    detail: "Basic recommendations and fit scores",
    cta: "Continue free",
    features: [
      "Routing summary",
      "Top 3 platform matches",
      "General trade-off notes"
    ]
  },
  {
    name: "Routing Report",
    price: "$1,200",
    detail: "AI Seller Routing Report",
    cta: "Request report",
    features: [
      "Platform-specific listing strategy",
      "Pricing and liquidity guidance",
      "Broker outreach templates",
      "Listing sequencing plan"
    ],
    highlight: true
  },
  {
    name: "Enterprise",
    price: "$4,500",
    detail: "Premium Listing Strategy",
    cta: "Talk to advisory",
    features: [
      "Multi-asset portfolio routing",
      "Custom channel shortlists",
      "Dedicated analyst review",
      "Quarterly routing updates"
    ]
  }
];

export const PricingSection = () => (
  <div className="grid gap-6 lg:grid-cols-3">
    {plans.map((plan) => (
      <div
        key={plan.name}
        className={`rounded-3xl border p-6 shadow-soft ${
          plan.highlight
            ? "border-ink-900 bg-ink-900 text-white"
            : "border-haze-100 bg-white"
        }`}
      >
        <p className={`text-sm ${plan.highlight ? "text-white/70" : "text-steel-600"}`}>
          {plan.detail}
        </p>
        <h3 className="mt-3 text-2xl font-semibold">{plan.name}</h3>
        <p className="mt-3 text-3xl font-display">{plan.price}</p>
        <button
          className={`mt-6 w-full rounded-full px-5 py-3 text-sm font-semibold transition ${
            plan.highlight
              ? "bg-white text-ink-900"
              : "border border-ink-900 text-ink-900"
          }`}
        >
          {plan.cta}
        </button>
        <ul className="mt-6 space-y-3 text-sm">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check className={`mt-0.5 h-4 w-4 ${plan.highlight ? "text-white" : "text-ink-900"}`} />
              <span className={plan.highlight ? "text-white/80" : "text-steel-600"}>
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);
