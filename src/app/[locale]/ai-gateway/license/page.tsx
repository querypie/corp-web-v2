import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AiGatewayLicensePage from "@/components/pages/products/ai-gateway/license/AiGatewayLicensePage";
import { isLocale, locales } from "@/constants/i18n";
import { getAiGatewayLicensePageCopy } from "@/copy/aiGatewayLicense";
import { getAiGatewayLicenseHref } from "@/features/offerings/routes";
import { withDynamicOgImage } from "@/features/seo/metadata";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) return {};

  const copy = getAiGatewayLicensePageCopy(locale);
  const title = copy.metadataTitle;
  const description = copy.metadataDescription;

  return withDynamicOgImage(
    {
      title,
      description,
      alternates: {
        canonical: getAiGatewayLicenseHref(locale),
      },
    },
    { locale, title, description },
  );
}

export default async function AiGatewayLicenseRoute({ params }: PageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  return <AiGatewayLicensePage locale={locale} />;
}
