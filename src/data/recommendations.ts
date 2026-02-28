export type Recommendation = {
  primary: {
    platform: string;
    score: number;
    route: string;
    rationale: string[];
  };
  alternatives: Array<{
    platform: string;
    score: number;
    route: string;
    rationale: string[];
  }>;
  tradeoffs: string[];
};

const base = {
  tradeoffs: [
    "Highest price vs. fastest close is the core trade-off.",
    "Managed liquidation reduces effort but adds fees.",
    "Specialist networks improve accuracy for niche parts."
  ]
};

export const getRecommendations = (assetType: string): Recommendation => {
  const normalized = assetType.toLowerCase();

  if (normalized.includes("spare") || normalized.includes("automation")) {
    return {
      primary: {
        platform: "Automa.Net",
        score: 92,
        route: "Specialist parts network",
        rationale: [
          "High concentration of MRO buyers",
          "RFQ workflows for obsolete parts",
          "Strong taxonomy for automation SKUs"
        ]
      },
      alternatives: [
        {
          platform: "EquipNet",
          score: 78,
          route: "Managed resale",
          rationale: ["Managed listings", "Enterprise buyer access"]
        },
        {
          platform: "Machinio",
          score: 72,
          route: "Marketplace",
          rationale: ["Large buyer funnel", "Easy listing setup"]
        }
      ],
      tradeoffs: base.tradeoffs
    };
  }

  if (normalized.includes("liquidation") || normalized.includes("lot")) {
    return {
      primary: {
        platform: "Surplex",
        score: 90,
        route: "Auction",
        rationale: [
          "Auction expertise for bulk lots",
          "Fast close for time-sensitive sales",
          "On-site valuation support"
        ]
      },
      alternatives: [
        {
          platform: "Bid on Equipment",
          score: 82,
          route: "Auction",
          rationale: ["North America reach", "Rapid buyer responses"]
        },
        {
          platform: "EquipNet",
          score: 76,
          route: "Managed resale",
          rationale: ["Portfolio handling", "Global buyer reach"]
        }
      ],
      tradeoffs: base.tradeoffs
    };
  }

  return {
    primary: {
      platform: "Machinio",
      score: 88,
      route: "Marketplace",
      rationale: [
        "High visibility for common machinery",
        "Strong inbound buyer traffic",
        "Competitive listing costs"
      ]
    },
    alternatives: [
      {
        platform: "Kitmondo",
        score: 81,
        route: "Marketplace",
        rationale: ["International demand", "Broker support tools"]
      },
      {
        platform: "EquipNet",
        score: 77,
        route: "Managed resale",
        rationale: ["Full-service asset management", "Global reach"]
      }
    ],
    tradeoffs: base.tradeoffs
  };
};
