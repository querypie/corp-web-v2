import { describe, expect, it } from "vitest";
import {
  createLocalizedContent,
  ensureUniqueSlug,
  formatPublicDate,
  getAdminCreateHref,
  getDateIsoSortValue,
  getAdjacentContentLabel,
  getContentDownloadPdfFileName,
  getContentDownloadPdfSrc,
  getContentThumbnailSrc,
  getLocalizedContent,
  getLocalizedExternalHref,
  getNewsFormatLabel,
  getPublicDetailHref,
  getPublicListHref,
  getWriterLabel,
  hasLocalizedTitle,
  isPublishedContentAccessibleInLocale,
  isPublishedContentVisible,
  normalizeDateIso,
  resolveManagedContentSlug,
  slugifyTitle,
  sortManagedContents,
  sortPublicContentItems,
  stripManagedContentBodies,
  type ManagedContentEntry,
} from "./data";

function makeEntry(overrides: Partial<ManagedContentEntry> = {}): ManagedContentEntry {
  return {
    authorName: "",
    authorRole: "",
    bodyHtml: createLocalizedContent("<p>body</p>"),
    bodyRichText: createLocalizedContent("{}"),
    categorySlug: "aip-features",
    contentType: "content",
    dateIso: "2026-01-01",
    downloadCoverImageSrc: "",
    downloadPdfFileName: "",
    downloadPdfFileNameByLocale: createLocalizedContent(),
    downloadPdfMode: "none",
    downloadPdfSrc: "",
    downloadPdfSrcByLocale: createLocalizedContent(),
    enableDownloadButton: false,
    externalUrl: "",
    gatingLevel: "none",
    hideHeroImage: false,
    id: "test-item",
    imageSrc: "",
    relatedIds: [],
    section: "demo",
    sortOrder: 0,
    status: "published",
    summary: createLocalizedContent(),
    title: createLocalizedContent("Test Title"),
    visibleLocales: ["en", "ko", "ja"],
    ...overrides,
  };
}

describe("createLocalizedContent", () => {
  it("모든 locale에 동일한 값을 설정한다", () => {
    expect(createLocalizedContent("hello")).toEqual({ en: "hello", ko: "hello", ja: "hello" });
  });

  it("기본값은 빈 문자열이다", () => {
    expect(createLocalizedContent()).toEqual({ en: "", ko: "", ja: "" });
  });
});

describe("getLocalizedContent", () => {
  it("해당 locale의 값을 반환한다", () => {
    const content = { en: "English", ko: "한국어", ja: "日本語" };
    expect(getLocalizedContent(content, "en")).toBe("English");
    expect(getLocalizedContent(content, "ko")).toBe("한국어");
    expect(getLocalizedContent(content, "ja")).toBe("日本語");
  });

  it("locale 값이 없으면 en으로 fallback한다", () => {
    const content = { en: "English", ko: "", ja: "" };
    expect(getLocalizedContent(content, "ko")).toBe("English");
    expect(getLocalizedContent(content, "ja")).toBe("English");
  });

  it("en도 없으면 ko로 fallback한다", () => {
    const content = { en: "", ko: "한국어", ja: "" };
    expect(getLocalizedContent(content, "ja")).toBe("한국어");
  });
});

