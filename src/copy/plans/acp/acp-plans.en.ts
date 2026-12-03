import type { PricingProduct } from "../types";

const mcpAccessControl = {
  value: "MCP Access Control",
  tone: "danger",
  description: {
    before: "AI Security and MCP Control: Moved to ",
    link: { label: "QueryPie AI Gateway", offering: "ai-gateway" },
  },
} as const;

// QueryPie ACP access control plans (en): public plan cards.
export const acpPricingEn: PricingProduct<"acp"> = {
  productKey: "acp",
  locale: "en",
  tabLabel: "QueryPie ACP",
  plans: ["Community", "Standard", "Enterprise"],
  cards: [
    {
      name: "Community",
      description: "Download and secure a free license for the Community edition with the same quality",
      priceLabel: "Free",
      href: "https://docs.querypie.com/en/installation/querypie-acp-community-edition",
      ctaLabel: "Install Now",
      features: [
        "Limited to 5 Users",
        "Database Access Control",
        "System Access Control",
        "Kubernetes Access Control",
        { value: "Web Access Control", tone: "danger" },
        mcpAccessControl,
        "AI Extensions",
        "Request and Approval Workflows",
      ],
    },
    {
      name: "Standard",
      description: "Offered exclusively to users who are satisfied with the Community edition; billed annually",
      priceLabel: "$50/mo/user",
      href: "/contact-us",
      ctaLabel: "Contact Us",
      features: [
        "At least 10 users",
        "Database Access Control",
        "System Access Control",
        "Kubernetes Access Control",
        { value: "Web Access Control", tone: "danger" },
        mcpAccessControl,
        "AI Extensions",
        "Request and Approval Workflows",
        { type: "divider" },
        "Online Technical Support",
        { value: "Technical Onboarding", tone: "danger" },
        { value: "Software Upgrade Support", tone: "danger" },
      ],
    },
    {
      name: "Enterprise",
      description: "Recommended for teams seeking professional deployment support and services",
      priceLabel: "Let's Talk",
      href: "/contact-us",
      ctaLabel: "Contact Us",
      tone: "primary",
      features: [
        "Flexible User Capacity",
        "Database Access Control",
        "System Access Control",
        "Kubernetes Access Control",
        "Web Access Control",
        mcpAccessControl,
        "AI Extensions",
        "Request and Approval Workflows",
        { type: "divider" },
        "Technical Support",
        "Technical Onboarding",
        "Software Upgrade Support",
      ],
    },
  ],
  comparisonGroups: [],
};
