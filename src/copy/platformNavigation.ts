import type { Locale } from "@/constants/i18n";

export const platformMenuCopy: Record<Locale, { aip: string; acp: string; aig: string }> = {
  en: {
    aip: "AI Platform - AIP",
    acp: "Access Control Platform - ACP",
    aig: "AI Gateway - AIG",
  },
  ko: {
    aip: "AI 플랫폼 - AIP",
    acp: "접근 제어 플랫폼 - ACP",
    aig: "AI 게이트웨이 - AIG",
  },
  ja: {
    aip: "AIプラットフォーム - AIP",
    acp: "アクセス制御プラットフォーム - ACP",
    aig: "AIゲートウェイ - AIG",
  },
};
