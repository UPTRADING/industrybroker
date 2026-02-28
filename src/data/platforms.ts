export type Platform = {
  id: string;
  name: string;
  tagline: string;
  bestFor: string;
  assetTypes: string[];
  geography: string;
  sellingModel: string;
  sellerEffort: string;
  likelySpeed: string;
  likelyReach: string;
  feeStyle: string;
  idealUseCase: string;
  strengths: string[];
  weaknesses: string[];
  idealSellerProfile: string;
  suitableAssets: string[];
  whenToUse: string[];
  whenNotToUse: string[];
  alternatives: string[];
  website: string;
};

export const platforms: Platform[] = [
  {
    id: "machinio",
    name: "Machinio",
    tagline: "Global marketplace for used machinery listings.",
    bestFor: "High-visibility listings for common machinery.",
    assetTypes: ["CNC", "metalworking", "packaging", "process equipment"],
    geography: "North America + Europe",
    sellingModel: "Marketplace listings",
    sellerEffort: "Medium",
    likelySpeed: "Medium",
    likelyReach: "High",
    feeStyle: "Subscription + lead fees",
    idealUseCase: "Standard used equipment with broad demand.",
    strengths: [
      "Large buyer audience",
      "Strong SEO reach",
      "Easy listing workflow"
    ],
    weaknesses: [
      "High competition on common assets",
      "Limited support for parts"
    ],
    idealSellerProfile: "Dealers or OEMs with frequent equipment listings.",
    suitableAssets: ["Used machines", "surplus equipment"],
    whenToUse: [
      "You need fast inbound buyer traffic",
      "You have common machinery models"
    ],
    whenNotToUse: [
      "Asset is highly specialized",
      "You need full-service liquidation"
    ],
    alternatives: ["EquipNet", "Surplex"],
    website: "https://www.machinio.com"
  },
  {
    id: "surplex",
    name: "Surplex",
    tagline: "European auction and resale specialist.",
    bestFor: "Structured auctions for industrial equipment.",
    assetTypes: ["metalworking", "manufacturing lines", "tooling"],
    geography: "Europe",
    sellingModel: "Auction + brokerage",
    sellerEffort: "Low",
    likelySpeed: "Fast",
    likelyReach: "Medium",
    feeStyle: "Seller commission",
    idealUseCase: "Time-sensitive plant closures or line sell-offs.",
    strengths: ["Auction expertise", "On-site valuation", "EU buyer base"],
    weaknesses: ["Less flexible pricing", "Auction timelines"],
    idealSellerProfile: "Factories exiting a product line or consolidating.",
    suitableAssets: ["Complete lines", "industrial lots"],
    whenToUse: [
      "You need an auction process",
      "You want managed liquidation"
    ],
    whenNotToUse: [
      "You need direct private sale",
      "You want to set fixed pricing"
    ],
    alternatives: ["EquipNet", "Bid on Equipment"],
    website: "https://www.surplex.com"
  },
  {
    id: "automa-net",
    name: "Automa.Net",
    tagline: "Specialist network for industrial automation parts.",
    bestFor: "Obsolete automation spare parts.",
    assetTypes: ["PLC", "drives", "automation spares"],
    geography: "Global",
    sellingModel: "Specialist network + RFQ",
    sellerEffort: "Low",
    likelySpeed: "Medium",
    likelyReach: "Targeted",
    feeStyle: "Transaction fee",
    idealUseCase: "Legacy automation parts and MRO inventory.",
    strengths: ["Targeted buyers", "Strong parts taxonomy", "RFQ workflows"],
    weaknesses: ["Less suitable for large machines"],
    idealSellerProfile: "Maintenance teams and parts resellers.",
    suitableAssets: ["Obsolete spares", "control components"],
    whenToUse: [
      "You are selling PLCs or automation parts",
      "You need qualified buyers"
    ],
    whenNotToUse: ["You are selling full machines"],
    alternatives: ["EquipNet", "Kitmondo"],
    website: "https://www.automa.net"
  },
  {
    id: "equipnet",
    name: "EquipNet",
    tagline: "Global industrial asset management and resale.",
    bestFor: "Managed resale for large equipment portfolios.",
    assetTypes: ["process equipment", "lab assets", "packaging"],
    geography: "Global",
    sellingModel: "Managed sales + marketplace",
    sellerEffort: "Low",
    likelySpeed: "Medium",
    likelyReach: "High",
    feeStyle: "Service fee + commission",
    idealUseCase: "Corporate asset disposition programs.",
    strengths: ["End-to-end service", "Global buyer network", "Asset tagging"],
    weaknesses: ["Longer onboarding", "Enterprise pricing"],
    idealSellerProfile: "Large manufacturers with recurring surplus.",
    suitableAssets: ["Surplus inventory", "lab and production"],
    whenToUse: [
      "You need managed services",
      "You are selling across regions"
    ],
    whenNotToUse: ["You want a self-serve listing"],
    alternatives: ["Machinio", "Surplex"],
    website: "https://www.equipnet.com"
  },
  {
    id: "kitmondo",
    name: "Kitmondo",
    tagline: "Machinery marketplace with global buyer reach.",
    bestFor: "Used machinery with international demand.",
    assetTypes: ["plastics", "printing", "woodworking"],
    geography: "Global",
    sellingModel: "Marketplace listings",
    sellerEffort: "Medium",
    likelySpeed: "Medium",
    likelyReach: "High",
    feeStyle: "Listing + success fee",
    idealUseCase: "Cross-border resale of niche machinery.",
    strengths: ["International exposure", "Broker tools"],
    weaknesses: ["Varied buyer quality"],
    idealSellerProfile: "Dealers expanding export reach.",
    suitableAssets: ["Used machinery", "specialized equipment"],
    whenToUse: ["You need global visibility"],
    whenNotToUse: ["You need auction services"],
    alternatives: ["Machinio", "Surplex"],
    website: "https://www.kitmondo.com"
  },
  {
    id: "bid-on-equipment",
    name: "Bid on Equipment",
    tagline: "Marketplace with auction-style pricing dynamics.",
    bestFor: "Auction-based sales in North America.",
    assetTypes: ["construction", "agri", "manufacturing"],
    geography: "North America",
    sellingModel: "Marketplace + auction",
    sellerEffort: "Medium",
    likelySpeed: "Fast",
    likelyReach: "Medium",
    feeStyle: "Success fee",
    idealUseCase: "Time-bound sales for used equipment.",
    strengths: ["Auction reach", "Fast closing"],
    weaknesses: ["Price volatility"],
    idealSellerProfile: "Sellers prioritizing speed over price control.",
    suitableAssets: ["Used equipment", "fleet reductions"],
    whenToUse: ["You need faster sales"],
    whenNotToUse: ["You need price certainty"],
    alternatives: ["Surplex", "Machinio"],
    website: "https://www.bid-on-equipment.com"
  }
];
