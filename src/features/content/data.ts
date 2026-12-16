import type { Locale } from "@/constants/i18n";
import { getAcpLabNotesCopy } from "@/copy/acpLabNotes";
import { getAiGatewayManualHref } from "@/features/offerings/routes";
import {
  demoCategoryConfigs,
  docsCategoryConfigs,
  type DemoCategorySlug,
  type DocsCategorySlug,
  type NewsCategorySlug,
} from "./config";
import { getPublicCategoryHref } from "./publicPaths";

export type ManagedContentSection = "demo" | "resources" | "news";
export type ManagedContentStatus = "hidden" | "published";
export type ManagedContentCategorySlug = Exclude<DemoCategorySlug | DocsCategorySlug, "all"> | NewsCategorySlug;
export type ManagedContentType = "content" | "outlink";
export type ContentGatingLevel = "none" | "10" | "30" | "50";
export type DownloadPdfMode = "none" | "single" | "localized";
export type NewsFormat = "Press Release" | "Official Announcement" | "Media Coverage";
export type LocalizedContent = Record<Locale, string>;

export type ManagedContentEntry = {
  authorName: string;
  authorNameByLocale?: LocalizedContent;
  authorIntroduction?: LocalizedContent;
  authorProfileImageSrc?: string;
  authorRole: string;
  authorRoleByLocale?: LocalizedContent;
  bodyHtml: LocalizedContent;
  bodyRichText: LocalizedContent;
  categorySlug: ManagedContentCategorySlug;
  contentType: ManagedContentType;
  dateIso: string;
  /** Optional publication instant with an explicit timezone; dateIso remains the display date. */
  publishAt?: string;
  /** Final session end, with an explicit timezone; promotions stop at this instant. */
  eventEndsAt?: string;
  /** List under the event archive section; absent/false means the upcoming events section. */
  eventArchive?: boolean;
  /** Opt in to the large event-list spotlight; absent/false means off. */
  eventFeatured?: boolean;
  downloadCoverImageSrc: string;
  downloadPdfFileName: string;
  downloadPdfFileNameByLocale: LocalizedContent;
  downloadPdfMode: DownloadPdfMode;
  downloadPdfSrc: string;
  downloadPdfSrcByLocale: LocalizedContent;
  enableDownloadButton: boolean;
  externalUrl: string;
  gatingLevel: ContentGatingLevel;
  hideHeroImage: boolean;
  id: string;
  imageSrc: string;
  labNoteIntroduction?: LocalizedContent;
  labNoteTopics?: string[];
  relatedIds: string[];
  section: ManagedContentSection;
  sortOrder: number;
  storageId?: string;
  status: ManagedContentStatus;
  summary: LocalizedContent;
  title: LocalizedContent;
  visibleLocales: Locale[];
};

export function stripManagedContentBodies(item: ManagedContentEntry): ManagedContentEntry {
  return {
    ...item,
    bodyHtml: createLocalizedContent(),
    bodyRichText: createLocalizedContent(),
  };
}

export const MANAGED_CONTENT_STORAGE_KEY = "querypie-admin-managed-content";
export const MANAGED_CONTENT_STORE_EVENT = "querypie:managed-content:changed";
export const CONTENT_DOWNLOAD_BUTTON_LABEL = "View the PDF white paper";
export const CONTENT_UNLOCK_BUTTON_LABEL = "Unlock Content";
export const NEWS_FORMATS: NewsFormat[] = [
  "Press Release",
  "Official Announcement",
  "Media Coverage",
];
export const DEFAULT_NEWS_FORMAT: NewsFormat = "Media Coverage";
const ADJACENT_CONTENT_LABELS: Record<"next" | "previous", Record<Locale, string>> = {
  next: {
    en: "Next post",
    ja: "次の記事",
    ko: "다음 글",
  },
  previous: {
    en: "Previous Post",
    ja: "前の記事",
    ko: "이전 글",
  },
};
const NEWS_FORMAT_LABELS: Record<NewsFormat, Record<Locale, string>> = {
  "Media Coverage": {
    en: "Media Coverage",
    ja: "メディア掲載",
    ko: "미디어 보도",
  },
  "Official Announcement": {
    en: "Official Announcement",
    ja: "公式発表",
    ko: "공식 발표",
  },
  "Press Release": {
    en: "Press Release",
    ja: "プレスリリース",
    ko: "보도자료",
  },
};

