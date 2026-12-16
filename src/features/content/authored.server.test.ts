// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { promises as fs } from "fs";
import os from "os";
import path from "path";
import { createLocalizedContent, type ManagedContentEntry } from "./data";

vi.mock("server-only", () => ({}));

const originalCwd = process.cwd();
let tempDir = "";

function makeEntry(overrides: Partial<ManagedContentEntry> = {}): ManagedContentEntry {
  return {
    authorName: "Author",
    authorRole: "",
    bodyHtml: createLocalizedContent("<p>body</p>"),
    bodyRichText: createLocalizedContent(
      JSON.stringify({
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [{ type: "text", text: "body" }],
          },
        ],
      }),
    ),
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
    id: "item-1",
    imageSrc: "",
    relatedIds: [],
    section: "demo",
    sortOrder: 1,
    status: "published",
    summary: createLocalizedContent(),
    title: createLocalizedContent("Test Title"),
    visibleLocales: ["en"],
    ...overrides,
  };
}

async function writeExistingContent(entry: ManagedContentEntry) {
  const entryDir =
    entry.section === "news"
      ? path.join(tempDir, "src", "content", entry.section, entry.storageId!)
      : path.join(tempDir, "src", "content", entry.section, entry.categorySlug, entry.storageId!);

  await fs.mkdir(entryDir, { recursive: true });
  await fs.writeFile(path.join(entryDir, "en.html"), "<p>old body</p>", "utf8");
  await fs.writeFile(path.join(entryDir, "en.tiptap.json"), "{\"type\":\"doc\"}", "utf8");
  await fs.writeFile(
    path.join(entryDir, "meta.json"),
    `${JSON.stringify({
      authorName: entry.authorName,
      authorRole: entry.authorRole,
      categorySlug: entry.categorySlug,
      contentType: entry.contentType,
      dateIso: entry.dateIso,
      enableDownloadButton: entry.enableDownloadButton,
      externalUrl: entry.externalUrl,
      hideHeroImage: entry.hideHeroImage,
      id: entry.id,
      imageSrc: entry.imageSrc,
      relatedIds: entry.relatedIds,
      section: entry.section,
      sortOrder: entry.sortOrder,
      status: entry.status,
      storageId: entry.storageId,
      summary: entry.summary,
      title: entry.title,
      visibleLocales: entry.visibleLocales,
      locales: {
        en: {
          htmlPath: "src/content/demo/aip-features/cnt_000001/en.html",
          jsonPath: "src/content/demo/aip-features/cnt_000001/en.tiptap.json",
        },
      },
    }, null, 2)}\n`,
    "utf8",
  );

  return entryDir;
}

beforeEach(async () => {
  vi.resetModules();
  tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "querypie-authored-test-"));
  process.chdir(tempDir);
  // Transform the server/Tiptap dependencies before the test timeout starts.
  // A timed-out import must not resume writes after this test's cwd is cleaned up.
  await import("./authored.server");
}, 30_000);

afterEach(async () => {
  process.chdir(originalCwd);
  await fs.rm(tempDir, { force: true, recursive: true });
});