describe("content download PDF helpers", () => {
  it("locale별 PDF가 있으면 전역 PDF보다 우선한다", () => {
    const item = makeEntry({
      downloadPdfFileName: "global.pdf",
      downloadPdfFileNameByLocale: {
        en: "",
        ko: "",
        ja: "ja.pdf",
      },
      downloadPdfSrc: "/demo/aip-features/global.pdf",
      downloadPdfSrcByLocale: {
        en: "",
        ko: "",
        ja: "/demo/aip-features/ja.pdf",
      },
      downloadPdfMode: "localized",
      enableDownloadButton: true,
    });

    expect(getContentDownloadPdfSrc(item, "ja")).toBe("/demo/aip-features/ja.pdf");
    expect(getContentDownloadPdfFileName(item, "ja")).toBe("ja.pdf");
  });

  it("locale별 PDF가 없으면 기존 전역 PDF를 사용한다", () => {
    const item = makeEntry({
      downloadPdfFileName: "global.pdf",
      downloadPdfMode: "single",
      downloadPdfSrc: "/demo/aip-features/global.pdf",
      enableDownloadButton: true,
    });

    expect(getContentDownloadPdfSrc(item, "ko")).toBe("/demo/aip-features/global.pdf");
    expect(getContentDownloadPdfFileName(item, "ko")).toBe("global.pdf");
  });

  it("언어별 PDF 요청 locale에 파일이 없으면 en, ko, ja 순서로 fallback한다", () => {
    const item = makeEntry({
      downloadPdfFileNameByLocale: {
        en: "",
        ko: "ko.pdf",
        ja: "ja.pdf",
      },
      downloadPdfMode: "localized",
      downloadPdfSrcByLocale: {
        en: "",
        ko: "/demo/aip-features/ko.pdf",
        ja: "/demo/aip-features/ja.pdf",
      },
      enableDownloadButton: true,
    });

    expect(getContentDownloadPdfSrc(item, "en")).toBe("/demo/aip-features/ko.pdf");
    expect(getContentDownloadPdfFileName(item, "en")).toBe("ko.pdf");
  });

  it("언어별 PDF가 하나도 없으면 다운로드 href를 반환하지 않는다", () => {
    const item = makeEntry({
      downloadPdfMode: "localized",
      enableDownloadButton: true,
    });

    expect(getContentDownloadPdfSrc(item, "ja")).toBe("");
  });
});

describe("hasLocalizedTitle", () => {
  it("해당 locale에 제목이 있으면 true를 반환한다", () => {
    const content = { en: "Title", ko: "제목", ja: "" };
    expect(hasLocalizedTitle(content, "en")).toBe(true);
    expect(hasLocalizedTitle(content, "ko")).toBe(true);
  });

  it("공백만 있는 경우 false를 반환한다", () => {
    const content = { en: "  ", ko: "", ja: "" };
    expect(hasLocalizedTitle(content, "en")).toBe(false);
  });
});

describe("isPublishedContentVisible", () => {
  it("published 상태이고 locale이 노출 대상으로 체크되어 있으면 true를 반환한다", () => {
    const item = { status: "published" as const, visibleLocales: ["en" as const] };
    expect(isPublishedContentVisible(item, "en")).toBe(true);
  });

  it("hidden 상태이면 false를 반환한다", () => {
    const item = { status: "hidden" as const, visibleLocales: ["en" as const] };
    expect(isPublishedContentVisible(item, "en")).toBe(false);
  });

  it("해당 locale이 노출 대상으로 체크되어 있지 않으면 false를 반환한다", () => {
    const item = { status: "published" as const, visibleLocales: ["en" as const] };
    expect(isPublishedContentVisible(item, "ko")).toBe(false);
  });
});

describe("isPublishedContentAccessibleInLocale", () => {
  it("serves the Japanese-first QEV article only in its visible locale", () => {
    const article = makeEntry({
      id: "qev-decision-ai-dlp-detection",
      categorySlug: "blogs",
      section: "resources",
      visibleLocales: ["ja"],
    });

    expect(isPublishedContentAccessibleInLocale(article, "ja")).toBe(true);
    expect(isPublishedContentAccessibleInLocale(article, "ko")).toBe(false);
    expect(isPublishedContentAccessibleInLocale(article, "en")).toBe(false);
  });

  it("preserves locale fallback for other published content", () => {
    expect(isPublishedContentAccessibleInLocale(makeEntry({ visibleLocales: ["ja"] }), "ko")).toBe(true);
  });
});