export function createEmptyManagedContentDraft(
  section: ManagedContentSection,
  categorySlug: ManagedContentCategorySlug,
): ManagedContentEntry {
  return {
    authorName: section === "news" ? DEFAULT_NEWS_FORMAT : categorySlug === "acp-lab-notes" ? getAcpLabNotesCopy("ko").writer : "",
    authorRole: "",
    bodyHtml: createLocalizedContent(createEmptyTiptapHtml()),
    bodyRichText: createLocalizedContent(createEmptyTiptapJson()),
    categorySlug,
    contentType: "content",
    dateIso: "",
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
    id: "new",
    imageSrc: "",
    labNoteIntroduction: categorySlug === "acp-lab-notes" ? {
      en: getAcpLabNotesCopy("en").introduction,
      ko: getAcpLabNotesCopy("ko").introduction,
      ja: getAcpLabNotesCopy("ja").introduction,
    } : undefined,
    labNoteTopics: categorySlug === "acp-lab-notes" ? [] : undefined,
    relatedIds: [],
    section,
    sortOrder: 0,
    status: "hidden",
    summary: createLocalizedContent(),
    title: createLocalizedContent(),
    visibleLocales: [],
  };
}

export function createLocalizedContent(value = ""): LocalizedContent {
  return {
    en: value,
    ko: value,
    ja: value,
  };
}

function createEmptyTiptapJson() {
  return JSON.stringify({
    content: [{ type: "paragraph" }],
    type: "doc",
  });
}

function createEmptyTiptapHtml() {
  return "<p></p>";
}

export function getLocalizedContent(content: LocalizedContent, locale: Locale) {
  return content[locale] || content.en || content.ko || content.ja || "";
}

export function hasLocalizedTitle(content: LocalizedContent, locale: Locale) {
  return Boolean(content[locale]?.trim());
}

export function hasAnyLocalizedTitle(content: LocalizedContent) {
  return Boolean(content.en?.trim() || content.ko?.trim() || content.ja?.trim());
}

export function isPublishedContentVisible(
  item: Pick<ManagedContentEntry, "status" | "visibleLocales" | "publishAt">,
  locale: Locale,
) {
  return isPublishedContentAccessible(item) && item.visibleLocales.includes(locale);
}

export function isPublishedContentAccessible(
  item: Pick<ManagedContentEntry, "status" | "visibleLocales" | "publishAt">,
) {
  if (item.status !== "published" || item.visibleLocales.length === 0) return false;
  if (item.publishAt === undefined) return true;

  // Reject ambiguous/invalid schedules rather than exposing content early.
  if (typeof item.publishAt !== "string") return false;
  if (!/(?:Z|[+-]\d{2}:\d{2})$/.test(item.publishAt)) return false;
  const publishTime = Date.parse(item.publishAt);
  return Number.isFinite(publishTime) && Date.now() >= publishTime;
}

// QEV is being released in Japanese first. Other content keeps its existing locale fallback.
export function isPublishedContentAccessibleInLocale(
  item: Pick<ManagedContentEntry, "id" | "status" | "visibleLocales" | "publishAt">,
  locale: Locale,
) {
  return isPublishedContentAccessible(item) && (
    item.id !== "qev-decision-ai-dlp-detection" || isPublishedContentVisible(item, locale)
  );
}

export function getDefaultVisibleLocales(title: LocalizedContent) {
  return (["en", "ko", "ja"] as const).filter((locale) => title[locale]?.trim());
}