describe("saveAuthoredContent", () => {
  it("화이트페이퍼의 언어별 작성자와 프로필 사진·소개를 저장하고 다시 읽는다", async () => {
    const { saveAuthoredContent, readAuthoredManagedContentItem } = await import("./authored.server");
    const entry = makeEntry({
      section: "resources",
      categorySlug: "white-papers",
      authorName: "David Choi",
      authorNameByLocale: { en: "David Choi", ko: "David Choi", ja: "デイビッド・チェ" },
      authorRole: "Software Engineer",
      authorRoleByLocale: { en: "Software Engineer", ko: "소프트웨어 엔지니어", ja: "ソフトウェアエンジニア" },
      authorIntroduction: { en: "Developer bio", ko: "개발자 소개", ja: "開発者紹介" },
      authorProfileImageSrc: "/assets/content/author-profiles/david.png",
    });
    await saveAuthoredContent(entry);
    const read = await readAuthoredManagedContentItem("resources", entry.id);
    expect(read).toMatchObject({
      authorName: entry.authorName,
      authorNameByLocale: entry.authorNameByLocale,
      authorRole: entry.authorRole,
      authorRoleByLocale: entry.authorRoleByLocale,
      authorIntroduction: entry.authorIntroduction,
      authorProfileImageSrc: entry.authorProfileImageSrc,
    });
  });
  it("ACP 실습 노트의 작성자·태그·회차와 수정한 이미지 캡션을 저장하고 다시 읽는다", async () => {
    const { saveAuthoredContent, readAuthoredManagedContentItem, readAuthoredManagedContents } = await import("./authored.server");
    const { getLabNote } = await import("./acpLabNotes");
    const entry = makeEntry({ section: "resources", categorySlug: "acp-lab-notes", authorName: "QueryPie 기술 검증 팀", authorRole: "", labNoteTopics: ["DB 접근 제어"], labNoteIntroduction: { en: "Validation notes", ko: "검증 로그", ja: "検証ログ" }, dateIso: "", sortOrder: 7,
      bodyRichText: { en: "", ja: "", ko: JSON.stringify({ type: "doc", content: [{ type: "image", attrs: { src: "/assets/test.png", caption: "화면 1. 수정한 캡션", width: "100%" } }] }) },
      bodyHtml: { en: "", ja: "", ko: "" }, visibleLocales: ["ko"],
    });
    const saved = await saveAuthoredContent(entry);
    const read = await readAuthoredManagedContentItem("resources", entry.id, { includeBodies: true });
    expect(getLabNote(read!)).toEqual({ episode: 7, topics: ["DB 접근 제어"] });
    expect(read?.dateIso).toBe("");
    expect(read?.labNoteIntroduction).toEqual(entry.labNoteIntroduction);
    expect(read?.bodyHtml.ko).toContain("<figcaption>화면 1. 수정한 캡션</figcaption>");
    await saveAuthoredContent({ ...saved, sortOrder: 8, labNoteTopics: ["DB 접근 제어", "운영 관리"] });
    const list = await readAuthoredManagedContents({ includeBodies: false });
    expect(getLabNote(list[0])).toEqual({ episode: 8, topics: ["DB 접근 제어", "운영 관리"] });
    expect(list[0].labNoteIntroduction).toEqual(entry.labNoteIntroduction);
  });
  it("예약 공개 시각을 저장하고 목록과 본문 조회에서 유지한다", async () => {
    const { saveAuthoredContent, readAuthoredManagedContents, readAuthoredManagedContentItem } = await import("./authored.server");
    const entry = makeEntry({
      section: "news",
      categorySlug: "news",
      publishAt: "2026-11-06T08:00:00+09:00",
    });
    const saved = await saveAuthoredContent(entry);
    const list = await readAuthoredManagedContents({ includeBodies: false });
    const detail = await readAuthoredManagedContentItem("news", entry.id, { includeBodies: true });
    expect(list[0].publishAt).toBe(entry.publishAt);
    expect(detail?.publishAt).toBe(entry.publishAt);
    await saveAuthoredContent({ ...saved, authorName: "Updated author" });
    const updated = await readAuthoredManagedContentItem("news", entry.id);
    expect(updated?.publishAt).toBe(entry.publishAt);
  });

  it("persists event spotlight settings in list/detail reads and supports switching it off", async () => {
    const { saveAuthoredContent, readAuthoredManagedContents, readAuthoredManagedContentItem } = await import("./authored.server");
    const entry = makeEntry({ section: "resources", categorySlug: "events", eventEndsAt: "2027-01-20T13:45:00+09:00", eventFeatured: true });
    const saved = await saveAuthoredContent(entry);
    const list = await readAuthoredManagedContents({ includeBodies: false });
    expect(list[0].eventEndsAt).toBe(entry.eventEndsAt);
    expect(list[0].eventFeatured).toBe(true);
    await saveAuthoredContent({ ...saved, eventFeatured: false });
    const read = await readAuthoredManagedContentItem("resources", entry.id);
    expect(read?.eventFeatured).toBe(false);
    expect(read?.eventEndsAt).toBe(entry.eventEndsAt);
    await saveAuthoredContent({ ...read!, eventArchive: true });
    const archived = await readAuthoredManagedContentItem("resources", entry.id);
    expect(archived?.eventArchive).toBe(true);
  });

  it("dateIso를 YYYY-MM-DD 형식으로 정규화해서 저장한다", async () => {
    const existing = makeEntry({ dateIso: "2026-1-15", storageId: "cnt_000001" });
    const entryDir = await writeExistingContent(existing);
    const { saveAuthoredContent } = await import("./authored.server");

    const saved = await saveAuthoredContent(existing);
    const meta = JSON.parse(await fs.readFile(path.join(entryDir, "meta.json"), "utf8")) as {
      dateIso: string;
    };

    expect(saved.dateIso).toBe("2026-01-15");
    expect(meta.dateIso).toBe("2026-01-15");
  });

  it("outlink 저장 시 기존 locale 본문 파일을 제거한다", async () => {
    const existing = makeEntry({ storageId: "cnt_000001" });
    const entryDir = await writeExistingContent(existing);
    const { saveAuthoredContent } = await import("./authored.server");

    await saveAuthoredContent({
      ...existing,
      bodyHtml: createLocalizedContent(),
      bodyRichText: createLocalizedContent(),
      contentType: "outlink",
      externalUrl: "https://example.com",
    });

    await expect(fs.access(path.join(entryDir, "en.html"))).rejects.toThrow();
    await expect(fs.access(path.join(entryDir, "en.tiptap.json"))).rejects.toThrow();

    const meta = JSON.parse(await fs.readFile(path.join(entryDir, "meta.json"), "utf8")) as {
      contentType: string;
      locales: Record<string, unknown>;
    };
    expect(meta.contentType).toBe("outlink");
    expect(meta.locales).toEqual({});
  });

  it("저장 시 HTML이 비어 있고 Tiptap JSON이 있으면 HTML 파일을 생성한다", async () => {
    const existing = makeEntry({ storageId: "cnt_000001", visibleLocales: ["en", "ko"] });
    const entryDir = await writeExistingContent(existing);
    const richText = JSON.stringify({
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [{ type: "text", text: "저장 시 생성된 본문" }],
        },
      ],
    });
    const { saveAuthoredContent } = await import("./authored.server");

    await saveAuthoredContent({
      ...existing,
      bodyHtml: { en: "<p>English body</p>", ko: "", ja: "" },
      bodyRichText: { en: existing.bodyRichText.en, ko: richText, ja: "" },
    });

    await expect(fs.readFile(path.join(entryDir, "ko.tiptap.json"), "utf8")).resolves.toBe(richText);
    await expect(fs.readFile(path.join(entryDir, "ko.html"), "utf8")).resolves.toBe(
      "<p>저장 시 생성된 본문</p>",
    );
  });

  it("저장 시 기존 HTML이 있어도 Tiptap JSON 기준으로 HTML 파일을 다시 생성한다", async () => {
    const existing = makeEntry({ storageId: "cnt_000001", visibleLocales: ["en", "ko"] });
    const entryDir = await writeExistingContent(existing);
    const richText = JSON.stringify({
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [{ type: "text", text: "편집 완료 본문" }],
        },
      ],
    });
    const { saveAuthoredContent } = await import("./authored.server");

    await saveAuthoredContent({
      ...existing,
      bodyHtml: { en: "<p>English body</p>", ko: "<p>이전 HTML</p>", ja: "" },
      bodyRichText: { en: existing.bodyRichText.en, ko: richText, ja: "" },
    });

    await expect(fs.readFile(path.join(entryDir, "ko.html"), "utf8")).resolves.toBe(
      "<p>편집 완료 본문</p>",
    );
  });

  it("저장 시 Tiptap JSON을 HTML로 렌더링하지 못하면 빈 HTML을 저장하지 않는다", async () => {
    const existing = makeEntry({ storageId: "cnt_000001", visibleLocales: ["en", "ko"] });
    await writeExistingContent(existing);
    const { saveAuthoredContent } = await import("./authored.server");

    await expect(
      saveAuthoredContent({
        ...existing,
        bodyHtml: { en: "<p>English body</p>", ko: "", ja: "" },
        bodyRichText: { en: existing.bodyRichText.en, ko: "{invalid-json", ja: "" },
      }),
    ).rejects.toThrow("Failed to render ko Tiptap JSON to HTML.");
  });

  it("storageId 기준으로 기존 폴더를 찾아 새 section/category 위치로 이동한다", async () => {
    const existing = makeEntry({ storageId: "cnt_000001" });
    const oldEntryDir = await writeExistingContent(existing);
    const { saveAuthoredContent } = await import("./authored.server");

    await saveAuthoredContent({
      ...existing,
      categorySlug: "blogs",
      section: "resources",
    });

    const nextEntryDir = path.join(tempDir, "src", "content", "resources", "blogs", "cnt_000001");

    await expect(fs.access(oldEntryDir)).rejects.toThrow();
    await expect(fs.access(path.join(nextEntryDir, "meta.json"))).resolves.toBeUndefined();

    const meta = JSON.parse(await fs.readFile(path.join(nextEntryDir, "meta.json"), "utf8")) as {
      categorySlug: string;
      section: string;
      storageId: string;
    };
    expect(meta).toMatchObject({
      categorySlug: "blogs",
      section: "resources",
      storageId: "cnt_000001",
    });
  });
});