describe("public content hrefs", () => {
  it("news 공개 목록과 상세 경로는 /news를 사용한다", () => {
    expect(getPublicListHref("news", "ko")).toBe("/ko/news");
    expect(getPublicDetailHref("news", "ko", "launch-update")).toBe("/ko/news/launch-update");
  });

  it("10주년 아웃링크는 현재 locale에 맞는 주소로 변환한다", () => {
    const configuredUrl = "https://www.querypie.com/ko/10th";

    expect(getLocalizedExternalHref(configuredUrl, "ko")).toBe("https://www.querypie.com/ko/10th");
    expect(getLocalizedExternalHref(configuredUrl, "en")).toBe("https://www.querypie.com/en/10th");
    expect(getLocalizedExternalHref(configuredUrl, "ja")).toBe("https://querypie.ai/10th");
    expect(getLocalizedExternalHref("https://querypie.ai/10th", "ko")).toBe("https://www.querypie.com/ko/10th");
  });

  it.each([
    ["en", "/self-hosted"],
    ["ko", "/self-hosted/ko"],
    ["ja", "/self-hosted/ja"],
  ] as const)("%s AI Gateway 매뉴얼 링크에 문서 언어 경로를 적용한다", (locale, path) => {
    const host = "https://ai-gateway-docs.querypie.com";

    expect(getLocalizedExternalHref(`${host}/`, locale)).toBe(`${host}${path}`);
    expect(getLocalizedExternalHref(`${host}/self-hosted`, locale)).toBe(`${host}${path}`);
    expect(getLocalizedExternalHref(`${host}/self-hosted/ja/admin/`, locale)).toBe(`${host}/self-hosted/ja/admin/`);
  });

  it("언어별 경로가 지정되지 않은 아웃링크는 그대로 반환한다", () => {
    const url = "https://example.com/announcement";
    expect(getLocalizedExternalHref(url, "ko")).toBe(url);
  });
});

describe("getAdminCreateHref", () => {
  it("news 작성 경로를 반환한다", () => {
    expect(getAdminCreateHref("news", "news")).toBe("/admin/news/new");
  });

  it("demo 전체 목록에서는 AIP Features 작성 경로를 기본값으로 사용한다", () => {
    expect(getAdminCreateHref("demo", "all")).toBe("/admin/demo/aip-features/new");
  });

  it("demo 카테고리별 작성 경로를 반환한다", () => {
    expect(getAdminCreateHref("demo", "aip-features")).toBe("/admin/demo/aip-features/new");
  });

  it("resources 전체 목록에서는 blogs 작성 경로를 기본값으로 사용한다", () => {
    expect(getAdminCreateHref("resources", "all")).toBe("/admin/resources/blogs/new");
  });

  it("resources 카테고리별 작성 경로를 반환한다", () => {
    expect(getAdminCreateHref("resources", "white-papers")).toBe("/admin/resources/white-papers/new");
  });
});

describe("slugifyTitle", () => {
  it("제목을 slug 형식으로 변환한다", () => {
    expect(slugifyTitle("Hello World")).toBe("hello-world");
    expect(slugifyTitle("  QueryPie  Features  ")).toBe("querypie-features");
  });

  it("특수문자를 제거한다", () => {
    expect(slugifyTitle("Hello, World!")).toBe("hello-world");
    expect(slugifyTitle("A & B")).toBe("a-and-b");
  });

  it("한글을 포함한 slug를 생성한다", () => {
    expect(slugifyTitle("QueryPie 소개")).toBe("querypie-소개");
  });

  it("빈 문자열은 타임스탬프 기반 fallback을 반환한다", () => {
    expect(slugifyTitle("!!!")).toMatch(/^content-\d+$/);
  });

  it("연속 하이픈을 하나로 합친다", () => {
    expect(slugifyTitle("a - b")).toBe("a-b");
  });
});

describe("ensureUniqueSlug", () => {
  const items = [
    makeEntry({ id: "my-slug" }),
    makeEntry({ id: "my-slug-2" }),
  ];

  it("충돌이 없으면 원본 id를 반환한다", () => {
    expect(ensureUniqueSlug("new-slug", items)).toBe("new-slug");
  });

  it("충돌이 있으면 숫자 접미사를 붙인다", () => {
    expect(ensureUniqueSlug("my-slug", items)).toBe("my-slug-3");
  });

  it("현재 편집 중인 항목은 충돌에서 제외한다", () => {
    expect(ensureUniqueSlug("my-slug", items, "my-slug")).toBe("my-slug");
  });
});

