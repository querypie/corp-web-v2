import { describe, expect, it } from "vitest";
import {
  getDemoSubItems,
  getCompanySubItems,
  getFeaturesSubItems,
  getFooterHref,
  getPlansSubItems,
  getPlatformSubItems,
  getPrimaryNavHref,
  getResourcesSubItems,
  getShellMenuCopy,
  getSolutionsSubItems,
} from "./navigation";

describe("플랫폼과 일본 전용 솔루션", () => {
  it.each([
    ["ko", "AI 모의 해킹 서비스"],
    ["ja", "AI ペネトレーション・ループ"],
    ["en", "AI Penetration Testing Service"],
  ])("%s 모의 해킹 메뉴에 AI 서비스명을 표시한다", (locale, label) => {
    expect(getSolutionsSubItems(locale)[0]).toEqual({
      label,
      href: `/${locale}/penetration-testing`,
    });
  });

  it.each(["en", "ko", "ja"])("%s 솔루션은 설명과 이름을 대시로 구분하고 푸터도 같은 주소로 연결한다", (locale) => {
    const items = getSolutionsSubItems(locale, { includeDlpPlatform: true });
    for (const item of items) {
      if (!item.href.endsWith("/penetration-testing")) {
        const parts = item.label.split(" - ");
        expect(parts).toHaveLength(2);
        expect(parts.every((part) => part.trim().length > 0)).toBe(true);
      }
      expect(getFooterHref(item.label, locale)).toBe(item.href);
    }
    expect(getShellMenuCopy(locale, { includeDlpPlatform: true }).footerSections[1].items)
      .toEqual(items.map((item) => item.label));
  });

  it.each(["en", "ko", "ja"])("%s 플랫폼은 언어별 제품 순서로 연결한다", (locale) => {
    expect(getPlatformSubItems(locale).map((item) => item.href)).toEqual([
      `/${locale}/${locale === "ja" ? "aip" : "acp"}`,
      `/${locale}/${locale === "ja" ? "acp" : "aip"}`,
      `/${locale}/ai-gateway`,
    ]);
    for (const item of getPlatformSubItems(locale)) {
      expect(item.label.split(" - ")).toHaveLength(2);
      expect(getFooterHref(item.label, locale)).toBe(item.href);
    }
    expect(getShellMenuCopy(locale).footerSections[0].items)
      .toEqual(getPlatformSubItems(locale).map((item) => item.label));
  });

  it.each([
    ["en", "Data Loss Prevention - DLP"],
    ["ko", "데이터 손실 방지 - DLP"],
  ])("%s Preview 메뉴에는 DLP 제품 소개를 추가한다", (locale, label) => {
    const items = getSolutionsSubItems(locale, { includeDlpPlatform: true });

    expect(items.at(-1)).toEqual({ label, href: `/${locale}/dlp` });
    expect(getFooterHref(label, locale)).toBe(`/${locale}/dlp`);
    expect(getPlatformSubItems(locale, { includeDlpPlatform: true }).map((item) => item.href))
      .not.toContain(`/${locale}/dlp`);
    expect(getSolutionsSubItems(locale).map((item) => item.href))
      .toEqual([`/${locale}/penetration-testing`, `https://lingo.querypie.ai/${locale}`, `https://aru.querypie.ai/${locale}`, `/${locale}/qlm`, `/${locale}/qev`, `/${locale}/fde-services`]);
  });

  it("일본어 Preview 메뉴와 푸터에서는 DLP 제품 소개를 숨긴다", () => {
    expect(getPlatformSubItems("ja", { includeDlpPlatform: true }).map((item) => item.href)).toEqual([
      "/ja/aip",
      "/ja/acp",
      "/ja/ai-gateway",
    ]);
    expect(getShellMenuCopy("ja", { includeDlpPlatform: true }).footerSections[0].items)
      .not.toContain("データ損失防止 (DLP)");
  });

  it("세 언어의 솔루션과 푸터에서 Lingo·Aru 다음에 QLM·QEV를 표시한다", () => {
    for (const [locale, labels] of [
      ["en", ["Decision AI Model - QEV", "Enterprise LLM - QLM"]],
      ["ko", ["의사결정 AI 모델 - QEV", "기업용 LLM - QLM"]],
      ["ja", ["意思決定AIモデル - QEV", "企業向けLLM - QLM"]],
    ] as const) {
      const items = getSolutionsSubItems(locale);
      expect(items.slice(3, 5)).toEqual([
        { label: labels[1], href: `/${locale}/qlm` },
        { label: labels[0], href: `/${locale}/qev` },
      ]);
      const footerItems = getShellMenuCopy(locale).footerSections[1].items;
      expect(footerItems.slice(3, 5)).toEqual([labels[1], labels[0]]);
      for (const item of items.slice(1, 5)) {
        expect(getFooterHref(item.label, locale)).toBe(item.href);
      }
    }
  });

  it("일본어 솔루션은 모의 해킹을 첫 메뉴로 표시한다", () => {
    expect(getSolutionsSubItems("ja")).toEqual([
      { label: "AI ペネトレーション・ループ", href: "/ja/penetration-testing" },
      { label: "リアルタイム翻訳 - Lingo", href: "https://lingo.querypie.ai/ja" },
      { label: "業務を支援するAIエージェント - Aru", href: "https://aru.querypie.ai/ja" },
      { label: "企業向けLLM - QLM", href: "/ja/qlm" },
      { label: "意思決定AIモデル - QEV", href: "/ja/qev" },
      { label: "オンプレミスAI - Local LLM", href: "/ja/local-llm" },
      { label: "専任エンジニア支援 - FDEサービス", href: "/ja/fde-services" },
      { label: "レガシーシステム刷新 - AS/400・COBOL", href: "/ja/as400-cobol" },
      { label: "社内業務効率化 - AI Crew", href: "/ja/ai-crew" },
      { label: "自社サービスAI化 - AI Dashi", href: "/ja/ai-dashi" },
    ]);
  });
});

