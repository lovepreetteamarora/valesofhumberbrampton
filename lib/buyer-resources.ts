export const BUYER_RESOURCES = [
  {
    id: "floor-plans",
    title: "42′, 45′ & 47′ Floor Plans",
    action: "Get detached floor plans",
    preview: "plan",
    description:
      "Request Trinity Point’s upcoming 42′, 45′ and 47′ single-detached floor plans to compare bedroom counts, kitchen layouts, main-floor ceilings, and garage widths upon release.",
  },
  {
    id: "price-list",
    title: "Price List & Lot Availability",
    action: "Request price list",
    preview: "document",
    description:
      "Ask for the Vales of the Humber first-release price list and lot availability sheet. Compare pricing across 42′, 45′ and 47′ lots, ravine premiums, and available elevations.",
  },
  {
    id: "site-plan",
    title: "Community Site Plan",
    action: "Get site plan",
    preview: "plan",
    description:
      "Request the Trinity Point Vales of the Humber site plan to inspect streetscapes, cul-de-sacs, lot depths, and orientation near Countryside Drive, McVean Drive, and green spaces.",
  },
  {
    id: "deposit-structure",
    title: "Deposit Structure",
    action: "Get deposit schedule",
    preview: "document",
    description:
      "Review Trinity Point’s deposit milestones from signing to closing so you can structure down-payment liquidity and mortgage pre-approval ahead of release day.",
  },
  {
    id: "features-finishes",
    title: "Features & Finishes",
    action: "Get feature sheet",
    preview: "document",
    description:
      "Request Trinity Point’s standard interior and exterior specifications — including stonework, cabinetry, flooring, ceiling heights, and Design Studio upgrade options.",
  },
  {
    id: "brochure-incentives",
    title: "Brochure & Builder Incentives",
    action: "Request brochure & offers",
    preview: "document",
    description:
      "Ask for the Vales of the Humber brochure and any confirmed first-release incentives, decor credits, or capped closing adjustments once published by Trinity Point.",
  },
] as const;

export type BuyerResource = (typeof BUYER_RESOURCES)[number];
