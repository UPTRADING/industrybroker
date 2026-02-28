import { platforms } from "../data/platforms";

const headers = [
  "Platform",
  "Best for",
  "Asset type",
  "Geography",
  "Selling model",
  "Seller effort",
  "Likely speed",
  "Likely reach",
  "Fee style",
  "Ideal use case"
];

export const ComparisonTable = () => (
  <div className="overflow-hidden rounded-3xl border border-haze-100 bg-white shadow-soft">
    <table className="w-full text-left text-sm">
      <thead className="table-head">
        <tr>
          {headers.map((head) => (
            <th key={head} className="px-4 py-3">
              {head}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {platforms.map((platform, index) => (
          <tr
            key={platform.id}
            className={index % 2 === 0 ? "bg-white" : "bg-haze-50"}
          >
            <td className="px-4 py-4 font-semibold text-ink-900">
              {platform.name}
            </td>
            <td className="px-4 py-4 text-steel-600">{platform.bestFor}</td>
            <td className="px-4 py-4 text-steel-600">
              {platform.assetTypes.join(", ")}
            </td>
            <td className="px-4 py-4 text-steel-600">{platform.geography}</td>
            <td className="px-4 py-4 text-steel-600">{platform.sellingModel}</td>
            <td className="px-4 py-4 text-steel-600">{platform.sellerEffort}</td>
            <td className="px-4 py-4 text-steel-600">{platform.likelySpeed}</td>
            <td className="px-4 py-4 text-steel-600">{platform.likelyReach}</td>
            <td className="px-4 py-4 text-steel-600">{platform.feeStyle}</td>
            <td className="px-4 py-4 text-steel-600">{platform.idealUseCase}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
