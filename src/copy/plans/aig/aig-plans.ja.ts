import type { PricingProduct } from "../types";

// QueryPie AIG ライセンスプラン (ja): コミュニティ・スタンダード・エンタープライズ。
export const aigPricingJa: PricingProduct<"aig"> = {
  productKey: "aig",
  locale: "ja",
  tabLabel: "QueryPie AIG",
  plans: ["コミュニティ", "スタンダード", "エンタープライズ"],
  cards: [
    {
      name: "コミュニティ",
      description: "AI Gateway を無料で始め、主要機能をいち早く体験できます。",
      priceLabel: "無料",
      billingLabel: "最大5名",
      href: "https://pr-1606.ai-gateway-docs.dev.querypie.io/self-hosted/ja/install/quickstart/",
      ctaLabel: "今すぐインストール",
      features: [
        "LLMプロバイダー: OpenAI および OpenAI 互換カスタム",
        "MCPサーバー最大20台",
        "統合API・MCPツール・監査ログ",
        { type: "divider" },
        "インストールID 1件",
      ],
    },
    {
      name: "スタンダード",
      description: "チーム運用のための基本ライセンス。最小10名から開始します。",
      priceLabel: "個別見積もり",
      billingLabel: "最小10名",
      href: "/contact-us",
      ctaLabel: "お問い合わせ",
      features: [
        "すべてのLLMプロバイダー",
        "MCPサーバー無制限",
        "統合API・MCPツール・監査ログ",
        { type: "divider" },
        "オンライン技術サポート",
        "インストールガイド",
      ],
    },
    {
      name: "エンタープライズ",
      description: "大規模組織向けのカスタムライセンスと導入支援。",
      priceLabel: "個別見積もり",
      billingLabel: "柔軟なユーザー数",
      href: "/contact-us",
      ctaLabel: "お問い合わせ",
      tone: "primary",
      features: [
        "すべてのLLMプロバイダー",
        "MCPサーバー無制限",
        "統合API・MCPツール・監査ログ",
        { type: "divider" },
        "技術サポート",
        "技術オンボーディング",
        "インストールガイド",
      ],
    },
  ],
  comparisonGroups: [],
};
