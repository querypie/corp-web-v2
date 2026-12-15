import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getShellMenuCopy } from "@/constants/navigation";
import Footer from "./Footer";

describe("Footer", () => {
  it.each([
    ["en", "AI Penetration Loop", "ko"],
    ["ko", "AI Penetration Loop", "ko"],
    ["ja", "ペネトレループ", "ja"],
  ])("%s Penetration Loop는 외부 링크 아이콘과 함께 새 탭으로 연다", (locale, label, targetLocale) => {
    render(<Footer locale={locale} />);
    const link = screen.getByRole("link", { name: label });
    expect(link).toHaveAttribute("href", `https://peneloop.querypie.ai/${targetLocale}`);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer noopener");
    expect(link.querySelector("svg")).toHaveClass("text-mute");
  });

  it.each([
    ["en", "Real-time Translation - Lingo", "AI Agent for Work - Aru"],
    ["ko", "실시간 번역 - Lingo", "업무 지원 AI 에이전트 - Aru"],
    ["ja", "リアルタイム翻訳 - Lingo", "業務を支援するAIエージェント - Aru"],
  ])("%s Lingo·Aru는 외부 링크 아이콘과 함께 새 탭으로 연다", (locale, lingo, aru) => {
    render(<Footer locale={locale} sections={getShellMenuCopy(locale).footerSections} />);
    for (const [label, host] of [[lingo, "lingo"], [aru, "aru"]]) {
      const link = screen.getByRole("link", { name: label });
      expect(link).toHaveAttribute("href", `https://${host}.querypie.ai/${locale}`);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noreferrer noopener");
      expect(link.querySelector("svg")).toHaveClass("text-mute");
    }
  });

  it.each([
    ["en", "Platform", "Solutions"],
    ["ko", "플랫폼", "솔루션"],
  ])("%s 푸터에서 AIG는 플랫폼에, FDE·DLP는 솔루션에 표시한다", (locale, platformLabel, solutionsLabel) => {
    const copy = getShellMenuCopy(locale, { includeDlpPlatform: true });
    render(<Footer locale={locale} sections={copy.footerSections} />);
    const platform = screen.getByText(platformLabel).parentElement!;
    expect(within(platform).getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      `/${locale}/acp`, `/${locale}/aip`, `/${locale}/ai-gateway`,
    ]);
    const solutions = screen.getByText(solutionsLabel).parentElement!;
    expect(within(solutions).getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "https://peneloop.querypie.ai/ko", `https://lingo.querypie.ai/${locale}`, `https://aru.querypie.ai/${locale}`, `/${locale}/qlm`, `/${locale}/qev`, `/${locale}/fde-services`, `/${locale}/dlp`,
    ]);
  });

  it("Demo를 독립 섹션으로 노출하고 기존 기능 링크를 리소스 섹션에 합친다", () => {
    const copy = getShellMenuCopy("ko");

    render(
      <Footer
        legalLinks={copy.footerLegalLinks}
        locale="ko"
        sections={copy.footerSections}
      />,
    );

    expect(screen.getByText("데모")).toBeInTheDocument();
    expect(screen.getByText("플랫폼")).toBeInTheDocument();
    expect(screen.getByText("솔루션")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "AI 전문가 지원 - FDE 서비스" })).toHaveAttribute("href", "/ko/fde-services");
    expect(screen.getByText("리소스")).toBeInTheDocument();
    expect(screen.queryByText("기능")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "AIP 활용" })).toHaveAttribute("href", "/ko/demo/aip");
    expect(screen.getByRole("link", { name: "ACP 활용" })).toHaveAttribute("href", "/ko/demo/acp");
    expect(screen.getByRole("link", { name: "제품 소개" })).toHaveAttribute("href", "/ko/introduction-deck");
    expect(screen.queryByRole("link", { name: "데모" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "문서" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "AIP 시작하기" })).toHaveAttribute("href", "https://app.querypie.com/");
    expect(screen.queryByRole("combobox", { name: "컬러 테마 선택" })).not.toBeInTheDocument();
  });

  it("locale별 공개 메뉴 노출 규칙을 적용한다", () => {
    const englishCopy = getShellMenuCopy("en");
    const { rerender } = render(
      <Footer locale="en" sections={englishCopy.footerSections} />,
    );

    expect(screen.queryByRole("link", { name: "Workplace Productivity | AI Crew" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "AI for Your Service | AI Dashi" })).not.toBeInTheDocument();
    expect(screen.getByText("Plans")).toBeInTheDocument();

    const japaneseCopy = getShellMenuCopy("ja");
    rerender(<Footer locale="ja" sections={japaneseCopy.footerSections} />);

    expect(screen.queryByText("価格・プラン")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "ペネトレループ" })).toHaveAttribute("href", "https://peneloop.querypie.ai/ja");
    expect(screen.getByRole("link", { name: "意思決定AIモデル - QEV" })).toHaveAttribute("href", "/ja/qev");
    expect(screen.getByRole("link", { name: "企業向けLLM - QLM" })).toHaveAttribute("href", "/ja/qlm");
    expect(screen.getByRole("link", { name: "社内業務効率化 - AI Crew" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "自社サービスAI化 - AI Dashi" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "AIゲートウェイ - AIG" })).toHaveAttribute("href", "/ja/ai-gateway");
    expect(screen.getByRole("link", { name: "オンプレミスAI - Local LLM" })).toHaveAttribute("href", "/ja/local-llm");
    expect(screen.getByRole("link", { name: "専任エンジニア支援 - FDEサービス" })).toHaveAttribute("href", "/ja/fde-services");
  });
});
