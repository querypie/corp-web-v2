import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale } from "@/constants/i18n";
import NewsListClientPage from "@/components/pages/news/NewsListClientPage";
import { getNewsPageCopy } from "@/copy/company";
import {
  formatPublicDate,
  getLocalizedExternalHref,
  getLocalizedContent,
  getPublicDetailHref,
  getPublicListHref,
  isPublishedContentVisible,
} from "@/features/content/data";
import { readContentState } from "@/features/content/contentState.server";
import { withDynamicOgImage } from "@/features/seo/metadata";

type Props = {
  params: Promise<{ locale: string }>;
};

export const dynamic = "force-dynamic";

export default async function NewsPage({ params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const copy = getNewsPageCopy(locale);

  const fallbackItems = (await readContentState("news", { includeBodies: false }))
    .filter((item) => isPublishedContentVisible(item, locale))
    .map((item) => ({
      date: formatPublicDate(locale, item.dateIso),
      href: item.contentType === "outlink" ? getLocalizedExternalHref(item.externalUrl, locale) : getPublicDetailHref("news", locale, item.id),
      imageSrc: item.imageSrc,
      isExternal: item.contentType === "outlink",
      summary: getLocalizedContent(item.summary, locale),
      title: getLocalizedContent(item.title, locale),
    }));

  return <NewsListClientPage fallbackItems={fallbackItems} locale={locale} title={copy.title} />;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) return {};

  const { metadataDescription, metadataTitle } = getNewsPageCopy(locale);

  return withDynamicOgImage({
    title: metadataTitle,
    description: metadataDescription,
    alternates: {
      canonical: getPublicListHref("news", locale),
    },
  }, { locale, title: metadataTitle, description: metadataDescription });
}
