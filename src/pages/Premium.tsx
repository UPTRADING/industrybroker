import { Section } from "../components/Section";
import { PageHeader } from "../components/PageHeader";
import { PricingSection } from "../components/PricingSection";

export const Premium = () => (
  <main>
    <Section>
      <PageHeader
        eyebrow="Premium upsell"
        title="AI Seller Routing Report"
        subtitle="Move beyond basic recommendations with tailored routing guidance, listing sequencing, and channel outreach plans."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-[0.55fr_0.45fr]">
        <div className="space-y-6">
          <div className="surface-panel p-6">
            <p className="text-sm font-semibold">What is included</p>
            <ul className="mt-4 space-y-2 text-sm text-steel-600">
              <li>• Channel-by-channel listing strategy</li>
              <li>• Pricing bands and expected liquidity</li>
              <li>• Buyer outreach scripts and timing</li>
              <li>• Competitive platform analysis</li>
            </ul>
          </div>
          <div className="surface-panel p-6">
            <p className="text-sm font-semibold">Why it helps</p>
            <p className="mt-3 text-sm text-steel-600">
              Premium reports align your asset with the most effective sales
              channel while clarifying trade-offs on speed, price, and effort. Use
              them to brief leadership and accelerate execution.
            </p>
          </div>
        </div>
        <div className="surface-panel p-6">
          <p className="text-sm font-semibold">Delivery timeline</p>
          <p className="mt-3 text-sm text-steel-600">
            Reports are delivered within 48 hours, including a human analyst
            review and updated routing logic.
          </p>
          <p className="mt-4 text-xs text-steel-500">
            Enterprise plans include quarterly refreshes.
          </p>
        </div>
      </div>
      <div className="mt-10">
        <PricingSection />
      </div>
    </Section>
  </main>
);
