import ExternalLinkIcon from "@/components/ui/ExternalLinkIcon";
import type { Locale } from "@/constants/i18n";
import { getAiGatewayLicensePageCopy } from "@/copy/aiGatewayLicense";
import { getAiGatewayManualHref } from "@/features/offerings/routes";
import AiGatewayLicenseForm from "./AiGatewayLicenseForm";

export default function AiGatewayLicensePage({ locale }: { locale: Locale }) {
  const copy = getAiGatewayLicensePageCopy(locale);
  const manualHref = getAiGatewayManualHref(locale);

  return (
    <div className="flex w-full justify-center px-5 md:px-10">
      <section className="mx-auto flex w-full max-w-[1200px] flex-col gap-20 pb-10 md:flex-row md:items-start md:gap-[80px]">
        <div className="flex min-w-0 flex-1 basis-1/2 flex-col gap-5">
          <div className="flex flex-col gap-2">
            <p className="m-0 type-body-md text-brand">{copy.eyebrow}</p>
            <h1 className="m-0 type-h2 text-fg">
              {copy.titleLines.map((line, index) => (
                <span key={`${line}-${index}`} className="block">
                  {line}
                </span>
              ))}
            </h1>
          </div>

          <div className="flex flex-col gap-5">
            <p className="m-0 type-body-md text-mute">{copy.description}</p>
            <ul className="m-0 flex list-disc flex-col gap-2 pl-5 type-body-md text-mute">
              {copy.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-0.5 type-body-md text-fg">
            {copy.emailLinks.map((item) => (
              <p key={item.label} className="m-0">
                <span className="text-fg">{item.label}:</span>{" "}
                <a
                  className="text-brand decoration-1 underline-offset-4 hover:underline"
                  href={item.href}
                >
                  {item.value}
                </a>
              </p>
            ))}
          </div>

          <a
            className="inline-flex items-center gap-1.5 type-body-md text-brand decoration-1 underline-offset-4 hover:underline"
            href={manualHref}
            rel="noreferrer noopener"
            target="_blank"
          >
            <span>{copy.documentationLabel}</span>
            <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>

        <AiGatewayLicenseForm copy={copy} locale={locale} />
      </section>
    </div>
  );
}