export function getResolvedContentLocale(
  item: Pick<ManagedContentEntry, "visibleLocales">,
  locale: Locale,
) {
  if (item.visibleLocales.includes(locale)) {
    return locale;
  }

  return (["en", "ko", "ja"] as const).find((fallbackLocale) =>
    item.visibleLocales.includes(fallbackLocale),
  ) ?? locale;
}

export function getContentThumbnailSrc(imageSrc: string) {
  const trimmedImageSrc = imageSrc.trim();

  if (!trimmedImageSrc) {
    return "/assets/common/fallback-contents.jpg";
  }

  if (trimmedImageSrc.startsWith("/images/content/")) {
    return trimmedImageSrc.replace("/images/content/", "/uploads/");
  }

  return trimmedImageSrc;
}

export function slugifyTitle(title: string) {
  const normalized = title
    .trim()
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9가-힣\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return normalized || `content-${Date.now()}`;
}

export function ensureUniqueSlug(id: string, items: ManagedContentEntry[], currentId?: string) {
  const taken = new Set(items.filter((item) => item.id !== currentId).map((item) => item.id));

  if (!taken.has(id)) {
    return id;
  }

  let index = 2;
  let nextId = `${id}-${index}`;

  while (taken.has(nextId)) {
    index += 1;
    nextId = `${id}-${index}`;
  }

  return nextId;
}

export function resolveManagedContentSlug({
  currentId,
  enteredSlug,
  items,
  title,
}: {
  currentId?: string;
  enteredSlug: string;
  items: ManagedContentEntry[];
  title: LocalizedContent;
}) {
  const trimmedSlug = enteredSlug.trim();
  const baseSlug =
    trimmedSlug && trimmedSlug !== "new"
      ? slugifyTitle(trimmedSlug)
      : currentId
        ? currentId
        : slugifyTitle(title.en || title.ko || title.ja);

  return ensureUniqueSlug(baseSlug, items, currentId);
}

