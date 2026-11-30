import type { Locale } from "@/constants/i18n";

function localizedPhoto(name: string, original: string, originalLocale: Locale,
  width: number, height: number, alt: Record<Locale, string>) {
  const path = (locale: Locale) => locale === originalLocale
    ? original
    : `/assets/pages/anniversary/localized/${name}-${locale}.webp`;
  return {
    src: original,
    srcByLocale: { en: path("en"), ko: path("ko"), ja: path("ja") },
    width,
    height,
    alt,
    credit: "QueryPie",
  };
}

export const anniversaryProductPhotos = {
  lingo: localizedPhoto("lingo", "/news/lingo-og.webp", "en", 1280, 720, {
    ko: "실시간 통역 서비스 Lingo: AI 음성 기록, 실시간 번역과 AI 회의록",
    en: "Lingo real-time interpretation: AI transcription, live translation, and AI notes",
    ja: "リアルタイム通訳サービスLingo：AI文字起こし、リアルタイム翻訳、AI議事録",
  }),
  notepie: localizedPhoto("notepie", "/news/notepie-og.webp", "en", 1280, 720, {
    ko: "NotePie: 자료를 바탕으로 질문, 요약, 슬라이드와 팟캐스트를 만드는 업무 흐름",
    en: "NotePie: questions, summaries, slides, and podcasts in one workflow",
    ja: "NotePie：資料をもとに質問、要約、スライド、ポッドキャストを作成する業務フロー",
  }),
  acpAiPack: localizedPhoto("acp-ai-pack", "/news/ai-pack-en.webp", "en", 1191, 666, {
    ko: "ACP AI Pack이 자연어로 요청한 지난달 매출 상위 5개 제품 조회를 SQL로 변환하는 예시",
    en: "ACP AI Pack converting a natural language request for last month’s top five products into SQL",
    ja: "ACP AI Packが先月の売上上位5商品の自然言語リクエストをSQLに変換する例",
  }),
  fdeJapan: {
    src: "/assets/pages/anniversary/japan-fde-team.webp",
    width: 1600,
    height: 1200,
    alt: {
      ko: "일본 FDE 현장에서 노트북을 펼친 회의 테이블에 함께 모인 팀원들",
      en: "Team members gathered around a meeting table with laptops at an FDE site in Japan",
      ja: "日本のFDE現場で、ノートPCを広げた会議テーブルを囲むチームメンバー",
    },
    credit: "QueryPie",
  },
  aru: localizedPhoto("aru", "/news/aru-launch/thumbnail.png", "ja", 1200, 630, {
    ko: "데스크톱 AI 에이전트 Aru: 도구와 스킬을 하나의 워크스페이스에서 활용",
    en: "Aru desktop AI agent: tools and skills in one workspace",
    ja: "デスクトップAIエージェントAru：ツールとスキルを一つのワークスペースに",
  }),
  qlm: localizedPhoto("qlm", "/assets/pages/anniversary/localized/qlm-en.webp", "en", 1600, 900, {
    ko: "문서 요약, 위험 요인 분석과 코드 생성을 대화로 요청하는 QLM 활용 콘셉트 이미지",
    en: "Concept illustration of using QLM to summarize documents, analyze risks, and generate code through conversation",
    ja: "対話で文書の要約、リスク分析、コード生成を依頼するQLMの活用コンセプト画像",
  }),
};
