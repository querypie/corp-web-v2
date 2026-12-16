"use client";

import DocsListPage from "./ResourcesListPage";
import EventSpotlight from "./EventSpotlight";
import usePromotionClock from "@/hooks/usePromotionClock";
import { eventListingCopy } from "@/copy/eventListing";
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
    eventArchive?: boolean;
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
    ? fallbackItems.find((item) =>
        item.eventArchive !== true &&
        item.eventFeatured === true &&
        isEventPromotionActive(item.eventEndsAt, now),
      )
    : undefined;
  const visibleItems = featured ? fallbackItems.filter((item) => item.href !== featured.href) : fallbackItems;
  const eventCopy = eventListingCopy[locale];
  const sections = selectedCategory === "events"
    ? [
        {
          id: "upcoming",
          items: visibleItems.filter((item) => !item.eventArchive),
          title: eventCopy.upcomingTitle,
        },
        {
          description: eventCopy.archiveDescription,
          id: "archive",
          items: visibleItems.filter((item) => item.eventArchive),
          title: eventCopy.archiveTitle,
        },
      ].filter((section) => section.items.length > 0)
    : undefined;
  return (
    <DocsListPage
      filters={featured ? <EventSpotlight item={featured} locale={locale} /> : undefined}
      items={visibleItems}
      locale={locale}
      menu={getResourcesSidebarMenuItems(locale, selectedCategory, visibleCategorySlugs)}
      sections={sections && sections.length > 0 ? sections : undefined}
      showCategory={selectedCategory === "all"}
      title={title}
    />
  );
}
