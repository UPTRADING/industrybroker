import { Link } from "react-router-dom";

export const Footer = () => (
  <footer className="px-6 pb-10 pt-16">
    <div className="mx-auto w-full max-w-6xl rounded-3xl border border-haze-100 bg-white/80 p-10">
      <div className="grid gap-10 md:grid-cols-4">
        <div className="space-y-3">
          <p className="text-lg font-semibold">IndustryBroker</p>
          <p className="text-sm text-steel-600">
            Routing intelligence for industrial asset sales. Compare channels,
            align incentives, and execute faster.
          </p>
        </div>
        <div className="space-y-2 text-sm text-steel-600">
          <p className="text-ink-900 font-semibold">Product</p>
          <Link to="/compare">Platform comparison</Link>
          <br />
          <Link to="/premium">Premium reports</Link>
          <br />
          <Link to="/dashboard">Saved analyses</Link>
        </div>
        <div className="space-y-2 text-sm text-steel-600">
          <p className="text-ink-900 font-semibold">Resources</p>
          <span>Channel database</span>
          <br />
          <span>Asset routing playbooks</span>
          <br />
          <span>Market benchmarks</span>
        </div>
        <div className="space-y-2 text-sm text-steel-600">
          <p className="text-ink-900 font-semibold">Contact</p>
          <span>advisory@industrybroker.ai</span>
          <br />
          <span>London / Chicago / Munich</span>
        </div>
      </div>
      <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-haze-100 pt-6 text-xs text-steel-500 md:flex-row">
        <span>Prototype experience - 2026 IndustryBroker</span>
        <span>Not a broker. Not a marketplace. Decision intelligence only.</span>
      </div>
    </div>
  </footer>
);
