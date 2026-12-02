import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { isLocale } from "@/constants/i18n";
import ResourcesDetailClientPage from "@/components/pages/resources/ResourcesDetailClientPage";
import ContentGateOverlay from "@/components/content/ContentGateOverlay";
import type { ContentDetailPageProps } from "@/components/content/ContentDetailPage";
import { getContactPageCopy } from "@/copy/contact";
import { getResourcesPageCopy } from "@/copy/contentPages";
import { docsCategoryConfigs, getCategoryHref } from "@/features/content/config";
import {
  formatPublicDate,
  getAdjacentContentLabel,
  getContentDownloadPdfSrc,
  getManagedCategoryLabel,
  getContentThumbnailSrc,
  getLocalizedAuthorName,
  getLocalizedAuthorRole,
  getLocalizedContent,
  getLocalizedExternalHref,
  getResolvedContentLocale,
  isPublishedContentAccessibleInLocale,
  getPublicDetailHref,
} from "@/features/content/data";
import { readContentItem, readContentState } from "@/features/content/contentState.server";
import { withDynamicOgImage } from "@/features/seo/metadata";
import { getRequestPublicUrl } from "@/features/seo/requestUrl.server";
import { getLabNote, getLabNoteWriterLabel, sortLabNotes } from "@/features/content/acpLabNotes";
import {
  buildContentPreviewHtml,
  getContentUnlockCookieName,
  hasUnlockedContentAccess,
  isContentGatingEnabled,
} from "@/features/content/gating";

type DocsDetailRouteProps = {
  params: Promise<{ locale: string; slug: string }>;
};

const CONTENT_GATE_FORM_ID = "content-gate-form";