describe("readAuthoredManagedContents", () => {
  it("locale HTML이 비어 있으면 Tiptap JSON에서 HTML을 렌더링한다", async () => {
    const entry = makeEntry({
      bodyHtml: { en: "<p>English body</p>", ko: "", ja: "" },
      bodyRichText: {
        en: "{\"type\":\"doc\"}",
        ko: JSON.stringify({
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [{ type: "text", text: "한국어 본문" }],
            },
          ],
        }),
        ja: "",
      },
      storageId: "cnt_000001",
      visibleLocales: ["en", "ko"],
    });
    const entryDir = await writeExistingContent(entry);
    await fs.writeFile(path.join(entryDir, "ko.html"), "", "utf8");
    await fs.writeFile(path.join(entryDir, "ko.tiptap.json"), entry.bodyRichText.ko, "utf8");

    const { readAuthoredManagedContents } = await import("./authored.server");
    const { renderTiptapHtml } = await import("./tiptapHtml");
    const items = await readAuthoredManagedContents({ includeBodies: true });
    const item = items.find((candidate) => candidate.id === entry.id);

    expect(renderTiptapHtml(entry.bodyRichText.ko)).toBe("<p>한국어 본문</p>");
    expect(item?.bodyRichText.ko).toBe(entry.bodyRichText.ko);
    expect(item?.bodyHtml.ko).toBe("<p>한국어 본문</p>");
  });
});
