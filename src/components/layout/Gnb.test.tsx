import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getPlatformSubItems, getSolutionsSubItems } from "@/constants/navigation";
import Gnb from "./Gnb";

const routerPush = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => "/en",
  useRouter: () => ({ push: routerPush }),
}));

describe("Gnb", () => {
  it.each([
    ["en", "AI Penetration Loop", "ko"],
    ["ko", "AI Penetration Loop", "ko"],
    ["ja", "ペネトレループ", "ja"],
  ])("%s Penetration Loop는 데스크톱과 모바일에서 새 탭으로 연다", (locale, label, targetLocale) => {
    render(<Gnb locale={locale} />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const links = screen.getAllByRole("link", { name: label });
    expect(links).toHaveLength(2);
    for (const link of links) {
      expect(link).toHaveAttribute("href", `https://peneloop.querypie.ai/${targetLocale}`);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noreferrer noopener");
      expect(link.querySelector("svg")).toHaveClass("text-mute");
    }
  });

  it.each([
    ["en", "Real-time Translation - Lingo", "AI Agent for Work - Aru"],
    ["ko", "실시간 번역 - Lingo", "업무 지원 AI 에이전트 - Aru"],
    ["ja", "リアルタイム翻訳 - Lingo", "業務を支援するAIエージェント - Aru"],
  ])("%s Lingo·Aru는 데스크톱과 모바일에서 외부 링크 아이콘과 함께 새 탭으로 연다", (locale, lingo, aru) => {
    render(<Gnb locale={locale} />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    for (const [label, host] of [[lingo, "lingo"], [aru, "aru"]]) {
      const links = screen.getAllByRole("link", { name: label });
      expect(links).toHaveLength(2);
      for (const link of links) {
        expect(link).toHaveAttribute("href", `https://${host}.querypie.ai/${locale}`);
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noreferrer noopener");
        expect(link.querySelector("svg")).toHaveClass("text-mute");
      }
    }
  });

  it.each([
    ["en", "Platform", "Solutions"],
    ["ko", "플랫폼", "솔루션"],
  ])("%s GNB는 AIG를 플랫폼 세 번째에, FDE·DLP를 솔루션에 표시한다", (locale, platformLabel, solutionsLabel) => {
    render(<Gnb locale={locale} solutionItems={getSolutionsSubItems(locale, { includeDlpPlatform: true })} />);
    const nav = screen.getByRole("navigation", { name: "Global" });
    const platform = within(nav).getByRole("button", { name: platformLabel }).parentElement!;
    expect(within(platform).getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      `/${locale}/acp`, `/${locale}/aip`, `/${locale}/ai-gateway`,
    ]);
    const solutions = within(nav).getByRole("button", { name: solutionsLabel }).parentElement!;
    expect(within(solutions).getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "https://peneloop.querypie.ai/ko", `https://lingo.querypie.ai/${locale}`, `https://aru.querypie.ai/${locale}`, `/${locale}/qlm`, `/${locale}/qev`, `/${locale}/fde-services`, `/${locale}/dlp`,
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    for (const item of [...getPlatformSubItems(locale), ...getSolutionsSubItems(locale, { includeDlpPlatform: true })]) {
      expect(screen.getAllByRole("link", { name: item.label })).toHaveLength(2);
    }
  });

  it.each([
    ["en", "View Pricing", "/en/plans/acp"],
    ["ko", "가격 알아보기", "/ko/plans/acp"],
    ["ja", "無料で始める", "https://app.querypie.com/"],
  ])("%s CTA에 언어별 문구와 링크를 적용한다", (locale, label, href) => {
    render(<Gnb locale={locale} />);

    const link = screen.getByRole("link", { name: label });
    expect(link).toHaveAttribute("href", href);
    if (locale === "ja") {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    } else {
      expect(link).not.toHaveAttribute("target");
    }
  });

  it("일본 GNB는 플랫폼 다음에 솔루션을 배치하고 모바일에도 같은 구성을 적용한다", () => {
    render(<Gnb locale="ja" />);
    const nav = screen.getByRole("navigation", { name: "Global" });
    expect(within(nav).getAllByRole("button").map((button) => button.textContent)).toEqual([
      "プラットフォーム", "ソリューション", "デモ", "リソース", "会社",
    ]);
    const platform = within(nav).getByRole("button", { name: "プラットフォーム" }).parentElement!;
    expect(within(platform).getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/ja/aip", "/ja/acp", "/ja/ai-gateway",
    ]);
    const solutions = within(nav).getByRole("button", { name: "ソリューション" }).parentElement!;
    expect(within(solutions).getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "https://peneloop.querypie.ai/ja", "https://lingo.querypie.ai/ja", "https://aru.querypie.ai/ja", "/ja/qlm", "/ja/qev", "/ja/local-llm", "/ja/fde-services", "/ja/as400-cobol", "/ja/ai-crew", "/ja/ai-dashi",
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getAllByRole("link", { name: "ペネトレループ" })).toHaveLength(2);
    expect(screen.getAllByRole("link", { name: "意思決定AIモデル - QEV" })).toHaveLength(2);
    expect(screen.getAllByRole("link", { name: "企業向けLLM - QLM" })).toHaveLength(2);
    expect(screen.getAllByRole("link", { name: "専任エンジニア支援 - FDEサービス" })).toHaveLength(2);
    expect(screen.getAllByRole("link", { name: "AIゲートウェイ - AIG" })).toHaveLength(2);
    expect(screen.getAllByRole("link", { name: "オンプレミスAI - Local LLM" })).toHaveLength(2);
    expect(screen.getAllByRole("link", { name: "レガシーシステム刷新 - AS/400・COBOL" })).toHaveLength(2);
  });

  beforeEach(() => {
    routerPush.mockClear();
    document.cookie = "querypie_locale_preference=; max-age=0; path=/";
  });

  it("상위 메뉴와 데모·리소스 팝오버를 요청한 구조로 노출한다", () => {
    render(<Gnb locale="ko" />);

    const globalNav = screen.getByRole("navigation", { name: "Global" });
    const topLevelLabels = Array.from(globalNav.children).map(
      (item) => (item.matches("button, a") ? item : item.querySelector(":scope > button, :scope > a"))?.textContent,
    );

    expect(topLevelLabels).toEqual(["플랫폼", "솔루션", "데모", "리소스", "회사", "가격 · 플랜"]);
    expect(screen.getByRole("link", { name: "AIP 활용" })).toHaveAttribute("href", "/ko/demo/aip");
    expect(screen.getByRole("link", { name: "ACP 활용" })).toHaveAttribute("href", "/ko/demo/acp");
    expect(screen.queryByRole("link", { name: "활용 사례" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "고객의 목소리" })).toHaveAttribute("href", "/ko/voc");
  });

  it("서버가 전달한 Preview 솔루션 메뉴를 데스크톱과 모바일에 표시한다", () => {
    const { unmount } = render(<Gnb locale="en" />);

    expect(screen.queryByRole("link", { name: "Data Loss Prevention - DLP" })).not.toBeInTheDocument();
    unmount();

    render(
      <Gnb
        locale="en"
        platformItems={getPlatformSubItems("en", { includeDlpPlatform: true })}
        solutionItems={getSolutionsSubItems("en", { includeDlpPlatform: true })}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

    const dlpLinks = screen.getAllByRole("link", { name: "Data Loss Prevention - DLP" });
    expect(dlpLinks).toHaveLength(2);
    for (const link of dlpLinks) {
      expect(link).toHaveAttribute("href", "/en/dlp");
    }
  });

  it("Preview에서도 일본어 플랫폼 메뉴에는 DLP를 표시하지 않는다", () => {
    render(<Gnb locale="ja" platformItems={getPlatformSubItems("ja", { includeDlpPlatform: true })} />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

    expect(screen.queryByRole("link", { name: "データ損失防止 (DLP)" })).not.toBeInTheDocument();
  });

  it("팝오버 메뉴를 누르는 동안 blur가 발생해도 click 전에는 닫히지 않는다", () => {
    render(<Gnb locale="en" />);

    const trigger = screen.getByRole("button", { name: "Platform" });
    const popoverRoot = trigger.parentElement;

    if (!popoverRoot) {
      throw new Error("Platform popover root not found");
    }

    fireEvent.mouseEnter(popoverRoot);

    const item = screen.getByRole("link", { name: "AI Platform - AIP" });
    const popover = item.closest(".absolute");

    expect(popover).toHaveClass("pointer-events-auto");

    fireEvent.pointerDown(item);
    fireEvent.blur(trigger, { relatedTarget: null });

    expect(popover).toHaveClass("pointer-events-auto");

    fireEvent.pointerUp(item);
    fireEvent.click(item, { ctrlKey: true });

    expect(popover).toHaveClass("pointer-events-none");
  });

  it("locale별 공개 메뉴 노출 규칙을 적용한다", () => {
    const { rerender } = render(
      <Gnb locale="en" />,
    );

    expect(screen.queryByText("Workplace Productivity | AI Crew")).not.toBeInTheDocument();
    expect(screen.queryByText("AI for Your Service | AI Dashi")).not.toBeInTheDocument();
    expect(screen.getByText("Plans")).toBeInTheDocument();

    rerender(<Gnb locale="ja" items={["プラットフォーム", "ソリューション", "デモ", "リソース", "会社"]} />);

    expect(screen.queryByText("価格・プラン")).not.toBeInTheDocument();
    expect(screen.getAllByText("社内業務効率化 - AI Crew")).not.toHaveLength(0);
    expect(screen.getAllByText("自社サービスAI化 - AI Dashi")).not.toHaveLength(0);
  });

  it("사용자가 선택한 언어를 쿠키에 저장한다", () => {
    render(<Gnb locale="en" />);

    fireEvent.click(screen.getAllByRole("link", { name: "한국어" })[0]);

    expect(document.cookie).toContain("querypie_locale_preference=ko");
    expect(routerPush).toHaveBeenCalledWith("/ko", { scroll: false });
  });

  it.each([
    ["en", "/en/10th", "QueryPie 10th anniversary page (opens in a new tab)"],
    ["ko", "/ko/10th", "쿼리파이 10주년 페이지 (새 탭)"],
    ["ja", "/ja/10th", "QueryPie 10周年ページ（新しいタブで開きます）"],
  ])("%s GNB는 로고 옆 10주년 링크를 새 탭으로 연다", (locale, href, label) => {
    render(<Gnb locale={locale} />);

    const link = screen.getByRole("link", { name: label });
    expect(link).toHaveAttribute("href", href);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer noopener");
  });

  it.each(["en", "ko"])("%s에서는 데스크톱·모바일 언어 메뉴에 영어와 한국어만 표시한다", (locale) => {
    render(<Gnb locale={locale} />);
    expect(screen.getAllByRole("button", { name: "Change language" })).toHaveLength(2);
    expect(screen.getAllByRole("link", { name: "English" })).toHaveLength(2);
    expect(screen.getAllByRole("link", { name: "한국어" })).toHaveLength(2);
    expect(screen.queryByRole("link", { name: "日本語" })).not.toBeInTheDocument();
  });

  it("일본어에서는 데스크톱·모바일 언어 선택 UI를 렌더링하지 않는다", () => {
    render(<Gnb locale="ja" />);
    expect(screen.queryByRole("button", { name: "Change language" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "English" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "한국어" })).not.toBeInTheDocument();
  });
});