describe("getDemoSubItems", () => {
  it("Demo 메뉴를 CMS demo 경로로 연결한다", () => {
    expect(getDemoSubItems("en")).toEqual([
      { label: "ACP Use Cases", href: "/en/demo/acp" },
      { label: "AIP Use Cases", href: "/en/demo/aip" },
    ]);
  });

  it("locale별 prefix를 붙인다", () => {
    expect(getDemoSubItems("ko")).toEqual([
      { label: "ACP 활용", href: "/ko/demo/acp" },
      { label: "AIP 활용", href: "/ko/demo/aip" },
    ]);
  });
});

describe("getFeaturesSubItems", () => {
  it("Features 메뉴를 Demo / Resources 목록 경로로 연결한다", () => {
    expect(getFeaturesSubItems("en")).toEqual([
      { label: "Demo", href: "/en/demo" },
      { label: "Resources", href: "/en/resources" },
    ]);
  });

  it("locale별 prefix를 붙인다", () => {
    expect(getFeaturesSubItems("ko")).toEqual([
      { label: "데모", href: "/ko/demo" },
      { label: "리소스", href: "/ko/resources" },
    ]);
  });
});

describe("getResourcesSubItems", () => {
  it("Resources 메뉴를 CMS resources 경로로 연결한다", () => {
    expect(getResourcesSubItems("en")).toEqual([
      { label: "Introduction Decks", href: "/en/introduction-deck" },
      { label: "Glossary", href: "/en/glossary" },
      { label: "Manuals", href: "/en/manuals" },
      { label: "White Papers", href: "/en/whitepapers" },
      { label: "Blog", href: "/en/blog" },
      { label: "ACP Lab Notes", href: "/en/acp-lab-notes" },
      { label: "VOC", href: "/en/voc" },
      { label: "Events", href: "/en/events" },
    ]);
  });

  it("locale별 prefix를 붙인다", () => {
    expect(getResourcesSubItems("ko")).toEqual([
      { label: "제품 소개", href: "/ko/introduction-deck" },
      { label: "용어집", href: "/ko/glossary" },
      { label: "매뉴얼", href: "/ko/manuals" },
      { label: "화이트페이퍼", href: "/ko/whitepapers" },
      { label: "블로그", href: "/ko/blog" },
      { label: "ACP 실습 노트", href: "/ko/acp-lab-notes" },
      { label: "고객의 목소리", href: "/ko/voc" },
      { label: "이벤트", href: "/ko/events" },
    ]);
  });
});

