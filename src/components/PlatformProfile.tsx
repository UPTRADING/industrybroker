import { Platform } from "../data/platforms";
import { Link } from "react-router-dom";

export const PlatformProfile = ({ platform }: { platform: Platform }) => (
  <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
    <div className="space-y-6">
      <div className="surface-panel p-6">
        <p className="section-label">Overview</p>
        <h2 className="mt-3 text-3xl font-semibold">{platform.name}</h2>
        <p className="mt-3 text-steel-600">{platform.tagline}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold text-steel-500">Best for</p>
            <p className="mt-2 text-sm text-ink-900">{platform.bestFor}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-steel-500">Selling model</p>
            <p className="mt-2 text-sm text-ink-900">{platform.sellingModel}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-steel-500">Geography</p>
            <p className="mt-2 text-sm text-ink-900">{platform.geography}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-steel-500">Fee style</p>
            <p className="mt-2 text-sm text-ink-900">{platform.feeStyle}</p>
          </div>
        </div>
      </div>
      <div className="surface-panel p-6">
        <p className="text-sm font-semibold">Ideal seller profile</p>
        <p className="mt-3 text-sm text-steel-600">{platform.idealSellerProfile}</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="surface-panel p-6">
          <p className="text-sm font-semibold">Strengths</p>
          <ul className="mt-3 space-y-2 text-sm text-steel-600">
            {platform.strengths.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
        <div className="surface-panel p-6">
          <p className="text-sm font-semibold">Weaknesses</p>
          <ul className="mt-3 space-y-2 text-sm text-steel-600">
            {platform.weaknesses.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
    <div className="space-y-6">
      <div className="surface-panel p-6">
        <p className="text-sm font-semibold">Suitable assets</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {platform.suitableAssets.map((asset) => (
            <span key={asset} className="badge">
              {asset}
            </span>
          ))}
        </div>
      </div>
      <div className="surface-panel p-6">
        <p className="text-sm font-semibold">When to use it</p>
        <ul className="mt-3 space-y-2 text-sm text-steel-600">
          {platform.whenToUse.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </div>
      <div className="surface-panel p-6">
        <p className="text-sm font-semibold">When not to use it</p>
        <ul className="mt-3 space-y-2 text-sm text-steel-600">
          {platform.whenNotToUse.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </div>
      <div className="surface-panel p-6">
        <p className="text-sm font-semibold">Related alternatives</p>
        <div className="mt-3 space-y-2 text-sm text-steel-600">
          {platform.alternatives.map((alt) => (
            <div key={alt} className="flex items-center justify-between">
              <span>{alt}</span>
              <Link to="/compare" className="text-ink-900 font-semibold">
                Compare
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