export default async function ResourcesDetailRoute({ params }: DocsDetailRouteProps) {
  const { locale, slug } = await params;
  const resolvedSlug = decodeURIComponent(slug);

  if (!isLocale(locale)) notFound();

  const [allDocsItems, currentEntry] = await Promise.all([
    readContentState("resources", { includeBodies: false }),
    readContentItem("resources", resolvedSlug, { includeBodies: true }),
  ]);
  const accessibleDocsItems = allDocsItems.filter((item) => isPublishedContentAccessibleInLocale(item, locale));

  if (!currentEntry || !isPublishedContentAccessibleInLocale(currentEntry, locale)) {
    notFound();
  }
  if (currentEntry.categorySlug === "acp-lab-notes" && !currentEntry.visibleLocales.includes(locale)) notFound();

  if (currentEntry.contentType === "outlink") {
    redirect(getLocalizedExternalHref(currentEntry.externalUrl, locale));
  }

  const contentLocale = getResolvedContentLocale(currentEntry, locale);

  const sameCategoryItems = accessibleDocsItems.filter((item) => item.categorySlug === currentEntry.categorySlug);
  const categoryItems = currentEntry.categorySlug === "acp-lab-notes" ? sortLabNotes(sameCategoryItems) : sameCategoryItems;
  const categoryIndex = categoryItems.findIndex((item) => item.id === resolvedSlug);

  const previousItem = categoryIndex > 0 ? categoryItems[categoryIndex - 1] : null;
  const nextItem = categoryIndex < categoryItems.length - 1 ? categoryItems[categoryIndex + 1] : null;

  const relatedItems = [
    previousItem
      ? {
          category: getAdjacentContentLabel("previous", locale),
          href: previousItem.contentType === "outlink"
            ? getLocalizedExternalHref(previousItem.externalUrl, locale)
            : getPublicDetailHref("resources", locale, previousItem.id, previousItem.categorySlug),
          imageSrc: getContentThumbnailSrc(previousItem.imageSrc),
          isExternal: previousItem.contentType === "outlink",
          title: getLocalizedContent(previousItem.title, getResolvedContentLocale(previousItem, locale)),
        }
      : null,
    nextItem
      ? {
          category: getAdjacentContentLabel("next", locale),
          href: nextItem.contentType === "outlink"
            ? getLocalizedExternalHref(nextItem.externalUrl, locale)
            : getPublicDetailHref("resources", locale, nextItem.id, nextItem.categorySlug),
          imageSrc: getContentThumbnailSrc(nextItem.imageSrc),
          isExternal: nextItem.contentType === "outlink",
          title: getLocalizedContent(nextItem.title, getResolvedContentLocale(nextItem, locale)),
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => !!item);

  const downloadHref = getContentDownloadPdfSrc(currentEntry, locale);
  const isGateEnabled = isContentGatingEnabled(currentEntry);
  const requiresLeadCapture = Boolean(downloadHref);
  const cookieStore = isGateEnabled || requiresLeadCapture ? await cookies() : null;
  const isContentUnlocked = cookieStore
    ? hasUnlockedContentAccess(
        cookieStore.get(getContentUnlockCookieName(currentEntry.id, "resources"))?.value,
      )
    : false;
  const isGateActive = isGateEnabled && !isContentUnlocked;
  const localizedBodyHtml = getLocalizedContent(currentEntry.bodyHtml, contentLocale);
  const previewBodyHtml =
    isGateActive
      ? buildContentPreviewHtml(localizedBodyHtml, currentEntry.gatingLevel)
      : localizedBodyHtml;
  const copy = getResourcesPageCopy(locale);
  const detailHref = getPublicDetailHref("resources", locale, resolvedSlug, currentEntry.categorySlug);
  const fallbackProps = {
    labNote: getLabNote(currentEntry),
    authorProfileImageSrc: currentEntry.categorySlug === "white-papers" ? currentEntry.authorProfileImageSrc : undefined,
    docsHref: getCategoryHref(docsCategoryConfigs, currentEntry.categorySlug, locale),
    slug: resolvedSlug,
    bodyHtml: previewBodyHtml,
    category: getManagedCategoryLabel("resources", currentEntry.categorySlug, locale),
    contentListDescription: "",
    contentListItems: relatedItems,
    contentListLinks: [],
    contentListTitle: "Contents List",
    date: formatPublicDate(locale, currentEntry.dateIso),
    downloadFormTargetId: CONTENT_GATE_FORM_ID,
    downloadHref: downloadHref || undefined,
    downloadRequiresLeadCapture: requiresLeadCapture,
    downloadRequiresUnlock: isGateActive,
    hideHeroImage: currentEntry.hideHeroImage,
    heroImageAlt: getLocalizedContent(currentEntry.title, contentLocale),
    heroImageSrc: currentEntry.imageSrc,
    introduction: currentEntry.categorySlug === "acp-lab-notes" ? currentEntry.labNoteIntroduction?.[locale] : currentEntry.categorySlug === "white-papers" ? currentEntry.authorIntroduction?.[locale] : undefined,
    locale,
    parentLabel: copy.title,
    shareUrl: await getRequestPublicUrl(detailHref),
    title: getLocalizedContent(currentEntry.title, contentLocale),
    unlockCookieName: getContentUnlockCookieName(currentEntry.id, "resources"),
    writer: currentEntry.categorySlug === "acp-lab-notes" ? getLabNoteWriterLabel(currentEntry, locale) : currentEntry.categorySlug === "white-papers" || currentEntry.categorySlug === "blogs" ? getLocalizedAuthorName(currentEntry, locale) : currentEntry.authorRole
      ? `${currentEntry.authorName} / ${currentEntry.authorRole}`
      : currentEntry.authorName,
    writerRole: currentEntry.categorySlug === "white-papers" || currentEntry.categorySlug === "blogs" ? getLocalizedAuthorRole(currentEntry, locale) : undefined,
  } satisfies ContentDetailPageProps;

  return (
    <ResourcesDetailClientPage
      contactCopy={getContactPageCopy(locale)}
      fallbackProps={{
        ...fallbackProps,
        contentOverlay: isGateActive ? (
          <ContentGateOverlay
            contactCopy={getContactPageCopy(locale)}
            contentId={currentEntry.id}
            id={CONTENT_GATE_FORM_ID}
            key={currentEntry.id}
            locale={locale}
            section="resources"
            title={getLocalizedContent(currentEntry.title, contentLocale)}
            unlockCookieName={getContentUnlockCookieName(currentEntry.id, "resources")}
          />
        ) : undefined,
      }}
      initialContentUnlocked={isContentUnlocked}
      initialItems={accessibleDocsItems}
      locale={locale}
      slug={resolvedSlug}
      section="resources"
    />
  );
}

export async function generateMetadata({ params }: DocsDetailRouteProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const resolvedSlug = decodeURIComponent(slug);

  if (!isLocale(locale)) return {};

  const currentEntry = await readContentItem("resources", resolvedSlug, { includeBodies: false });

  if (!currentEntry || !isPublishedContentAccessibleInLocale(currentEntry, locale)) {
    return {};
  }
  if (currentEntry.categorySlug === "acp-lab-notes" && !currentEntry.visibleLocales.includes(locale)) return {};

  const title = getLocalizedContent(currentEntry.title, getResolvedContentLocale(currentEntry, locale));
  const description = getLocalizedContent(currentEntry.summary, getResolvedContentLocale(currentEntry, locale));
  const imageUrl = getContentThumbnailSrc(currentEntry.imageSrc);

  return withDynamicOgImage({
    title,
    description,
    openGraph: { type: "article", ...(currentEntry.dateIso && !Number.isNaN(Date.parse(currentEntry.dateIso)) ? { publishedTime: currentEntry.dateIso } : {}), ...(currentEntry.authorName ? { authors: [currentEntry.categorySlug === "acp-lab-notes" ? getLabNoteWriterLabel(currentEntry, locale) : currentEntry.categorySlug === "white-papers" || currentEntry.categorySlug === "blogs" ? getLocalizedAuthorName(currentEntry, locale) : currentEntry.authorName] } : {}) },
    alternates: {
      canonical: getPublicDetailHref("resources", locale, resolvedSlug, currentEntry.categorySlug),
    },
  }, {
    locale,
    supportedLocales: currentEntry.visibleLocales,
    contentLocale: getResolvedContentLocale(currentEntry, locale),
    title,
    description,
    image: {
      url: imageUrl,
      alt: title,
    },
  });
}
