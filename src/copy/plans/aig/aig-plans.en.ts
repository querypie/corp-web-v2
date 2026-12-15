import type { PricingProduct } from "../types";

// QueryPie AIG licensing plans (en): Community, Standard, and Enterprise.
export const aigPricingEn: PricingProduct<"aig"> = {
  productKey: "aig",
  locale: "en",
  tabLabel: "QueryPie AIG",
  plans: ["Community", "Standard", "Enterprise"],
  cards: [
    {
      name: "Community",
      description: "Start AI Gateway for free and explore the core features first.",
      priceLabel: "Free",
      billingLabel: "Up to 5 users",
      href: "https://pr-1606.ai-gateway-docs.dev.querypie.io/self-hosted/install/quickstart/",
      ctaLabel: "Install now",
      features: [
        "LLM providers: OpenAI and OpenAI-compatible custom",
        "Up to 20 MCP servers",
        "Unified API, MCP tools, and audit logs",
        { type: "divider" },
        "One installation ID",
      ],
    },
    {
      name: "Standard",
      description: "The baseline license for team operations, starting at 10 users.",
      priceLabel: "Contact us",
      billingLabel: "Minimum 10 users",
      href: "/contact-us",
      ctaLabel: "Contact us",
      features: [
        "All LLM providers",
        "Unlimited MCP servers",
        "Unified API, MCP tools, and audit logs",
        { type: "divider" },
        "Online technical support",
        "Installation guide",
      ],
    },
    {
      name: "Enterprise",
      description: "A tailored license and onboarding for large organizations.",
      priceLabel: "Contact us",
      billingLabel: "Flexible user count",
      href: "/contact-us",
      ctaLabel: "Contact us",
      tone: "primary",
      features: [
        "All LLM providers",
        "Unlimited MCP servers",
        "Unified API, MCP tools, and audit logs",
        { type: "divider" },
        "Technical support",
        "Technical onboarding",
        "Installation guide",
      ],
    },
  ],
  comparisonGroups: [],
};
