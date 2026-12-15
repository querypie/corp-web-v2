import Button from "@/components/ui/Button";
import type { AiGatewayLicensePlansTeaser } from "@/copy/aiGatewayLicense";

export default function PlansAiGatewayLicenseTeaser({
  copy,
  href,
}: {
  copy: AiGatewayLicensePlansTeaser;
  href: string;
}) {
  return (
    <section className="flex w-full flex-col gap-5 rounded-box bg-bg-content p-[30px] md:flex-row md:items-center md:justify-between md:gap-10">
      <div className="flex max-w-[720px] flex-col gap-2">
        <p className="m-0 type-body-sm text-brand">{copy.eyebrow}</p>
        <h2 className="m-0 type-h3 text-fg">{copy.title}</h2>
        <p className="m-0 type-body-md text-mute">{copy.description}</p>
      </div>
      <div className="flex w-full shrink-0 md:w-auto">
        <Button
          arrow
          className="w-full md:w-auto"
          href={href}
          style="full"
          variant="primary"
        >
          {copy.ctaLabel}
        </Button>
      </div>
    </section>
  );
}
