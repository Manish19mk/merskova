
export const industries = [
  // CORE INDUSTRIES
  {
    id: "automotive",
    name: "Automotive",
    slug: "automotive",
    group: "Core",
    description:
      "Digital experiences supporting automotive operations, dealership workflows, customer engagement, and business performance.",
    businessUnits: [],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    slug: "manufacturing",
    group: "Core",
    description:
      "Digital experiences for production operations, manufacturing visibility, operational monitoring, and performance analysis.",
    businessUnits: [],
  },
  {
    id: "supply-chain",
    name: "Supply Chain",
    slug: "supply-chain",
    group: "Core",
    description:
      "Applications supporting supply chain visibility, planning, inventory, and operational decision-making.",
    businessUnits: [
      {
        id: "supply-chain-planning",
        name: "Supply Chain Planning",
        description:
          "Planning workflows for demand, supply, and network performance.",
        productIds: ["supply-chain-intelligence"],
      },
      {
        id: "inventory-management",
        name: "Inventory Management",
        description:
          "Tools for inventory visibility, stock monitoring, and exception management.",
        productIds: ["supply-chain-intelligence"],
      },
      {
        id: "demand-planning",
        name: "Demand Planning",
        description:
          "Forecasting workflows for demand trends and planning variances.",
        productIds: ["supply-chain-intelligence"],
      },
    ],
  },
  {
    id: "logistics-transportation",
    name: "Logistics & Transportation",
    slug: "logistics-transportation",
    group: "Core",
    description:
      "Digital solutions for transportation operations, shipment visibility, logistics coordination, and delivery performance.",
    businessUnits: [],
  },
  {
    id: "retail",
    name: "Retail",
    slug: "retail",
    group: "Core",
    description:
      "Digital experiences for retail operations, merchandising, customer engagement, performance tracking, and business intelligence.",
    businessUnits: [],
  },
  {
    id: "consumer-packaged-goods",
    name: "Consumer Packaged Goods (CPG)",
    slug: "consumer-packaged-goods",
    group: "Core",
    description:
      "Digital experiences supporting consumer goods operations, commercial performance, trade spend, and brand analytics.",
    businessUnits: [],
  },

  // BUSINESS INDUSTRIES
  {
    id: "banking-financial-services",
    name: "Banking & Financial Services",
    slug: "banking-financial-services",
    group: "Business",
    description:
      "Digital experiences for financial operations, customer relationships, risk monitoring, and business intelligence.",
    businessUnits: [],
  },
  {
    id: "insurance",
    name: "Insurance",
    slug: "insurance",
    group: "Business",
    description:
      "Digital experiences supporting policy administration, claims operations, risk assessment, and customer servicing.",
    businessUnits: [],
  },
  {
    id: "telecommunications",
    name: "Telecommunications",
    slug: "telecommunications",
    group: "Business",
    description:
      "Digital solutions for telecom operations, subscriber management, service performance, and network insights.",
    businessUnits: [],
  },
  {
    id: "saas-enterprise-software",
    name: "SaaS / Enterprise Software",
    slug: "saas-enterprise-software",
    group: "Business",
    description:
      "Enterprise applications supporting business workflows, customer management, employee operations, and productivity.",
    businessUnits: [],
  },
  {
    id: "e-commerce",
    name: "E-commerce",
    slug: "e-commerce",
    group: "Business",
    description:
      "Digital commerce experiences for product discovery, online transactions, order management, and customer engagement.",
    businessUnits: [],
  },
  {
    id: "hospitality",
    name: "Hospitality",
    slug: "hospitality",
    group: "Business",
    description:
      "Digital experiences for hospitality brands, guest engagement, service discovery, and customer experience.",
    businessUnits: [],
  },
  {
    id: "travel",
    name: "Travel",
    slug: "travel",
    group: "Business",
    description:
      "Digital experiences supporting travel discovery, booking journeys, trip management, and traveler services.",
    businessUnits: [],
  },

  // SPECIALIZED INDUSTRIES
  {
    id: "healthcare-life-sciences",
    name: "Healthcare & Life Sciences",
    slug: "healthcare-life-sciences",
    group: "Specialized",
    description:
      "Digital experiences supporting healthcare delivery, patient engagement, clinical workflows, and life sciences operations.",
    businessUnits: [],
  },
  {
    id: "pharmaceuticals",
    name: "Pharmaceuticals",
    slug: "pharmaceuticals",
    group: "Specialized",
    description:
      "Digital solutions for pharmaceutical operations, research workflows, product information, and commercial analytics.",
    businessUnits: [],
  },
  {
    id: "energy-utilities",
    name: "Energy & Utilities",
    slug: "energy-utilities",
    group: "Specialized",
    description:
      "Digital experiences for energy operations, utility management, asset monitoring, and resource performance.",
    businessUnits: [],
  },
  {
    id: "real-estate-construction",
    name: "Real Estate & Construction",
    slug: "real-estate-construction",
    group: "Specialized",
    description:
      "Digital experiences for property discovery, architecture, construction workflows, and real estate operations.",
    businessUnits: [],
  },
  {
    id: "media-entertainment",
    name: "Media & Entertainment",
    slug: "media-entertainment",
    group: "Specialized",
    description:
      "Digital experiences for content discovery, media distribution, audience engagement, and entertainment platforms.",
    businessUnits: [],
  },
];