describe("getCompanySubItems", () => {
  it("News 메뉴를 public news 경로로 연결한다", () => {
    expect(getCompanySubItems("ko")).toContainEqual({ label: "뉴스", href: "/ko/news" });
  });
});

describe("getShellMenuCopy", () => {
  it("GNB 상위 메뉴를 Platform / Solutions / Demo / Resource / Company / Plans 순서로 반환한다", () => {
    expect(getShellMenuCopy("en").navItems).toEqual(["Platform", "Solutions", "Demo", "Resource", "Company", "Plans"]);
    expect(getShellMenuCopy("ko").navItems).toEqual(["플랫폼", "솔루션", "데모", "리소스", "회사", "가격 · 플랜"]);
    expect(getShellMenuCopy("ja").navItems).toEqual(["プラットフォーム", "ソリューション", "デモ", "リソース", "会社"]);
  });

  it("GNB CTA 라벨을 locale별로 반환한다", () => {
    expect(getShellMenuCopy("en").navActionLabel).toBe("View Pricing");
    expect(getShellMenuCopy("ko").navActionLabel).toBe("가격 알아보기");
    expect(getShellMenuCopy("ja").navActionLabel).toBe("無料で始める");
  });

  it("푸터 메뉴를 locale별로 반환한다", () => {
    expect(getShellMenuCopy("ko").footerSections).toEqual([
      { title: "플랫폼", items: ["접근 제어 플랫폼 - ACP", "AI 플랫폼 - AIP", "AI 게이트웨이 - AIG"] },
      { title: "솔루션", items: ["AI 모의 해킹 서비스", "실시간 번역 - Lingo", "업무 지원 AI 에이전트 - Aru", "기업용 LLM - QLM", "의사결정 AI 모델 - QEV", "AI 전문가 지원 - FDE 서비스"] },
      { title: "데모", items: ["ACP 활용", "AIP 활용"] },
      { title: "리소스", items: ["제품 소개", "용어집", "매뉴얼", "화이트페이퍼", "블로그", "ACP 실습 노트", "고객의 목소리", "이벤트", "ACP 커뮤니티 에디션", "ACP 문서", "AIP 시작하기", "AIP 문서"] },
      { title: "회사", items: ["회사 소개", "인증", "Trust Center", "뉴스", "문의하기"] },
      { title: "가격 · 플랜", items: ["ACP", "AIP", "AIG"] },
    ]);
    expect(getShellMenuCopy("ja").footerSections).toEqual([
      { title: "プラットフォーム", items: ["AIプラットフォーム - AIP", "アクセス制御プラットフォーム - ACP", "AIゲートウェイ - AIG"] },
      { title: "ソリューション", items: ["AI ペネトレーション・ループ", "リアルタイム翻訳 - Lingo", "業務を支援するAIエージェント - Aru", "企業向けLLM - QLM", "意思決定AIモデル - QEV", "オンプレミスAI - Local LLM", "専任エンジニア支援 - FDEサービス", "レガシーシステム刷新 - AS/400・COBOL", "社内業務効率化 - AI Crew", "自社サービスAI化 - AI Dashi"] },
      { title: "デモ", items: ["AIP機能", "ACP機能"] },
      { title: "リソース", items: ["製品紹介", "用語集", "マニュアル", "ホワイトペーパー", "ブログ", "ACP 実習ノート", "お客様の声", "イベント", "AIPを始める", "AIP ドキュメント", "ACP コミュニティエディション", "ACP ドキュメント"] },
      { title: "会社", items: ["会社概要", "認証", "Trust Center", "ニュース", "お問い合わせ"] },
    ]);
  });

  it("Preview 푸터의 솔루션 섹션에만 DLP를 포함한다", () => {
    const publicPlatformSection = getShellMenuCopy("en").footerSections[1];
    const previewPlatformSection = getShellMenuCopy("en", {
      includeDlpPlatform: true,
    }).footerSections[1];

    expect(publicPlatformSection.items).not.toContain("Data Loss Prevention - DLP");
    expect(previewPlatformSection.items).toContain("Data Loss Prevention - DLP");
  });
});

