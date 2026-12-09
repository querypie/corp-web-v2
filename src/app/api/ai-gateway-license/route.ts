import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import {
  getAiGatewayLicensePageCopy,
  type AiGatewayLicensePlanKey,
} from "@/copy/aiGatewayLicense";
import { isLocale } from "@/constants/i18n";
import {
  DeskPieAigLicenseConfigurationError,
  DeskPieAigLicenseRequestError,
  issueDeskPieAigLicense,
  type DeskPieAigLicenseType,
} from "@/features/ai-gateway-license/deskpie-license-service";

const licensePlanKeys = ["community", "standard", "enterprise"] as const;

function isLicensePlanKey(value: unknown): value is AiGatewayLicensePlanKey {
  return (
    typeof value === "string" &&
    licensePlanKeys.includes(value as AiGatewayLicensePlanKey)
  );
}

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidInstallationId(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(
    value,
  );
}

function isProduction() {
  return process.env.VERCEL_TARGET_ENV === "production";
}

function resolveDeskPieLicenseType(): DeskPieAigLicenseType {
  const override = process.env.AIG_LICENSE_E2E_TYPE?.trim();

  if (!override) return "community";
  if (isProduction()) throw new DeskPieAigLicenseConfigurationError();
  if (override === "community" || override === "commercial" || override === "poc") {
    return override;
  }

  throw new DeskPieAigLicenseConfigurationError();
}

function shouldReturnCertificate() {
  return (
    process.env.AIG_LICENSE_E2E_RETURN_CERTIFICATE === "true" && !isProduction()
  );
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { success: false, errorMessage: "Invalid request." },
      { status: 400 },
    );
  }

  const localeValue = text(body.locale);
  const locale = isLocale(localeValue) ? localeValue : "en";
  const copy = getAiGatewayLicensePageCopy(locale);
  const invalidRequest = () =>
    NextResponse.json(
      { success: false, errorMessage: copy.errorMessage },
      { status: 400 },
    );

  for (const field of copy.contactFields) {
    const value = text(body[field.name]);

    if (field.required && !value) return invalidRequest();
    if (field.type === "email" && value && !isValidEmail(value)) {
      return invalidRequest();
    }
  }

  if (!isLicensePlanKey(body.licenseType)) return invalidRequest();

  const licenseType = body.licenseType;
  const plan = copy.licensePlans[licenseType];
  const installationId = text(body.installationId);

  if (plan.installationId.required && !installationId) return invalidRequest();
  if (installationId && !isValidInstallationId(installationId)) {
    return invalidRequest();
  }

  const seatsText =
    typeof body.seats === "number" ? String(body.seats) : text(body.seats);
  let seats: number | undefined;

  if (plan.seats.fixed !== undefined) {
    seats = plan.seats.fixed;
  } else if (!seatsText) {
    if (plan.seats.required) return invalidRequest();
  } else {
    seats = Number(seatsText);

    if (!Number.isInteger(seats)) return invalidRequest();
    if (plan.seats.min !== undefined && seats < plan.seats.min) {
      return invalidRequest();
    }
    if (plan.seats.max !== undefined && seats > plan.seats.max) {
      return invalidRequest();
    }
  }

  if (licenseType !== "community") {
    return NextResponse.json({ success: true, status: "requested" });
  }

  try {
    const type = resolveDeskPieLicenseType();
    const { certificate } = await issueDeskPieAigLicense({
      installationId,
      licensee: text(body.Company),
      seats: type === "community" ? seats : undefined,
      type,
    });
    const certificateFingerprint = createHash("sha256")
      .update(certificate)
      .digest("hex");
    const e2eCertificate = shouldReturnCertificate();

    return NextResponse.json({
      success: true,
      status: "issued",
      certificateFingerprint,
      ...(e2eCertificate ? { certificate, deskPieType: type } : {}),
    });
  } catch (error) {
    if (error instanceof DeskPieAigLicenseConfigurationError) {
      return NextResponse.json(
        {
          success: false,
          errorCode: "DESKPIE_NOT_CONFIGURED",
          errorMessage: copy.errorServiceUnavailable,
        },
        { status: 503 },
      );
    }

    if (error instanceof DeskPieAigLicenseRequestError) {
      console.error(
        `[ai-gateway-license] deskpie issue failed: HTTP ${error.status}${
          error.code ? ` (${error.code})` : ""
        }`,
      );
      return NextResponse.json(
        {
          success: false,
          errorCode: error.code ?? "DESKPIE_REQUEST_FAILED",
          errorMessage: copy.errorMessage,
        },
        { status: 502 },
      );
    }

    console.error("[ai-gateway-license] unexpected issue error", error);
    return NextResponse.json(
      { success: false, errorMessage: copy.errorMessage },
      { status: 500 },
    );
  }
}
