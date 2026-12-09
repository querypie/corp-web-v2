"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  ContactCheckboxRow,
  ContactPrivacyNotice,
  FieldLabel,
} from "@/components/forms/ContactFormParts";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import type {
  AiGatewayLicensePageCopy,
  AiGatewayLicensePlan,
  AiGatewayLicensePlanKey,
} from "@/copy/aiGatewayLicense";
import type { Locale } from "@/constants/i18n";
import { getContactHref } from "@/features/contact/prefill";

type FormStatus = "idle" | "submitting" | "success" | "error";
type FormValues = Record<string, string>;

function createInitialValues(copy: AiGatewayLicensePageCopy): FormValues {
  return {
    ...Object.fromEntries(copy.contactFields.map((field) => [field.name, ""])),
    installationId: "",
    licenseType: "",
    seats: "",
    notes: "",
  };
}

function isSeatValueValid(value: string, plan: AiGatewayLicensePlan | undefined) {
  if (!plan) return false;
  if (!value.trim()) return !plan.seats.required;

  const seats = Number(value);

  if (!Number.isInteger(seats)) return false;
  if (plan.seats.min !== undefined && seats < plan.seats.min) return false;
  if (plan.seats.max !== undefined && seats > plan.seats.max) return false;

  return true;
}

export default function AiGatewayLicenseForm({
  copy,
  locale,
}: {
  copy: AiGatewayLicensePageCopy;
  locale: Locale;
}) {
  const [formValues, setFormValues] = useState<FormValues>(() => createInitialValues(copy));
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const selectedPlanKey = formValues.licenseType
    ? (formValues.licenseType as AiGatewayLicensePlanKey)
    : undefined;
  const selectedPlan = selectedPlanKey
    ? copy.licensePlans[selectedPlanKey]
    : undefined;
  const isCommunityPlan = selectedPlanKey === "community";
  const isSalesPlan =
    selectedPlanKey === "standard" || selectedPlanKey === "enterprise";
  const installationRule = selectedPlan?.installationId;
  const installationIdRequired = installationRule?.required ?? false;
  const seats = selectedPlan?.seats;
  const contactHref = getContactHref(locale, "aig", "pricing");

  const canSubmit = useMemo(() => {
    if (!isCommunityPlan) return false;

    const contactReady = copy.contactFields.every(
      (field) => !field.required || Boolean(formValues[field.name]?.trim()),
    );
    const licenseReady =
      (!installationIdRequired || Boolean(formValues.installationId?.trim())) &&
      Boolean(formValues.licenseType) &&
      isSeatValueValid(formValues.seats ?? "", selectedPlan);

    return contactReady && licenseReady;
  }, [
    copy.contactFields,
    formValues,
    installationIdRequired,
    isCommunityPlan,
    selectedPlan,
  ]);

  function updateValue(name: string, value: string) {
    setFormValues((current) => ({ ...current, [name]: value }));
  }

  function updateLicenseType(value: string) {
    setStatus("idle");
    setErrorMessage("");
    setFormValues((current) => ({
      ...current,
      licenseType: value,
      seats: "",
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isCommunityPlan || !canSubmit || status === "submitting") return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/ai-gateway-license", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formValues,
          locale,
          marketingConsent,
        }),
      });
      const result = (await response.json()) as {
        success?: boolean;
        errorMessage?: string;
      };

      if (!response.ok || !result.success) {
        setStatus("error");
        setErrorMessage(result.errorMessage ?? copy.errorMessage);
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(copy.errorMessage);
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col gap-5 md:min-w-0 md:flex-1 md:basis-1/2">
        <h2 className="type-h3 text-fg">{copy.successTitle}</h2>
        <p className="m-0 whitespace-pre-line type-body-md text-mute">
          {copy.successDescription}
        </p>
        <div className="flex">
          <Button
            arrow={false}
            href={copy.backHref}
            style="full"
            variant="secondary"
          >
            {copy.successButton}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form className="flex min-w-0 flex-1 basis-1/2 flex-col gap-6" onSubmit={handleSubmit}>
      <section
        aria-labelledby="ai-gateway-license-details-heading"
        className="flex flex-col gap-5"
      >
        <h2
          className="m-0 type-body-md font-medium text-fg"
          id="ai-gateway-license-details-heading"
        >
          {copy.licenseSectionLabel}
        </h2>

        <div className="flex w-full flex-col gap-[10px]">
          <FieldLabel label={copy.licenseTypeLabel} required />
          <Select
            aria-describedby="ai-gateway-license-type-helper"
            aria-label={copy.licenseTypeLabel}
            name="licenseType"
            onChange={(event) => updateLicenseType(event.target.value)}
            options={copy.licenseTypeOptions}
            placeholder={copy.licenseTypePlaceholder}
            required
            value={formValues.licenseType}
          />
          <p className="m-0 type-body-sm text-mute" id="ai-gateway-license-type-helper">
            {copy.licenseTypeHelper}
          </p>
        </div>

        {isCommunityPlan ? (
          <div className="flex w-full flex-col gap-[10px]">
            <FieldLabel
              label={copy.installationIdLabel}
              required={installationIdRequired}
            />
            <Input
              aria-describedby="ai-gateway-license-installation-id-helper"
              aria-label={copy.installationIdLabel}
              className="w-full"
              name="installationId"
              onChange={(event) => updateValue("installationId", event.target.value)}
              placeholder={copy.installationIdPlaceholder}
              required={installationIdRequired}
              type="text"
              value={formValues.installationId}
            />
            <p
              className="m-0 type-body-sm text-mute"
              id="ai-gateway-license-installation-id-helper"
            >
              {installationRule?.helper}
            </p>
          </div>
        ) : null}

        {selectedPlan ? (
          <div
            aria-live="polite"
            className="flex flex-col gap-3 rounded-box border border-border bg-bg-content p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="type-body-sm text-mute">{copy.selectedPlanLabel}</span>
              <strong className="type-body-md font-medium text-fg">{selectedPlan.label}</strong>
            </div>
            <div className="flex flex-col gap-1">
              <span className="type-body-sm text-mute">{copy.seatLimitLabel}</span>
              <span className="type-body-md text-fg">{selectedPlan.seatLimit}</span>
            </div>
            {isCommunityPlan ? (
              <div className="flex flex-col gap-1">
                <span className="type-body-sm text-mute">{copy.installationIdLabel}</span>
                <span className="type-body-md text-fg">
                  {selectedPlan.installationId.required
                    ? copy.installationIdRequiredValue
                    : copy.installationIdOptionalValue}
                </span>
              </div>
            ) : null}
            <div className="flex flex-col gap-1">
              <span className="type-body-sm text-mute">{copy.featureLimitLabel}</span>
              <ul className="m-0 flex list-none flex-col gap-1 p-0">
                {selectedPlan.restrictions.map((restriction) => (
                  <li className="flex items-start gap-1.5 type-body-sm text-fg" key={restriction}>
                    <span aria-hidden="true" className="text-success">✓</span>
                    <span>{restriction}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}

        {isCommunityPlan ? (
          <div className="flex w-full flex-col gap-[10px]">
            <FieldLabel label={copy.seatsLabel} required={seats?.required} />
            <Input
              aria-describedby="ai-gateway-license-seats-helper"
              aria-label={copy.seatsLabel}
              className="w-full"
              inputMode="numeric"
              max={seats?.max}
              min={seats?.min}
              name="seats"
              onChange={(event) => updateValue("seats", event.target.value)}
              placeholder={seats?.placeholder}
              required={seats?.required}
              step={seats?.step ?? 1}
              type="number"
              value={formValues.seats}
            />
            <p className="m-0 type-body-sm text-mute" id="ai-gateway-license-seats-helper">
              {seats?.helper}
            </p>
          </div>
        ) : null}

        {isCommunityPlan ? (
          <div className="flex w-full flex-col gap-[10px]">
            <FieldLabel label={copy.notesLabel} />
            <Textarea
              aria-label={copy.notesLabel}
              className="min-h-[120px] resize-none bg-bg-content"
              name="notes"
              onChange={(event) => updateValue("notes", event.target.value)}
              placeholder={copy.notesPlaceholder}
              value={formValues.notes}
            />
          </div>
        ) : null}

        {isSalesPlan ? (
          <div className="flex flex-col gap-3 rounded-box border border-border bg-bg-content p-5">
            <h3 className="m-0 type-h3 text-fg">{copy.salesPlanTitle}</h3>
            <p className="m-0 type-body-md text-mute">{copy.salesPlanDescription}</p>
            <div className="flex pt-1">
              <Button
                arrow
                href={contactHref}
                style="full"
                variant="primary"
              >
                {copy.salesPlanCta}
              </Button>
            </div>
          </div>
        ) : null}
      </section>

      {isCommunityPlan ? (
        <>
          <section
            aria-labelledby="ai-gateway-license-contact-heading"
            className="flex flex-col gap-5"
          >
            <h2
              className="m-0 type-body-md font-medium text-fg"
              id="ai-gateway-license-contact-heading"
            >
              {copy.contactSectionLabel}
            </h2>

            {copy.contactFields.map((field) => (
              <div key={field.name} className="flex w-full flex-col gap-[10px]">
                <FieldLabel label={field.label} required={field.required} />
                <Input
                  aria-label={field.label}
                  className="w-full"
                  name={field.name}
                  onChange={(event) => updateValue(field.name, event.target.value)}
                  placeholder={field.placeholder}
                  required={field.required}
                  type={field.type}
                  value={formValues[field.name]}
                />
              </div>
            ))}
          </section>

          <div>
            <ContactCheckboxRow
              checked={marketingConsent}
              label={copy.marketingLabel}
              name="marketingConsent"
              onChange={setMarketingConsent}
            />
          </div>

          <ContactPrivacyNotice
            privacyPolicyHref={copy.privacyPolicyHref}
            privacyPolicyLabel={copy.privacyPolicyLabel}
            privacyTermsHref={copy.privacyTermsHref}
            privacyTermsLabel={copy.privacyTermsLabel}
            privacyText={copy.privacyText}
          />

          {status === "error" ? (
            <p aria-live="polite" className="m-0 type-body-md text-destructive">
              {errorMessage}
            </p>
          ) : null}

          <div className="flex">
            <Button
              arrow={false}
              disabled={!canSubmit || status === "submitting"}
              style="full"
              type="submit"
              variant="secondary"
            >
              {status === "submitting" ? copy.submittingLabel : copy.submitLabel}
            </Button>
          </div>
        </>
      ) : null}
    </form>
  );
}
