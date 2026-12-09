import type { PricingProduct } from "../types";

// QueryPie AIG 라이선스 플랜 (ko): Community·Standard·Enterprise.
export const aigPricingKo: PricingProduct<"aig"> = {
  productKey: "aig",
  locale: "ko",
  tabLabel: "QueryPie AIG",
  plans: ["커뮤니티", "스탠다드", "엔터프라이즈"],
  cards: [
    {
      name: "커뮤니티",
      description: "AI Gateway의 핵심 기능을 무료로 경험하세요",
      priceLabel: "무료",
      billingLabel: "최대 5명 사용자",
      href: "https://pr-1606.ai-gateway-docs.dev.querypie.io/self-hosted/ko/install/quickstart/",
      ctaLabel: "지금 설치하기",
      features: [
        "LLM 프로바이더: OpenAI · OpenAI 호환 커스텀",
        "MCP 서버 최대 20개",
        "통합 API·MCP 도구·감사 로그",
        { type: "divider" },
        "설치 ID 1개",
      ],
    },
    {
      name: "스탠다드",
      description: "팀 운영을 위한 기본 라이선스, 최소 10명부터 시작합니다",
      priceLabel: "별도 문의",
      billingLabel: "최소 10명 사용자",
      href: "/contact-us",
      ctaLabel: "문의하기",
      features: [
        "모든 LLM 프로바이더",
        "MCP 서버 무제한",
        "통합 API·MCP 도구·감사 로그",
        { type: "divider" },
        "온라인 기술 지원",
        "설치 가이드 제공",
      ],
    },
    {
      name: "엔터프라이즈",
      description: "대규모 조직을 위한 맞춤형 라이선스와 도입 지원",
      priceLabel: "별도 문의",
      billingLabel: "유연한 사용자 수",
      href: "/contact-us",
      ctaLabel: "문의하기",
      tone: "primary",
      features: [
        "모든 LLM 프로바이더",
        "MCP 서버 무제한",
        "통합 API·MCP 도구·감사 로그",
        { type: "divider" },
        "기술 지원",
        "기술 온보딩",
        "설치 가이드 제공",
      ],
    },
  ],
  comparisonGroups: [],
};
