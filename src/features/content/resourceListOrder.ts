import type { Locale } from "@/constants/i18n";
import type { DocsCategorySlug } from "./config";
import { sortPublicContentItems, type ManagedContentEntry } from "./data";

export function sortResourceCategoryItems(
  items: ManagedContentEntry[],
  locale: Locale,
  category: DocsCategorySlug,
) {
  if (category === "all") {
    return sortPublicContentItems(items, { preferManualOrder: false });
  }

  if (category !== "manuals" && (category !== "introduction" || locale === "ja")) {
    return items;
  }

  function getPriority(item: ManagedContentEntry) {
    if (category === "manuals" && item.id === "aig-manual") return 2;
    if (locale !== "ja" && /\bACP\b/i.test(item.title.en)) return 1;
    return 0;
  }

  return [...items].sort((left, right) => getPriority(right) - getPriority(left));
}