describe("resolveManagedContentSlug", () => {
  const items = [
    makeEntry({ id: "existing-slug" }),
    makeEntry({ id: "custom-slug" }),
  ];

  it("신규 콘텐츠에서 입력 slug가 있으면 제목 대신 입력 slug를 사용한다", () => {
    expect(
      resolveManagedContentSlug({
        enteredSlug: "my-custom-news-slug",
        items,
        title: createLocalizedContent("Title Based Slug"),
      }),
    ).toBe("my-custom-news-slug");
  });

  it("신규 콘텐츠에서 입력 slug가 없으면 제목 기반 slug를 사용한다", () => {
    expect(
      resolveManagedContentSlug({
        enteredSlug: "",
        items,
        title: createLocalizedContent("Title Based Slug"),
      }),
    ).toBe("title-based-slug");
  });

  it("수정 콘텐츠에서 입력 slug가 비어 있으면 기존 slug를 유지한다", () => {
    expect(
      resolveManagedContentSlug({
        currentId: "existing-slug",
        enteredSlug: "",
        items,
        title: createLocalizedContent("Changed Title"),
      }),
    ).toBe("existing-slug");
  });

  it("수정 콘텐츠에서 입력 slug가 바뀌면 입력 slug를 정규화하고 충돌을 피한다", () => {
    expect(
      resolveManagedContentSlug({
        currentId: "existing-slug",
        enteredSlug: "Custom Slug",
        items,
        title: createLocalizedContent("Changed Title"),
      }),
    ).toBe("custom-slug-2");
  });
});

describe("sortManagedContents", () => {
  it("sortOrder 오름차순으로 정렬한다", () => {
    const items = [makeEntry({ id: "b", sortOrder: 2 }), makeEntry({ id: "a", sortOrder: 1 })];
    const sorted = sortManagedContents(items);
    expect(sorted[0].id).toBe("a");
    expect(sorted[1].id).toBe("b");
  });

  it("sortOrder가 같으면 dateIso 내림차순으로 정렬한다", () => {
    const items = [
      makeEntry({ id: "old", sortOrder: 1, dateIso: "2026-01-01" }),
      makeEntry({ id: "new", sortOrder: 1, dateIso: "2026-03-01" }),
    ];
    const sorted = sortManagedContents(items);
    expect(sorted[0].id).toBe("new");
    expect(sorted[1].id).toBe("old");
  });

  it("padding 없는 dateIso도 날짜 값 기준으로 정렬한다", () => {
    const items = [
      makeEntry({ id: "january", sortOrder: 1, dateIso: "2026-1-15" }),
      makeEntry({ id: "june", sortOrder: 1, dateIso: "2026-06-09" }),
    ];
    const sorted = sortManagedContents(items);
    expect(sorted[0].id).toBe("june");
    expect(sorted[1].id).toBe("january");
  });

  it("원본 배열을 변경하지 않는다", () => {
    const items = [makeEntry({ id: "b", sortOrder: 2 }), makeEntry({ id: "a", sortOrder: 1 })];
    sortManagedContents(items);
    expect(items[0].id).toBe("b");
  });
});

describe("sortPublicContentItems", () => {
  it("preferManualOrder가 false이면 날짜 최신순으로 정렬한다", () => {
    const items = [
      makeEntry({ id: "manual-first", dateIso: "2026-01-01", sortOrder: 1 }),
      makeEntry({ id: "latest", dateIso: "2026-03-01", sortOrder: 99 }),
    ];

    const sorted = sortPublicContentItems(items, { preferManualOrder: false });

    expect(sorted.map((item) => item.id)).toEqual(["latest", "manual-first"]);
  });

  it("preferManualOrder가 false이고 날짜가 같으면 sortOrder 오름차순으로 정렬한다", () => {
    const items = [
      makeEntry({ id: "second", dateIso: "2026-03-01", sortOrder: 2 }),
      makeEntry({ id: "first", dateIso: "2026-03-01", sortOrder: 1 }),
    ];

    const sorted = sortPublicContentItems(items, { preferManualOrder: false });

    expect(sorted.map((item) => item.id)).toEqual(["first", "second"]);
  });

  it("preferManualOrder가 true이면 sortOrder를 날짜보다 우선한다", () => {
    const items = [
      makeEntry({ id: "latest", dateIso: "2026-03-01", sortOrder: 2 }),
      makeEntry({ id: "manual-first", dateIso: "2026-01-01", sortOrder: 1 }),
    ];

    const sorted = sortPublicContentItems(items, { preferManualOrder: true });

    expect(sorted.map((item) => item.id)).toEqual(["manual-first", "latest"]);
  });
});

