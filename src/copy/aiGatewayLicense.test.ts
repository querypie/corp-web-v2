import { describe, expect, it } from "vitest";
import {
  getAiGatewayLicensePageCopy,
  getAiGatewayLicensePlansTeaserCopy,
} from "./aiGatewayLicense";

describe("getAiGatewayLicensePageCopy", () => {
  it.each(["en", "ko", "ja"] as const)("returns complete copy in %s", (locale) => {
    const copy = getAiGatewayLicensePageCopy(locale);

    expect(copy.metadataTitle).toBeTruthy();
    expect(copy.metadataDescription).toBeTruthy();
    expect(copy.titleLines.join(" ")).toBeTruthy();
    expect(copy.description).toBeTruthy();
    expect(copy.highlights.length).toBeGreaterThan(0);
    expect(copy.contactFields).toHaveLength(5);
    expect(copy.licenseTypeOptions.map((option) => option.value)).toEqual([
      "community",
      "standard",
      "enterprise",
    ]);
    expect(copy.licenseTypeOptions.map((option) => option.label)).toEqual([
      copy.licensePlans.community.label,
      copy.licensePlans.standard.label,
      copy.licensePlans.enterprise.label,
    ]);
    expect(copy.submitLabel).toBeTruthy();
    expect(copy.successTitle).toBeTruthy();
    expect(copy.successDescription).toBeTruthy();
    expect(copy.salesPlanTitle).toBeTruthy();
    expect(copy.salesPlanDescription).toBeTruthy();
    expect(copy.salesPlanCta).toBeTruthy();
  });

  it.each(["en", "ko", "ja"] as const)(
    "requires contact and installation details in %s",
    (locale) => {
      const copy = getAiGatewayLicensePageCopy(locale);

      for (const name of ["FirstName", "LastName", "Email", "Company"]) {
        expect(
          copy.contactFields.find((field) => field.name === name)?.required,
          `${locale}.${name} should be required`,
        ).toBe(true);
      }

      expect(copy.contactFields.find((field) => field.name === "Title")?.required).toBeFalsy();
      expect(copy.installationIdLabel).toBeTruthy();
      expect(copy.installationIdHelper).toBeTruthy();
      expect(copy.licensePlans.community.seats.max).toBe(5);
      expect(copy.licensePlans.standard.seats.min).toBe(10);
      expect(copy.licensePlans.enterprise.seats.max).toBeUndefined();
      expect(copy.licensePlans.community.installationId.required).toBe(true);
      expect(copy.licensePlans.standard.installationId.required).toBe(false);
      expect(copy.licensePlans.enterprise.installationId.required).toBe(false);
      expect(copy.licensePlans.enterprise.installationId.helper).toBeTruthy();
      expect(copy.licensePlans.community.restrictions.length).toBeGreaterThan(0);
    },
  );

  it.each(["en", "ko", "ja"] as const)("builds locale-aware links in %s", (locale) => {
    const copy = getAiGatewayLicensePageCopy(locale);

    expect(copy.privacyPolicyHref).toBe(`/${locale}/privacy-policy`);
    expect(copy.privacyTermsHref).toBe(`/${locale}/terms-of-service`);
    expect(copy.backHref).toBe(`/${locale}/ai-gateway`);
  });

  it("exposes a plans page teaser", () => {
    const teaser = getAiGatewayLicensePlansTeaserCopy("en");

    expect(teaser.eyebrow).toBe("AI Gateway");
    expect(teaser.title).toContain("license");
    expect(teaser.description).toBeTruthy();
    expect(teaser.ctaLabel).toBe("Request a license");
  });
});
