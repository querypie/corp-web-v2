import Link from "next/link";
import type { ContentDetailPageProps } from "@/components/content/ContentDetailPage";
import ContentBodyPreview from "@/components/content/ContentBodyPreview";
import ContentShareActions from "@/components/content/ContentShareActions";
import { compactWebinarCopy as copy } from "@/copy/eventPresentation";
import { splitWebinarSections, splitWebinarTitle } from "@/features/content/webinarPresentation";
import styles from "./WebinarDetailPage.module.css";

type Props = Pick<ContentDetailPageProps,
  "bodyHtml" | "category" | "contentOverlay" | "date" | "docsHref" |
  "hideHeroImage" | "heroImageAlt" | "heroImageSrc" | "locale" | "parentLabel" | "shareUrl" | "title"
>;

export default function WebinarDetailPage({
  bodyHtml = "", category, contentOverlay, date, docsHref,
  hideHeroImage, heroImageAlt, heroImageSrc, locale, parentLabel, shareUrl, title,
}: Props) {
  const { heading, subtitle } = splitWebinarTitle(title);
  const sections = splitWebinarSections(bodyHtml);

  return (
    <div className="w-full px-5 pb-12 md:px-10">
      <article className={styles.article}>
        <nav aria-label={copy.breadcrumbLabel} className={`${styles.breadcrumb} type-body-md leading-5`}>
          <Link href={docsHref}>{parentLabel}</Link><span aria-hidden="true">/</span><span>{category}</span>
        </nav>
        <div className={styles.content}>
        <header className={styles.header}>
          <div className={styles.eyebrow}><span>{copy.webinarLabel}</span></div>
          <h1>{heading}</h1>
          {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
          <p className={`${styles.date} type-body-md`}>{date}</p>
        </header>
        {heroImageSrc.trim() && !hideHeroImage ? (
          <img alt={heroImageAlt} className={styles.hero} decoding="async" fetchPriority="high" height="675" src={heroImageSrc} width="1200" />
        ) : null}
        <div className={styles.body}>
          {sections.map((html, index) => (
            <section
              className={index === 0 ? styles.overview : index === sections.length - 1 ? styles.cta : index === sections.length - 2 ? `${styles.section} ${styles.speaker}` : styles.section}
              key={index}
            >
              <ContentBodyPreview bodyHtml={html} locale={locale} />
            </section>
          ))}
          {contentOverlay}
        </div>
        <div className={styles.related}>
          <Link href={docsHref}>{copy.backLabel}</Link>
          <ContentShareActions locale={locale} shareUrl={shareUrl} title={title} />
        </div>
        </div>
      </article>
    </div>
  );
}
