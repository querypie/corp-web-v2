import { describe, expect, it } from "vitest";
import { createEmptyManagedContentDraft, createLocalizedContent } from "./data";
import { sortResourceCategoryItems } from "./resourceListOrder";

const items = [
  { ...createEmptyManagedContentDraft("resources", "manuals"), id: "aip", title: createLocalizedContent("QueryPie AIP Manual") },
  { ...createEmptyManagedContentDraft("resources", "manuals"), id: "acp", title: createLocalizedContent("QueryPie ACP Manual") },
  { ...createEmptyManagedContentDraft("resources", "manuals"), id: "other", title: createLocalizedContent("Getting Started") },
  { ...createEmptyManagedContentDraft("resources", "manuals"), id: "acp-community", title: createLocalizedContent("QueryPie ACP Community Edition Installation Guide") },
];

describe("sortResourceCategoryItems", () => {
  it.each(["en", "ko"] as const)("%s 제품소개·매뉴얼에서 ACP를 먼저 표시하고 기존 상대 순서를 유지한다", (locale) => {
    for (const category of ["introduction", "manuals"] as const) {
      const sorted = sortResourceCategoryItems(items, locale, category);

      expect(sorted.map((item) => item.id)).toEqual(["acp", "acp-community", "aip", "other"]);
      expect(items.map((item) => item.id)).toEqual(["aip", "acp", "other", "acp-community"]);
    }
  });

  it.each([
    ["en", ["acp", "acp-community", "aip", "other"]],
    ["ko", ["acp", "acp-community", "aip", "other"]],
    ["ja", ["aip", "acp", "other", "acp-community"]],
  ] as const)("%s 매뉴얼 목록에서 AI Gateway를 맨 위에 표시한다", (locale, remainingIds) => {
    const aig = { ...createEmptyManagedContentDraft("resources", "manuals"), id: "aig-manual", title: createLocalizedContent("AI Gateway Manual") };

    expect(sortResourceCategoryItems([...items, aig], locale, "manuals").map((item) => item.id))
      .toEqual([aig.id, ...remainingIds]);
  });

  it("일본어 목록에서 AI Gateway 매뉴얼이 없으면 기존 순서를 유지한다", () => {
    for (const category of ["introduction", "manuals"] as const) {
      expect(sortResourceCategoryItems(items, "ja", category)).toEqual(items);
    }
  });

  it.each(["en", "ko", "ja"] as const)("%s 전체 목록은 카테고리별 순서보다 게시일을 우선한다", (locale) => {
    const paper = { ...createEmptyManagedContentDraft("resources", "white-papers"), id: "paper", dateIso: "2026-09-19", sortOrder: 0 };
    const manual = { ...createEmptyManagedContentDraft("resources", "manuals"), id: "aig-manual", dateIso: "2026-12-01", sortOrder: 1 };
    const blog = { ...createEmptyManagedContentDraft("resources", "blogs"), id: "blog", dateIso: "2026-10-19", sortOrder: 0 };

    expect(sortResourceCategoryItems([blog, paper, manual], locale, "all").map((item) => item.id))
      .toEqual([manual.id, blog.id, paper.id]);
  });

  it.each(["en", "ko"] as const)("%s 다른 리소스 카테고리는 기존 순서를 유지한다", (locale) => {
    for (const category of ["blogs", "glossary", "white-papers", "voc", "events"] as const) {
      expect(sortResourceCategoryItems(items, locale, category)).toEqual(items);
    }
  });
});
