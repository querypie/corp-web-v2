import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { isLocale } from "@/constants/i18n";
import DocsListClientPage from "@/components/pages/resources/ResourcesListClientPage";
import { getResourcesPageCopy } from "@/copy/contentPages";
import { getCategorySeoCopy } from "@/copy/seo";
import {
  docsCategoryConfigs,
  getCategoryLabel,
  type DocsCategorySlug,
} from "@/features/content/config";
import {
  formatPublicDate,
  getLocalizedContent,
  getLocalizedExternalHref,
  isPublishedContentVisible,
  getPublicDetailHref,
  getPublicListHref,
} from "@/features/content/data";
import { readContentState } from "@/features/content/contentState.server";
import { sortResourceCategoryItems } from "@/features/content/resourceListOrder";
import { withDynamicOgImage } from "@/features/seo/metadata";

type DocsPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
};

const legacyCategoryRedirects: Partial<Record<string, DocsCategorySlug>> = {
  blog: "blogs",
  whitepaper: "white-papers",
  "white-paper": "white-papers",
};

export default async function ResourcesPage({ params, searchParams }: DocsPageProps) {
  const { locale } = await params;
  const { category } = await searchParams;

  if (!isLocale(locale)) notFound();
  if (category === "acp-lab-notes") {
    permanentRedirect(getPublicListHref("resources", locale, "acp-lab-notes"));
  }

  const legacyCategory = category ? legacyCategoryRedirects[category] : undefined;
  if (locale !== "ja" && legacyCategory) {
    permanentRedirect(getPublicListHref("resources", locale, legacyCategory));
  }

  const normalizedCategory = category;
  const selectedCategory: DocsCategorySlug =
    normalizedCategory && normalizedCategory !== "all" && docsCategoryConfigs.some((config) => config.slug === normalizedCategory)
      ? normalizedCategory as DocsCategorySlug
      : "all";

  const publicDocsItems = (await readContentState("resources", { includeBodies: false }))
    .filter((item) => isPublishedContentVisible(item, locale));
  const visibleCategorySlugs = Array.from(
    new Set(publicDocsItems.map((item) => item.categorySlug as DocsCategorySlug)),
  );
  const docsItems = sortResourceCategoryItems(
    publicDocsItems.filter((item) => selectedCategory === "all" || item.categorySlug === selectedCategory),
    locale,
    selectedCategory,
  );

  const fallbackItems = docsItems.map((item) => ({
    category: getCategoryLabel(docsCategoryConfigs, item.categorySlug, locale),
    date: item.categorySlug === "blogs" || item.categorySlug === "voc" || item.categorySlug === "events"
      ? formatPublicDate(locale, item.dateIso)
      : undefined,
    eventArchive: item.eventArchive,
    eventEndsAt: item.eventEndsAt,
    eventFeatured: item.eventFeatured,
    description: getLocalizedContent(item.summary, locale),
    href: item.contentType === "outlink" ? getLocalizedExternalHref(item.externalUrl, locale) : getPublicDetailHref("resources", locale, item.id, item.categorySlug),
    imageSrc: item.imageSrc,
    isExternal: item.contentType === "outlink",
    title: getLocalizedContent(item.title, locale),
  }));

  const copy = getResourcesPageCopy(locale);

  return (
    <DocsListClientPage
      fallbackItems={fallbackItems}
      locale={locale}
      selectedCategory={selectedCategory}
      title={copy.title}
      visibleCategorySlugs={visibleCategorySlugs}
    />
  );
}

export async function generateMetadata({ params, searchParams }: DocsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { category } = await searchParams;

  if (!isLocale(locale)) return {};

  const selectedCategory: DocsCategorySlug =
    category && category !== "all" && docsCategoryConfigs.some((config) => config.slug === category)
      ? category as DocsCategorySlug
      : "all";

  const { metadataDescription, metadataTitle } = getCategorySeoCopy(locale, selectedCategory, getCategoryLabel(docsCategoryConfigs, selectedCategory, locale), getResourcesPageCopy(locale));

  return withDynamicOgImage({
    title: metadataTitle,
    description: metadataDescription,
    alternates: {
      canonical: getPublicListHref("resources", locale, selectedCategory),
    },
  }, { locale, title: metadataTitle, description: metadataDescription });
}
