import { Section } from "../components/Section";
import { PageHeader } from "../components/PageHeader";
import { AssetIntakeForm } from "../components/AssetIntakeForm";

export const Intake = () => (
  <main>
    <Section>
      <PageHeader
        eyebrow="Asset intake"
        title="Guided assessment"
        subtitle="Collect the right details once. IndustryBroker translates your asset into a clear route and comparison plan."
      />
      <div className="mt-10">
        <AssetIntakeForm />
      </div>
    </Section>
  </main>
);
