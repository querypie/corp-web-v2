import Link from "next/link";
import type { ReactNode } from "react";
import { pageSectionGapClassName, pageXPaddingClassName } from "@/constants/layout";
import type { Locale } from "@/constants/i18n";
import type { PublicMenuItem } from "@/features/content/config";
import ContentPreviewImage from "@/components/content/ContentPreviewImage";
import Cta from "@/components/sections/common/Cta";
import ExternalLinkIcon from "@/components/ui/ExternalLinkIcon";

export type DocsListItem = {
  category: string;
  date?: string;
  description?: string;
  href: string;
  imageSrc: string;
  isExternal?: boolean;
  title: string;
};

export type DocsListSection = {
  description?: string;
  id: string;
  items: DocsListItem[];
  title: string;
};

type DocsListPageProps = {
  filters?: ReactNode;
  cardImageClassName?: string;
  emptyMessage?: string;
  items: DocsListItem[];
  locale: Locale;
  menu: PublicMenuItem[];
  sections?: DocsListSection[];
  showCategory?: boolean;
  title: string;
};

function cx(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function DocsListCard({
  category,
  date,
  description,
  href,
  imageSrc,
  isExternal = false,
  showCategory,
  title,
  imageClassName,
}: DocsListItem & { showCategory: boolean; imageClassName?: string }) {
  const cardClassName = "group flex w-full cursor-pointer flex-col gap-5";
  const cardContent = (
    <>
      <ContentPreviewImage
        alt={title}
        className={cx("card-media-motion block h-full w-full object-cover", imageClassName)}
        containerClassName="content-thumbnail-frame w-full overflow-hidden rounded-thumb bg-bg-content"
        src={imageSrc}
        useThumbnailFallback
      />
      <div className="flex min-w-0 flex-1 flex-col gap-[10px]">
        {showCategory ? <p className="m-0 type-body-sm text-mute">{category}</p> : null}
        <p className="content-hover-title m-0 type-h3 text-fg">
          <span>{title}</span>
          {isExternal ? <ExternalLinkIcon className="ml-1.5 h-4 w-4 shrink-0 align-[-2px] text-mute" /> : null}
        </p>
        {description ? <p className="m-0 type-body-md text-mute">{description}</p> : null}
        {date ? <p className="m-0 type-body-md text-mute">{date}</p> : null}
      </div>
    </>
  );

  if (isExternal) {
    return (
      <a
        className={cardClassName}
        href={href}
        rel="noreferrer noopener"
        target="_blank"
      >
        {cardContent}
      </a>
    );
  }

  return (
    <Link className={cardClassName} href={href}>
      {cardContent}
    </Link>
  );
}

function DocsListGrid({
  emptyMessage,
  imageClassName,
  items,
  showCategory,
}: {
  emptyMessage: string;
  imageClassName?: string;
  items: DocsListItem[];
  showCategory: boolean;
}) {
  return (
    <div className="grid min-w-0 w-full grid-cols-1 gap-x-[40px] gap-y-[60px] md:grid-cols-2 md:gap-y-16">
      {items.length > 0 ? (
        items.map((item, index) => (
          <DocsListCard key={`${item.title}-${index}`} {...item} showCategory={showCategory} imageClassName={imageClassName} />
        ))
      ) : (
        <div className="col-span-full flex min-h-[240px] items-center justify-center px-5 py-6 text-center">
          <p className="m-0 type-body-md text-mute">{emptyMessage}</p>
        </div>
      )}
    </div>
  );
}

export default function DocsListPage({
  filters,
  cardImageClassName,
  emptyMessage,
  items,
  locale,
  menu,
  sections,
  showCategory = true,
  title,
}: DocsListPageProps) {
  const resolvedEmptyMessage =
    emptyMessage ??
    (
      {
        en: "No posts available.",
        ja: "投稿がありません。",
        ko: "게시물이 없습니다.",
      } satisfies Record<Locale, string>
    )[locale];

  return (
    <div className={`flex w-full flex-col ${pageSectionGapClassName} ${pageXPaddingClassName}`}>
      <section className="flex w-full justify-center">
        <div className="flex w-full max-w-[1200px] flex-col gap-6 md:gap-10">
          <header className="flex w-full items-center">
            <h1 className="m-0 type-h1 text-fg">{title}</h1>
          </header>

          <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between md:gap-[60px]">
            <div className="flex w-full flex-col gap-10 md:w-fit md:shrink-0 md:self-start md:sticky md:top-[80px]">
              <nav className="flex w-full flex-row flex-wrap gap-[10px] type-body-md md:w-fit md:self-start md:flex-col">
                {menu.map((item, index) => {
                  if (item.kind === "divider") {
                    return (
                      <div
                        key={`divider-${index}`}
                        aria-orientation="horizontal"
                        className="my-1 h-px w-full bg-line md:my-2"
                        role="separator"
                      />
                    );
                  }

                  if (item.kind === "section") {
                    return (
                      <span
                        key={`section-${item.label}-${index}`}
                        className="whitespace-nowrap type-mono text-mute"
                      >
                        {item.label}
                      </span>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                      className={cx(
                        "whitespace-nowrap text-fg transition-opacity hover:opacity-100 focus-visible:opacity-100",
                        item.isActive ? "opacity-100" : "opacity-40",
                      )}
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex min-w-0 w-full flex-col gap-6 md:max-w-[840px]">
              {filters}
              {sections ? (
                <div className="flex w-full flex-col gap-10 md:gap-12">
                  {sections.map((section, index) => (
                    <section
                      aria-labelledby={`docs-section-${section.id}`}
                      className={cx(
                        "flex w-full flex-col gap-6 md:gap-8",
                        index > 0 && "border-t border-border pt-10 md:pt-12",
                      )}
                      key={section.id}
                    >
                      <div className="flex flex-col gap-2">
                        <h2 className="m-0 type-h2 text-fg" id={`docs-section-${section.id}`}>{section.title}</h2>
                        {section.description ? <p className="m-0 type-body-md text-mute">{section.description}</p> : null}
                      </div>
                      <DocsListGrid
                        emptyMessage={resolvedEmptyMessage}
                        imageClassName={cardImageClassName}
                        items={section.items}
                        showCategory={showCategory}
                      />
                    </section>
                  ))}
                </div>
              ) : (
                <DocsListGrid
                  emptyMessage={resolvedEmptyMessage}
                  imageClassName={cardImageClassName}
                  items={items}
                  showCategory={showCategory}
                />
              )}
            </div>
          </div>
        </div>
      </section>
      <Cta locale={locale} />
    </div>
  );
}
