import { Link } from "react-router-dom";
import { Section } from "../components/Section";
import { PageHeader } from "../components/PageHeader";

const mockAssessments = [
  {
    id: "A-2911",
    asset: "CNC machining center",
    date: "21 Feb 2026",
    topRoute: "Machinio",
    status: "Active"
  },
  {
    id: "A-2887",
    asset: "Obsolete PLC spares",
    date: "18 Feb 2026",
    topRoute: "Automa.Net",
    status: "Completed"
  },
  {
    id: "A-2744",
    asset: "Packaging line liquidation",
    date: "10 Feb 2026",
    topRoute: "Surplex",
    status: "In review"
  }
];

export const Dashboard = () => (
  <main>
    <Section>
      <PageHeader
        eyebrow="Saved analyses"
        title="Routing dashboard"
        subtitle="Track your assessments, revisit recommendations, and manage uploaded asset lists."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="surface-panel p-6">
          <p className="text-sm font-semibold">Recent assessments</p>
          <div className="mt-4 overflow-hidden rounded-2xl border border-haze-100">
            <table className="w-full text-left text-sm">
              <thead className="table-head">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Asset</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Top route</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockAssessments.map((row, index) => (
                  <tr
                    key={row.id}
                    className={index % 2 === 0 ? "bg-white" : "bg-haze-50"}
                  >
                    <td className="px-4 py-3 font-semibold text-ink-900">
                      {row.id}
                    </td>
                    <td className="px-4 py-3 text-steel-600">{row.asset}</td>
                    <td className="px-4 py-3 text-steel-600">{row.date}</td>
                    <td className="px-4 py-3 text-steel-600">{row.topRoute}</td>
                    <td className="px-4 py-3 text-steel-600">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="space-y-6">
          <div className="surface-panel p-6">
            <p className="text-sm font-semibold">Saved uploads</p>
            <div className="mt-4 space-y-3 text-sm text-steel-600">
              <div className="flex items-center justify-between">
                <span>Midwest spare parts.xlsx</span>
                <span className="badge">Validated</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Packaging line photos.zip</span>
                <span className="badge">In review</span>
              </div>
            </div>
          </div>
          <div className="surface-panel p-6">
            <p className="text-sm font-semibold">Quick actions</p>
            <div className="mt-4 flex flex-col gap-3">
              <Link to="/intake" className="btn-primary">
                New assessment
              </Link>
              <Link to="/premium" className="btn-secondary">
                Request premium report
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Section>
  </main>
);