describe("plans navigation", () => {
  it("Plans 메뉴는 ACP/AIP/AIG 경로를 사용한다", () => {
    expect(getPlansSubItems("en")).toEqual([
      { label: "ACP", href: "/en/plans/acp" },
      { label: "AIP", href: "/en/plans/aip" },
      { label: "AIG", href: "/en/plans/aig" },
    ]);
    expect(getPlansSubItems("ko")).toEqual([
      { label: "ACP", href: "/ko/plans/acp" },
      { label: "AIP", href: "/ko/plans/aip" },
      { label: "AIG", href: "/ko/plans/aig" },
    ]);
  });

  it("상위 Plans 링크는 기본 ACP 경로로 연결한다", () => {
    expect(getPrimaryNavHref("Plans", "en")).toBe("/en/plans/acp");
    expect(getPrimaryNavHref("가격 · 플랜", "ko")).toBe("/ko/plans/acp");
    expect(getPrimaryNavHref("AIP", "ja")).toBe("/ja/plans/aip");
    expect(getPrimaryNavHref("ACP", "ja")).toBe("/ja/plans/acp");
  });
});

describe("getFooterHref", () => {
  it("footer solutions 링크도 canonical solutions 경로를 사용한다", () => {
    expect(getFooterHref("AI Platform - AIP", "en")).toBe("/en/aip");
    expect(getFooterHref("접근 제어 플랫폼 - ACP", "ko")).toBe("/ko/acp");
    expect(getFooterHref("AIプラットフォーム - AIP", "ja")).toBe("/ja/aip");
    expect(getFooterHref("社内業務効率化 - AI Crew", "ja")).toBe("/ja/ai-crew");
    expect(getFooterHref("自社サービスAI化 - AI Dashi", "ja")).toBe("/ja/ai-dashi");
    expect(getFooterHref("オンプレミスAI - Local LLM", "ja")).toBe("/ja/local-llm");
    expect(getFooterHref("AIゲートウェイ - AIG", "ja")).toBe("/ja/ai-gateway");
    expect(getFooterHref("AI ペネトレーション・ループ", "ja")).toBe("/ja/penetration-testing");
    expect(getFooterHref("レガシーシステム刷新 - AS/400・COBOL", "ja")).toBe("/ja/as400-cobol");
    expect(getFooterHref("Workplace Productivity | AI Crew", "en")).toBe("/en/ai-crew");
    expect(getFooterHref("AI for Your Service | AI Dashi", "en")).toBe("/en/ai-dashi");
    expect(getFooterHref("사내 업무 효율화 | AI Crew", "ko")).toBe("/ko/ai-crew");
    expect(getFooterHref("자사 서비스 AI화 | AI Dashi", "ko")).toBe("/ko/ai-dashi");
  });

  it("다국어 footer Demo / Resource 링크를 올바른 대상에 연결한다", () => {
    expect(getFooterHref("AIP 활용", "ko")).toBe("/ko/demo/aip");
    expect(getFooterHref("ACP機能", "ja")).toBe("/ja/demo/acp");
    expect(getFooterHref("제품 소개", "ko")).toBe("/ko/introduction-deck");
    expect(getFooterHref("お客様の声", "ja")).toBe("/ja/voc");
    expect(getFooterHref("Events", "en")).toBe("/en/events");
  });

  it("다국어 footer 기능 링크를 올바른 대상에 연결한다", () => {
    expect(getFooterHref("AIP 시작하기", "ko")).toBe("https://app.querypie.com/");
    expect(getFooterHref("AIPを始める", "ja")).toBe("https://app.querypie.com/");
    expect(getFooterHref("ACP 커뮤니티 에디션", "ko")).toBe(
      "https://docs.querypie.com/ko/installation/querypie-acp-community-edition",
    );
    expect(getFooterHref("ACP ドキュメント", "ja")).toBe("https://docs.querypie.com/ko");
  });

  it("footer plans 링크는 AIP/ACP/AIG 경로를 사용한다", () => {
    expect(getFooterHref("AIP", "en")).toBe("/en/plans/aip");
    expect(getFooterHref("ACP", "ko")).toBe("/ko/plans/acp");
    expect(getFooterHref("AIG", "en")).toBe("/en/plans/aig");
    expect(getFooterHref("価格・プラン", "ja")).toBe("/ja/plans/acp");
  });

  it("footer news 링크는 public news 경로를 사용한다", () => {
    expect(getFooterHref("뉴스", "ko")).toBe("/ko/news");
  });
});
