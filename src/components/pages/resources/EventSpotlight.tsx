import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/constants/i18n";
import { eventPromotionCopy } from "@/copy/eventPromotion";

export type SpotlightItem = {
  href: string; imageSrc: string; title: string; description?: string; isExternal?: boolean;
  eventEndsAt?: string; eventFeatured?: boolean;
};

export default function EventSpotlight({ item, locale }: { item: SpotlightItem; locale: Locale }) {
  const copy = eventPromotionCopy[locale];
  return (
    <section aria-label={copy.label} className="mb-2 overflow-hidden rounded-box border border-border bg-bg-content">
      <Link className="group flex flex-col" href={item.href} target={item.isExternal ? "_blank" : undefined} rel={item.isExternal ? "noopener noreferrer" : undefined}>
        <img alt={item.title} className="block aspect-video w-full object-contain" src={item.imageSrc} width="1200" height="675" fetchPriority="high" />
        <div className="flex flex-col gap-3 p-5 md:p-7">
          <p className="m-0 type-body-sm text-mute">{copy.label}</p>
          <h2 className="m-0 type-h2 text-fg">{item.title}</h2>
          {item.description ? <p className="m-0 type-body-md text-mute">{item.description}</p> : null}
          <span className="mt-1 inline-flex items-center gap-2 self-start rounded-button bg-primary px-5 py-3 type-body-md text-bg">{copy.action}<ArrowUpRight aria-hidden="true" size={16} /></span>
        </div>
      </Link>
    </section>
  );
}