describe("normalizeDateIso", () => {
  it("YYYY-M-D 날짜를 YYYY-MM-DD로 정규화한다", () => {
    expect(normalizeDateIso("2026-1-5")).toBe("2026-01-05");
    expect(normalizeDateIso("2026-01-15")).toBe("2026-01-15");
  });

  it("유효하지 않은 날짜는 원본 trim 값으로 둔다", () => {
    expect(normalizeDateIso("  not-a-date  ")).toBe("not-a-date");
    expect(normalizeDateIso("2026-13-40")).toBe("2026-13-40");
  });
});

describe("getDateIsoSortValue", () => {
  it("padding 없는 날짜와 padding 있는 날짜를 같은 날짜 값으로 계산한다", () => {
    expect(getDateIsoSortValue("2026-1-15")).toBe(getDateIsoSortValue("2026-01-15"));
  });
});

describe("getContentThumbnailSrc", () => {
  it("빈 이미지는 fallback 경로를 반환한다", () => {
    expect(getContentThumbnailSrc("")).toBe("/assets/common/fallback-contents.jpg");
    expect(getContentThumbnailSrc("  ")).toBe("/assets/common/fallback-contents.jpg");
  });

  it("/images/content/ 경로를 /uploads/ 로 변환한다", () => {
    expect(getContentThumbnailSrc("/images/content/foo.jpg")).toBe("/uploads/foo.jpg");
  });

  it("그 외 경로는 그대로 반환한다", () => {
    expect(getContentThumbnailSrc("https://cdn.example.com/img.jpg")).toBe("https://cdn.example.com/img.jpg");
    expect(getContentThumbnailSrc("/uploads/bar.jpg")).toBe("/uploads/bar.jpg");
  });
});

describe("formatPublicDate", () => {
  it("ISO 날짜를 locale에 맞게 포맷한다", () => {
    const result = formatPublicDate("en", "2026-04-15");
    expect(result).toContain("2026");
    expect(result).toContain("April");
  });

  it("빈 날짜는 빈 문자열을 반환한다", () => {
    expect(formatPublicDate("en", "")).toBe("");
  });

  it("유효하지 않은 날짜는 빈 문자열을 반환한다", () => {
    expect(formatPublicDate("en", "not-a-date")).toBe("");
  });
});

describe("getWriterLabel", () => {
  it("이름과 역할이 있으면 슬래시로 구분하여 반환한다", () => {
    expect(getWriterLabel({ authorName: "Kim", authorRole: "Engineer" })).toBe("Kim / Engineer");
  });

  it("역할이 없으면 이름만 반환한다", () => {
    expect(getWriterLabel({ authorName: "Kim", authorRole: "" })).toBe("Kim");
  });

  it("공백으로만 이루어진 역할은 무시한다", () => {
    expect(getWriterLabel({ authorName: "Kim", authorRole: "  " })).toBe("Kim");
  });
});

describe("getNewsFormatLabel", () => {
  it("locale이 없으면 저장용 영어 형식을 반환한다", () => {
    expect(getNewsFormatLabel({ authorName: "Press Release" })).toBe("Press Release");
  });

  it("locale이 있으면 표시 언어로 변환한다", () => {
    expect(getNewsFormatLabel({ authorName: "Press Release" }, "ko")).toBe("보도자료");
    expect(getNewsFormatLabel({ authorName: "Media Coverage" }, "ja")).toBe("メディア掲載");
  });
});

describe("getAdjacentContentLabel", () => {
  it("이전/다음 글 라벨을 locale별로 반환한다", () => {
    expect(getAdjacentContentLabel("previous", "ko")).toBe("이전 글");
    expect(getAdjacentContentLabel("next", "ja")).toBe("次の記事");
  });
});

describe("stripManagedContentBodies", () => {
  it("bodyHtml과 bodyRichText를 빈 값으로 초기화한다", () => {
    const item = makeEntry();
    const stripped = stripManagedContentBodies(item);
    expect(stripped.bodyHtml).toEqual(createLocalizedContent());
    expect(stripped.bodyRichText).toEqual(createLocalizedContent());
  });

  it("다른 필드는 변경하지 않는다", () => {
    const item = makeEntry({ title: { en: "My Title", ko: "제목", ja: "タイトル" } });
    const stripped = stripManagedContentBodies(item);
    expect(stripped.title).toEqual(item.title);
  });
});
