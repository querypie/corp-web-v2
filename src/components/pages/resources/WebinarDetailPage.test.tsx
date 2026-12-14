import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ContentDetailPage from "@/components/content/ContentDetailPage";
import { splitWebinarSections, splitWebinarTitle } from "@/features/content/webinarPresentation";

const bodyHtml = readFileSync("src/content/resources/events/cnt_000298/ja.html", "utf8");
const title = "【無料ウェビナー】その脆弱性診断、年1回で足りますか？経営と現場で考えるAIペネトレーションテスト入門";
const props = {
  bodyHtml, title, category: "イベント", contentListDescription: "", contentListItems: [],
  contentListLinks: [], contentListTitle: "", date: "2026年12月14日", docsHref: "/ja/events",
  heroImageAlt: title, heroImageSrc: "/resources/events/ai-penetration-testing-introduction-webinar.webp",
  locale: "ja" as const, slug: "ai-penetration-testing-introduction-webinar", writer: "",
};

describe("owned Japanese webinar presentation", () => {
  it("groups the actual CMS content without losing or rewriting any content", () => {
    expect(splitWebinarSections(bodyHtml).join("")).toBe(bodyHtml);
    render(<ContentDetailPage {...props} />);
    const overview = screen.getByRole("heading", { name: "開催概要" }).closest("section")!;
    expect(within(overview).getByText(/2026年12月22日/)).toBeInTheDocument();
    expect(within(overview).getByText(/2027年1月20日/)).toBeInTheDocument();
    expect(within(overview).getByRole("link", { name: "ウェビナーに申し込む（無料）" })).toBeInTheDocument();
    expect(screen.getByText("2026年12月14日")).toHaveClass("type-body-md");
    expect(screen.queryByText(/公開日：/)).not.toBeInTheDocument();
    expect(screen.getByText("ウェビナー", { exact: true })).toBeInTheDocument();
    expect(screen.queryByText("オンライン開催", { exact: true })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("その脆弱性診断、年1回で足りますか？");
    const ctas = screen.getAllByRole("link", { name: "ウェビナーに申し込む（無料）" });
    expect(ctas).toHaveLength(2);
    for (const cta of ctas) {
      expect(cta).toHaveAttribute("href", "https://zoom.us/meeting/register/00LBs62HQEqI7l-Iur4Rkw");
      expect(cta).toHaveAttribute("target", "_blank");
      expect(cta.parentElement?.nextElementSibling).toHaveTextContent("Zoomの登録ページへ移動します（別タブで開きます）。");
    }
    expect(screen.getAllByRole("row")).toHaveLength(8);
    const speaker = screen.getByRole("heading", { name: "前川 一真 / Kazuma Maekawa" });
    expect(speaker.nextElementSibling).toHaveTextContent("QueryPie AI合同会社");
    expect(speaker.nextElementSibling).toHaveTextContent("テクニカルスペシャリスト / Forward Deployed Engineer");
    expect(screen.getByRole("heading", { name: /^01/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^02/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^03/ })).toBeInTheDocument();
    const sameContent = within(overview).getByText("※両日とも同じ内容です。時刻はすべて日本時間です。");
    expect(sameContent.previousElementSibling).toHaveTextContent("2027年1月20日");
    expect(sameContent.nextElementSibling).toHaveTextContent("開催形式");
    const registrationNote = within(overview).getByText(/^Zoomの登録ページへ移動します/);
    expect(registrationNote.querySelector("br")).toBeNull();
    const original = document.createElement("div");
    original.innerHTML = bodyHtml;
    const actual = screen.getByRole("article").textContent!.replace(/\s/g, "");
    for (const paragraph of original.querySelectorAll("p")) {
      expect(actual).toContain(paragraph.textContent!.replace(/\s/g, ""));
    }
  });

  it("leaves other events on the existing article presentation", () => {
    render(<ContentDetailPage {...props} slug="another-event" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(title);
    expect(screen.getByText("2026年12月14日")).toBeInTheDocument();
  });

  it("accepts edited headings and content before the first section", () => {
    const edited = '<p>Introduction</p><H2 id="overview">Overview</H2><p>Details</p><h2>Program</h2>';
    expect(splitWebinarSections(edited).join("")).toBe(edited);
    expect(splitWebinarTitle("An updated webinar title")).toEqual({ heading: "An updated webinar title", subtitle: "" });
  });
});
