"use client";

import DocsListPage from "./ResourcesListPage";
import EventSpotlight from "./EventSpotlight";
import usePromotionClock from "@/hooks/usePromotionClock";
import { isEventPromotionActive } from "@/features/content/eventPromotion";
import type { Locale } from "@/constants/i18n";
import {
  getResourcesSidebarMenuItems,
  type DocsCategorySlug,
} from "@/features/content/config";

type DocsListClientPageProps = {
  fallbackItems: Array<{
    category: string;
    date?: string;
    eventEndsAt?: string;
    eventFeatured?: boolean;
    description?: string;
    href: string;
    imageSrc: string;
    isExternal?: boolean;
    title: string;
  }>;
  locale: Locale;
  selectedCategory: DocsCategorySlug;
  title: string;
  visibleCategorySlugs: DocsCategorySlug[];
};

export default function DocsListClientPage({
  fallbackItems,
  locale,
  selectedCategory,
  title,
  visibleCategorySlugs,
}: DocsListClientPageProps) {
  const now = usePromotionClock(fallbackItems.map((item) => item.eventEndsAt));
  const featured = selectedCategory === "events"
    ? fallbackItems.find((item) => item.eventFeatured === true && isEventPromotionActive(item.eventEndsAt, now))
    : undefined;
  return (
    <DocsListPage
      filters={featured ? <EventSpotlight item={featured} locale={locale} /> : undefined}
      items={featured ? fallbackItems.filter((item) => item.href !== featured.href) : fallbackItems}
      locale={locale}
      menu={getResourcesSidebarMenuItems(locale, selectedCategory, visibleCategorySlugs)}
      showCategory={selectedCategory === "all"}
      title={title}
    />
  );
}
