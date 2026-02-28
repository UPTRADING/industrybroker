import { useParams, Link } from "react-router-dom";
import { Section } from "../components/Section";
import { PageHeader } from "../components/PageHeader";
import { platforms } from "../data/platforms";
import { PlatformProfile } from "../components/PlatformProfile";

export const PlatformDetail = () => {
  const { id } = useParams();
  const platform = platforms.find((item) => item.id === id) || platforms[0];

  return (
    <main>
      <Section>
        <PageHeader
          eyebrow="Platform profile"
          title={`${platform.name} overview`}
          subtitle="Detailed performance context, strengths, and ideal asset fit."
        />
        <div className="mt-10">
          <PlatformProfile platform={platform} />
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link to="/compare" className="btn-secondary">
            Back to comparison
          </Link>
          <Link to="/intake" className="btn-ghost">
            Run a new assessment
          </Link>
          <Link to="/premium" className="btn-primary">
            Upgrade to premium report
          </Link>
        </div>
      </Section>
    </main>
  );
};
