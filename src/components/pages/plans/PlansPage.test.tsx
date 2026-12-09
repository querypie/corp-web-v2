import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PlansPage from "./PlansPage";

describe("PlansPage", () => {
  it.each(["en", "ko", "ja"] as const)("shows ACP, AIP, and AIG and selects ACP by default in %s", (locale) => {
    render(<PlansPage locale={locale} />);

    const productLinks = screen.getAllByRole("link", { name: /^QueryPie (ACP|AIP|AIG)$/ });

    expect(productLinks.map((link) => link.textContent)).toEqual(["QueryPie ACP", "QueryPie AIP", "QueryPie AIG"]);
    expect(productLinks[0]).toHaveAttribute("href", `/${locale}/plans/acp`);
    expect(productLinks[0]).toHaveAttribute("aria-current", "page");
    expect(productLinks[1]).not.toHaveAttribute("aria-current");
    expect(productLinks[2]).toHaveAttribute("href", `/${locale}/plans/aig`);
    expect(productLinks[2]).not.toHaveAttribute("aria-current");
  });

  it("renders the AIP and ACP product switcher as locale-aware links", () => {
    render(<PlansPage locale="en" productKey="aip" />);

    const aipLink = screen.getByRole("link", { name: "QueryPie AIP" });

    expect(aipLink).toHaveAttribute(
      "href",
      "/en/plans/aip",
    );
    expect(aipLink).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "QueryPie ACP" })).toHaveAttribute(
      "href",
      "/en/plans/acp",
    );
    expect(screen.getByRole("link", { name: "QueryPie AIG" })).toHaveAttribute(
      "href",
      "/en/plans/aig",
    );
  });

  it("renders the AIG Community, Standard, and Enterprise plans", () => {
    const { container } = render(<PlansPage locale="ko" productKey="aig" />);

    expect(screen.getByRole("link", { name: "QueryPie AIG" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByText("커뮤니티")).toBeInTheDocument();
    expect(screen.getByText("스탠다드")).toBeInTheDocument();
    expect(screen.getByText("엔터프라이즈")).toBeInTheDocument();
    expect(screen.getByText("무료")).toBeInTheDocument();
    expect(screen.getByText("최대 5명 사용자")).toBeInTheDocument();
    expect(screen.getByText("최소 10명 사용자")).toBeInTheDocument();
    expect(screen.getByText("MCP 서버 최대 20개")).toBeInTheDocument();
    expect(container.querySelectorAll("article")).toHaveLength(3);

    const communityLink = screen.getByRole("link", { name: "지금 설치하기" });

    expect(communityLink).toHaveAttribute(
      "href",
      "https://pr-1606.ai-gateway-docs.dev.querypie.io/self-hosted/ko/install/quickstart/",
    );
    expect(communityLink).toHaveAttribute("target", "_blank");

    const contactLinks = screen.getAllByRole("link", { name: "문의하기" });

    expect(contactLinks).toHaveLength(2);
    for (const link of contactLinks) {
      expect(link.getAttribute("href")).toContain("/ko/contact-us?inquiry=pricing&product=aig");
    }
    expect(screen.queryByText("AI Gateway 라이선스가 필요하신가요?")).not.toBeInTheDocument();
  });

  it("renders every standard AIP plan", () => {
    render(<PlansPage locale="en" productKey="aip" />);

    expect(screen.getByText("Collaborate and innovate together")).toBeInTheDocument();
    expect(screen.getByText("Enterprise power unleashed")).toBeInTheDocument();
  });

  it.each([
    ["en", "Free", "$50/mo/user", "Let's Talk"],
    ["ko", "무료", "$50/월/사용자", "별도 문의"],
    ["ja", "$0/月", "$50/人・月", "個別見積もり"],
  ] as const)("preserves ACP card prices and omits unused comparison prices in %s", (locale, community, standard, enterprise) => {
    const { container } = render(<PlansPage locale={locale} productKey="acp" />);

    expect(screen.getByText(community)).toBeInTheDocument();
    expect(screen.getByText(standard)).toBeInTheDocument();
    expect(screen.getByText(enterprise)).toBeInTheDocument();
    expect(container.querySelectorAll("article")).toHaveLength(3);
    expect(container).not.toHaveTextContent(/\$(?:29|590|650)\//);
    expect(container).not.toHaveTextContent(/productKey|pricingProductsByLocale/);
  });

  it.each([
    ["en", "Monthly Billing", "$650/month", "Custom Pricing"],
    ["ko", "월간 요금", "$650/월", "별도 문의"],
    ["ja", "料金", "$650/月", "カスタム価格 (年間契約)"],
  ] as const)("renders only current AIP comparison prices in %s", (locale, label, business, enterprise) => {
    render(<PlansPage locale={locale} productKey="aip" />);

    const priceRow = screen.getByText(label).parentElement;

    expect(priceRow).toHaveTextContent(business);
    expect(priceRow).toHaveTextContent(enterprise);
    expect(priceRow?.children).toHaveLength(3);
    expect(screen.queryByText(/\$20(?:\/| per)/)).not.toBeInTheDocument();
  });

  it("exposes plan columns and grouped feature rows in the comparison table", () => {
    render(<PlansPage locale="en" productKey="aip" />);

    const table = within(screen.getByRole("table"));
    expect(table.getAllByRole("columnheader").map((header) => header.textContent)).toEqual(["Business", "Enterprise"]);

    const general = table.getByText("General");
    expect(general).toHaveAttribute("scope", "rowgroup");
    expect(within(general.closest("tbody")!).getByRole("rowheader", { name: "Monthly Billing" })).toBeInTheDocument();
  });

  it("links to the AI Gateway license request", () => {
    render(<PlansPage locale="en" productKey="acp" />);

    expect(screen.getByRole("link", { name: "Request a license" })).toHaveAttribute(
      "href",
      "/en/ai-gateway/license",
    );
  });
});
