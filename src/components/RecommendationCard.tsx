export const RecommendationCard = ({
  title,
  score,
  route,
  rationale,
  highlight
}: {
  title: string;
  score: number;
  route: string;
  rationale: string[];
  highlight?: boolean;
}) => (
  <div
    className={`rounded-3xl border p-6 shadow-soft transition ${
      highlight
        ? "border-ink-900 bg-ink-900 text-white"
        : "border-haze-100 bg-white"
    }`}
  >
    <div className="flex items-center justify-between">
      <p className={`text-sm ${highlight ? "text-white/80" : "text-steel-600"}`}>
        {route}
      </p>
      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold ${
          highlight ? "bg-white/15 text-white" : "bg-haze-100 text-steel-600"
        }`}
      >
        Fit score {score}
      </span>
    </div>
    <h3 className={`mt-4 text-2xl font-semibold ${highlight ? "" : "text-ink-900"}`}>
      {title}
    </h3>
    <ul className="mt-4 space-y-2 text-sm">
      {rationale.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <span className={`mt-1 h-1.5 w-1.5 rounded-full ${highlight ? "bg-white" : "bg-ink-900"}`} />
          <span className={highlight ? "text-white/80" : "text-steel-600"}>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);
