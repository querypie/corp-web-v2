import type { PricingProduct } from "../types";

const mcpAccessControl = {
  value: "MCP 액세스 제어",
  tone: "danger",
  description: {
    before: "AI 보안 및 MCP 제어 : ",
    link: { label: "QueryPie AI Gateway", offering: "ai-gateway" },
    after: "로 이관",
  },
} as const;

// QueryPie ACP 접근 제어 요금 원본 (ko): 공개 플랜 카드 데이터.
export const acpPricingKo: PricingProduct<"acp"> = {
  productKey: "acp",
  locale: "ko",
  tabLabel: "QueryPie ACP",
  plans: ["커뮤니티", "스탠다드", "엔터프라이즈"],
  cards: [
    {
      name: "커뮤니티",
      description: "동일한 품질의 Community 에디션 무료 라이선스를 다운로드하세요",
      priceLabel: "무료",
      href: "https://docs.querypie.com/ko/installation/querypie-acp-community-edition",
      ctaLabel: "지금 설치하기",
      features: [
        "최대 5명 사용자",
        "데이터베이스 액세스 제어",
        "시스템 액세스 제어",
        "Kubernetes 액세스 제어",
        { value: "웹 액세스 제어", tone: "danger" },
        mcpAccessControl,
        "AI Extensions",
        "요청 및 승인 워크플로우",
      ],
    },
    {
      name: "스탠다드",
      description: "Community 에디션에 만족하신 사용자에게만 제공되며, 연간 결제만 가능합니다",
      priceLabel: "$50/월/사용자",
      href: "https://docs.querypie.com/ko/support/standard-edition",
      ctaLabel: "문의하기",
      features: [
        "최소 10명 사용자",
        "데이터베이스 액세스 제어",
        "시스템 액세스 제어",
        "Kubernetes 액세스 제어",
        { value: "웹 액세스 제어", tone: "danger" },
        mcpAccessControl,
        "AI Extensions",
        "요청 및 승인 워크플로우",
        { type: "divider" },
        "온라인 기술 지원",
        { value: "기술 온보딩", tone: "danger" },
        { value: "소프트웨어 업그레이드 지원", tone: "danger" },
      ],
    },
    {
      name: "Enterprise",
      description: "전문적인 도입 지원과 서비스를 원하는 팀에 추천합니다",
      priceLabel: "별도 문의",
      href: "/contact-us",
      ctaLabel: "문의하기",
      tone: "primary",
      features: [
        "유연한 사용자 수 설정",
        "데이터베이스 액세스 제어",
        "시스템 액세스 제어",
        "Kubernetes 액세스 제어",
        "웹 액세스 제어",
        mcpAccessControl,
        "AI Extensions",
        "요청 및 승인 워크플로우",
        { type: "divider" },
        "기술 지원",
        "기술 온보딩",
        "소프트웨어 업그레이드 지원",
      ],
    },
  ],
  comparisonGroups: [],
};
