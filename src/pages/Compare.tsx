import { Link } from "react-router-dom";
import { Section } from "../components/Section";
import { PageHeader } from "../components/PageHeader";
import { ComparisonTable } from "../components/ComparisonTable";
import { platforms } from "../data/platforms";

export const Compare = () => (
  <main>
    <Section>
      <PageHeader
        eyebrow="Platform comparison"
        title="Side-by-side channel intelligence"
        subtitle="Benchmark every major platform by reach, fees, selling model, and effort. Use this to build your routing plan."
      />
      <div className="mt-10">
        <ComparisonTable />
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {platforms.map((platform) => (
          <div key={platform.id} className="surface-panel p-6">
            <p className="text-sm font-semibold">{platform.name}</p>
            <p className="mt-2 text-xs text-steel-600">{platform.tagline}</p>
            <Link
              to={`/platform/${platform.id}`}
              className="mt-4 inline-flex text-sm font-semibold text-ink-900"
            >
              View profile
            </Link>
          </div>
        ))}
      </div>
    </Section>
  </main>
);
