import { useLocation, Link } from "react-router-dom";
import { Section } from "../components/Section";
import { PageHeader } from "../components/PageHeader";
import { RecommendationCard } from "../components/RecommendationCard";
import { getRecommendations } from "../data/recommendations";
import { platforms } from "../data/platforms";

export const Results = () => {
  const location = useLocation();
  const assetType =
    (location.state as { assetType?: string })?.assetType || "Used machinery";
  const data = getRecommendations(assetType);

  const primaryPlatform = platforms.find(
    (platform) => platform.name === data.primary.platform
  );

  return (
    <main>
      <Section>
        <PageHeader
          eyebrow="Recommendation results"
          title="Your routing shortlist"
          subtitle="Based on your asset details, we matched the most effective channels and highlighted the trade-offs."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <RecommendationCard
            title={data.primary.platform}
            score={data.primary.score}
            route={data.primary.route}
            rationale={data.primary.rationale}
            highlight
          />
          <div className="space-y-4">
            {data.alternatives.map((alt) => (
              <RecommendationCard
                key={alt.platform}
                title={alt.platform}
                score={alt.score}
                route={alt.route}
                rationale={alt.rationale}
              />
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="surface-panel p-6">
            <p className="text-sm font-semibold">Trade-off summary</p>
            <ul className="mt-4 space-y-2 text-sm text-steel-600">
              {data.tradeoffs.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="surface-panel p-6">
            <p className="text-sm font-semibold">Suggested route</p>
            <p className="mt-3 text-sm text-steel-600">
              {data.primary.route} with {data.primary.platform} as the lead
              channel.
            </p>
            <p className="mt-4 text-xs text-steel-500">
              Asset type: {assetType}
            </p>
          </div>
          <div className="surface-panel p-6">
            <p className="text-sm font-semibold">Next actions</p>
            <div className="mt-4 flex flex-col gap-3">
              <Link to="/compare" className="btn-secondary">
                Compare all platforms
              </Link>
              {primaryPlatform ? (
                <Link
                  to={`/platform/${primaryPlatform.id}`}
                  className="btn-ghost"
                >
                  View {primaryPlatform.name} profile
                </Link>
              ) : null}
              <Link to="/premium" className="btn-primary">
                Unlock premium routing
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
};