export function normalizeDateIso(dateIso: string) {
  const trimmedDateIso = dateIso.trim();
  const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(trimmedDateIso);

  if (!match) {
    return trimmedDateIso;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return trimmedDateIso;
  }

  return `${match[1]}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function getDateIsoSortValue(dateIso: string) {
  const normalizedDateIso = normalizeDateIso(dateIso);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(normalizedDateIso);

  if (!match) {
    return Number.NEGATIVE_INFINITY;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  return Date.UTC(year, month - 1, day);
}

export function compareDateIsoDesc(leftDateIso: string, rightDateIso: string) {
  const leftTime = getDateIsoSortValue(leftDateIso);
  const rightTime = getDateIsoSortValue(rightDateIso);

  if (leftTime !== rightTime) {
    return rightTime - leftTime;
  }

  return normalizeDateIso(rightDateIso).localeCompare(normalizeDateIso(leftDateIso));
}

export function sortManagedContents(items: ManagedContentEntry[]) {
  return [...items].sort((left, right) => {
    if (left.sortOrder !== right.sortOrder) {
      return left.sortOrder - right.sortOrder;
    }

    return compareDateIsoDesc(left.dateIso, right.dateIso);
  });
}

export function sortPublicContentItems(
  items: ManagedContentEntry[],
  options: { preferManualOrder: boolean },
) {
  if (options.preferManualOrder) {
    return sortManagedContents(items);
  }

  return [...items].sort((left, right) => {
    const dateCompare = compareDateIsoDesc(left.dateIso, right.dateIso);

    if (dateCompare !== 0) {
      return dateCompare;
    }

    if (left.sortOrder !== right.sortOrder) {
      return left.sortOrder - right.sortOrder;
    }

    return left.id.localeCompare(right.id);
  });
}

export function getNextSortOrder(
  items: ManagedContentEntry[],
  section: ManagedContentSection,
  categorySlug: ManagedContentCategorySlug,
) {
  return (
    items
      .filter((item) => item.section === section && item.categorySlug === categorySlug)
      .reduce((max, item) => Math.max(max, item.sortOrder), 0) + 1
  );
}

export function formatPublicDate(locale: Locale, dateIso: string) {
  if (!dateIso) {
    return "";
  }

  const date = new Date(`${normalizeDateIso(dateIso)}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function getWriterLabel(item: Pick<ManagedContentEntry, "authorName" | "authorRole">) {
  return item.authorRole.trim()
    ? `${item.authorName.trim()} / ${item.authorRole.trim()}`
    : item.authorName.trim();
}

export function getLocalizedAuthorName(item: Pick<ManagedContentEntry, "authorName" | "authorNameByLocale">, locale: Locale) {
  return item.authorNameByLocale?.[locale] ?? item.authorName;
}

export function getLocalizedAuthorRole(item: Pick<ManagedContentEntry, "authorRole" | "authorRoleByLocale">, locale: Locale) {
  return item.authorRoleByLocale?.[locale] ?? item.authorRole;
}

export function getNewsFormatLabel(item: Pick<ManagedContentEntry, "authorName">, locale?: Locale) {
  const value = item.authorName.trim();
  const format = NEWS_FORMATS.includes(value as NewsFormat) ? (value as NewsFormat) : DEFAULT_NEWS_FORMAT;
  return locale ? NEWS_FORMAT_LABELS[format][locale] : format;
}

export function getAdjacentContentLabel(direction: "next" | "previous", locale: Locale) {
  return ADJACENT_CONTENT_LABELS[direction][locale];
}

export function getPdfWhitePaperButtonLabel(locale: Locale) {
  return {
    en: "View PDF",
    ko: "PDF 보기",
    ja: "PDFを見る",
  }[locale];
}

export function getLockedPdfButtonLabel(locale: Locale) {
  return {
    en: "Unlock PDF",
    ko: "PDF 잠금 해제",
    ja: "PDFのロック解除",
  }[locale];
}

export function getDownloadPreviewProps(
  item: Pick<
    ManagedContentEntry,
    "downloadPdfMode" | "downloadPdfSrc" | "downloadPdfSrcByLocale" | "enableDownloadButton" | "section"
  >,
  locale: Locale = "en",
) {
  const downloadHref = getContentDownloadPdfSrc(item, locale);

  return {
    downloadHref: downloadHref || undefined,
    downloadLabel: CONTENT_DOWNLOAD_BUTTON_LABEL,
  };
}

export function getContentDownloadPdfSrc(
  item: Pick<
    ManagedContentEntry,
    "downloadPdfMode" | "downloadPdfSrc" | "downloadPdfSrcByLocale" | "enableDownloadButton" | "section"
  >,
  locale: Locale,
) {
  if (item.section === "news" || !item.enableDownloadButton) {
    return "";
  }

  if (item.downloadPdfMode === "localized") {
    const resolvedLocale = getContentDownloadPdfLocale(item, locale);
    return resolvedLocale ? item.downloadPdfSrcByLocale?.[resolvedLocale]?.trim() ?? "" : "";
  }

  return item.downloadPdfSrc.trim();
}

function getContentDownloadPdfLocale(
  item: Pick<ManagedContentEntry, "downloadPdfSrcByLocale">,
  locale: Locale,
) {
  const fallbackLocales = Array.from(new Set<Locale>([locale, "en", "ko", "ja"]));

  return fallbackLocales.find((fallbackLocale) =>
    Boolean(item.downloadPdfSrcByLocale?.[fallbackLocale]?.trim()),
  );
}

export function getContentDownloadPdfFileName(
  item: Pick<ManagedContentEntry, "downloadPdfFileName" | "downloadPdfFileNameByLocale" | "downloadPdfMode" | "downloadPdfSrcByLocale" | "id">,
  locale: Locale,
) {
  if (item.downloadPdfMode === "localized") {
    const resolvedLocale = getContentDownloadPdfLocale(item, locale);
    return resolvedLocale
      ? item.downloadPdfFileNameByLocale?.[resolvedLocale]?.trim() || `${item.id}.pdf`
      : `${item.id}.pdf`;
  }

  return item.downloadPdfFileName || `${item.id}.pdf`;
}

export function isDownloadableContentPdfSrc(
  section: ManagedContentSection,
  src: string,
) {
  const trimmedSrc = src.trim();
  const expectedPrefix =
    section === "resources"
      ? "/resources/"
      : section === "demo"
        ? "/demo/"
        : "";

  return Boolean(
    expectedPrefix &&
    trimmedSrc.startsWith(expectedPrefix) &&
    trimmedSrc.toLowerCase().endsWith(".pdf"),
  );
}

export function getManagedCategoryLabel(
  section: ManagedContentSection,
  categorySlug: ManagedContentCategorySlug,
  locale: Locale,
) {
  if (section === "news") {
    return locale === "ko" ? "뉴스" : "News";
  }

  const configs = section === "demo" ? demoCategoryConfigs : docsCategoryConfigs;
  return configs.find((config) => config.slug === categorySlug)?.label[locale] ?? "";
}

export function getAdminCategoryHref(
  section: ManagedContentSection,
  categorySlug: ManagedContentCategorySlug,
) {
  if (section === "news") {
    return "/admin/news";
  }
  return `/admin/${section}/${categorySlug}`;
}

export function getAdminDetailHref(
  section: ManagedContentSection,
  categorySlug: ManagedContentCategorySlug,
  slug: string,
) {
  if (section === "news") {
    return `/admin/news/${slug}`;
  }
  return `/admin/${section}/${categorySlug}/${slug}`;
}

export function getAdminCreateHref(
  section: ManagedContentSection,
  categorySlug: ManagedContentCategorySlug | "all",
) {
  if (section === "news") {
    return getAdminDetailHref("news", "news", "new");
  }

  const defaultCategorySlug = section === "demo" ? "aip-features" : "blogs";
  const targetCategorySlug = categorySlug === "all" ? defaultCategorySlug : categorySlug;

  return getAdminDetailHref(section, targetCategorySlug, "new");
}

export function getPublicListHref(
  section: ManagedContentSection,
  locale: Locale,
  categorySlug?: DemoCategorySlug | DocsCategorySlug | ManagedContentCategorySlug,
) {
  if (section === "demo") {
    return getPublicCategoryHref(
      "demo",
      locale,
      categorySlug && categorySlug !== "news" ? categorySlug as DemoCategorySlug : "all",
    );
  }

  if (section === "resources") {
    return getPublicCategoryHref(
      "resources",
      locale,
      categorySlug && categorySlug !== "news" ? categorySlug as DocsCategorySlug : "all",
    );
  }

  return getPublicCategoryHref("news", locale, "news");
}

export function getPublicDetailHref(
  section: ManagedContentSection,
  locale: Locale,
  slug: string,
  categorySlug?: ManagedContentCategorySlug,
) {
  if (section === "demo") {
    const listHref = getPublicListHref(section, locale, categorySlug);
    return `${listHref}/${slug}`;
  }

  if (section === "resources") {
    const listHref = getPublicListHref(section, locale, categorySlug);
    return `${listHref}/${slug}`;
  }

  return `${getPublicListHref(section, locale)}/${slug}`;
}

const anniversaryOutlinkPattern = /^https:\/\/(?:www\.)?querypie\.(?:com|ai)\/(?:(?:en|ko|ja)\/)?10th\/?$/;
const aiGatewayManualOutlinkPattern = /^https:\/\/ai-gateway-docs\.querypie\.com(?:\/self-hosted(?:\/(?:ko|ja))?)?\/?$/i;

export function getLocalizedExternalHref(externalUrl: string, locale: Locale) {
  if (aiGatewayManualOutlinkPattern.test(externalUrl)) {
    return getAiGatewayManualHref(locale);
  }

  if (!anniversaryOutlinkPattern.test(externalUrl)) {
    return externalUrl;
  }

  return locale === "ja"
    ? "https://querypie.ai/10th"
    : `https://www.querypie.com/${locale}/10th`;
}
