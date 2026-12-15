import { getOfferingHref } from "@/features/offerings/routes";
import { offeringEntries } from "@/constants/offerings";
import type { MetadataRoute } from "next";

import { getLocalePath, type Locale } from "@/constants/i18n";
import { readContentState } from "@/features/content/contentState.server";
import { getPublicDetailHref, getPublicListHref, isPublishedContentVisible } from "@/features/content/data";
import { getPublicSitePathname } from "@/features/routing/siteDomainRouting";
import { getRequestSiteOrigin } from "@/features/seo/requestUrl.server";

function absolute(path: string, origin: URL) {
  const url = new URL(path, origin);
  url.pathname = getPublicSitePathname(origin.hostname, url.pathname);
  return url.toString();
}

function perLocale(pathname: string, origin: URL, sitemapLocales: readonly Locale[]) {
  return sitemapLocales.map((locale) => ({
    url: absolute(getLocalePath(locale, pathname), origin),
  }));
}

export async function createSiteSitemap(
  sitemapLocales: readonly Locale[],
): Promise<MetadataRoute.Sitemap> {
  const [origin, demoItems, docsItems, newsItems] = await Promise.all([
    getRequestSiteOrigin(),
    readContentState("demo", { includeBodies: false }),
    readContentState("resources", { includeBodies: false }),
    readContentState("news", { includeBodies: false }),
  ]);

  const staticEntries = [
    ...perLocale("/", origin, sitemapLocales),
    ...perLocale("/demo", origin, sitemapLocales),
    ...perLocale("/demo/aip", origin, sitemapLocales),
    ...perLocale("/demo/acp", origin, sitemapLocales),
    ...sitemapLocales.map((locale) => ({
      url: absolute(getPublicListHref("resources", locale), origin),
    })),
    ...perLocale("/introduction-deck", origin, sitemapLocales),
    ...perLocale("/glossary", origin, sitemapLocales),
    ...perLocale("/manuals", origin, sitemapLocales),
    ...perLocale("/whitepapers", origin, sitemapLocales),
    ...perLocale("/blog", origin, sitemapLocales),
    ...sitemapLocales.map((locale) => ({ url: absolute(getPublicListHref("resources", locale, "acp-lab-notes"), origin) })),
    ...perLocale("/events", origin, sitemapLocales),
    ...sitemapLocales.map((locale) => ({
      url: absolute(getPublicListHref("news", locale), origin),
    })),
    ...perLocale("/certifications", origin, sitemapLocales),
    ...perLocale("/about-us", origin, sitemapLocales),
    ...perLocale("/contact-us", origin, sitemapLocales),
    ...perLocale("/apps/slack", origin, sitemapLocales),
    ...perLocale("/community-license", origin, sitemapLocales),
    ...perLocale("/plans/aip", origin, sitemapLocales.filter(locale => locale !== "ja")),
    ...perLocale("/plans/acp", origin, sitemapLocales.filter(locale => locale !== "ja")),
    ...perLocale("/plans/aig", origin, sitemapLocales.filter(locale => locale !== "ja")),
    ...offeringEntries.filter(entry => entry.sitemap !== false).flatMap(entry =>
      sitemapLocales.filter(locale => !entry.locales || entry.locales.includes(locale)).map(locale => ({
        url: absolute(getOfferingHref(locale, entry.id), origin),
      }))),
  ];

  const demoEntries = sitemapLocales.flatMap((locale) =>
    demoItems
      .filter((item) => isPublishedContentVisible(item, locale) && item.contentType !== "outlink")
      .map((item) => ({
        url: absolute(getPublicDetailHref("demo", locale, item.id, item.categorySlug), origin),
        lastModified: item.dateIso || undefined,
      })),
  );

  const docsEntries = sitemapLocales.flatMap((locale) =>
    docsItems
      .filter((item) => isPublishedContentVisible(item, locale) && item.contentType !== "outlink")
      .map((item) => ({
        url: absolute(getPublicDetailHref("resources", locale, item.id, item.categorySlug), origin),
        lastModified: item.dateIso || undefined,
      })),
  );

  const newsEntries = sitemapLocales.flatMap((locale) =>
    newsItems
      .filter((item) => isPublishedContentVisible(item, locale) && item.contentType !== "outlink")
      .map((item) => ({
        url: absolute(getPublicDetailHref("news", locale, item.id), origin),
        lastModified: item.dateIso || undefined,
      })),
  );

  return [...staticEntries, ...docsEntries, ...demoEntries, ...newsEntries];
}
