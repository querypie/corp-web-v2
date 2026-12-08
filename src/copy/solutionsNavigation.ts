import type { Locale } from "@/constants/i18n";
import { penetrationTestingMenuLabels } from "./penetrationTestingMenu";

export const solutionsMenuCopy = {
  en: {
    "penetration-testing": penetrationTestingMenuLabels.en,
    lingo: "Real-time Translation - Lingo",
    aru: "AI Agent for Work - Aru",
    qlm: "Enterprise LLM - QLM",
    qev: "Decision AI Model - QEV",
    "fde-services": "AI Expert Support - FDE Services",
    dlp: "Data Loss Prevention - DLP",
  },
  ko: {
    "penetration-testing": penetrationTestingMenuLabels.ko,
    lingo: "실시간 번역 - Lingo",
    aru: "업무 지원 AI 에이전트 - Aru",
    qlm: "기업용 LLM - QLM",
    qev: "의사결정 AI 모델 - QEV",
    "fde-services": "AI 전문가 지원 - FDE 서비스",
    dlp: "데이터 손실 방지 - DLP",
  },
  ja: {
    "penetration-testing": penetrationTestingMenuLabels.ja,
    lingo: "リアルタイム翻訳 - Lingo",
    aru: "業務を支援するAIエージェント - Aru",
    qlm: "企業向けLLM - QLM",
    qev: "意思決定AIモデル - QEV",
    "local-llm": "オンプレミスAI - Local LLM",
    "fde-services": "専任エンジニア支援 - FDEサービス",
    "as400-cobol": "レガシーシステム刷新 - AS/400・COBOL",
    "ai-crew": "社内業務効率化 - AI Crew",
    "ai-dashi": "自社サービスAI化 - AI Dashi",
  },
} satisfies Record<Locale, Record<string, string>>;
