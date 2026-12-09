const AIG_TEST_LICENSE_PATH = "/api/v1/public/aig-test-licenses";
const REQUEST_TIMEOUT_MS = 15_000;

export type DeskPieAigLicenseType = "community" | "commercial" | "poc";

export type DeskPieAigLicenseIssueInput = {
  installationId: string;
  licensee: string;
  seats?: number;
  type: DeskPieAigLicenseType;
};

export class DeskPieAigLicenseConfigurationError extends Error {
  constructor() {
    super("DeskPie AIG license API is not configured");
  }
}

export class DeskPieAigLicenseRequestError extends Error {
  readonly code?: string;
  readonly status: number;

  constructor(status: number, code?: string) {
    super(`DeskPie AIG license request failed: ${status}${code ? ` (${code})` : ""}`);
    this.code = code;
    this.status = status;
  }
}

async function readErrorCode(response: Response): Promise<string | undefined> {
  try {
    const body = (await response.json()) as unknown;

    if (typeof body !== "object" || body === null) return undefined;

    const error = (body as { error?: unknown }).error;

    if (typeof error !== "object" || error === null) return undefined;

    const code = (error as { code?: unknown }).code;
    return typeof code === "string" ? code : undefined;
  } catch {
    return undefined;
  }
}

export async function issueDeskPieAigLicense(
  input: DeskPieAigLicenseIssueInput,
): Promise<{ certificate: string }> {
  const endpoint = process.env.DESKPIE_API_BASE_URL?.trim();
  const apiKey = process.env.DESKPIE_API_KEY?.trim();

  if (!endpoint || !apiKey) {
    throw new DeskPieAigLicenseConfigurationError();
  }

  const requestBody: Record<string, string | number> = {
    installationId: input.installationId,
    licensee: input.licensee,
    type: input.type,
    kind: "new",
  };

  if (input.seats !== undefined) {
    requestBody.seats = input.seats;
  }

  const response = await fetch(new URL(AIG_TEST_LICENSE_PATH, endpoint).toString(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-KEY": apiKey,
    },
    body: JSON.stringify(requestBody),
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new DeskPieAigLicenseRequestError(
      response.status,
      await readErrorCode(response),
    );
  }

  const body = (await response.json()) as { certificate?: unknown };

  if (
    typeof body.certificate !== "string" ||
    !body.certificate.startsWith("-----BEGIN CERTIFICATE-----")
  ) {
    throw new DeskPieAigLicenseRequestError(502, "INVALID_CERTIFICATE");
  }

  return { certificate: body.certificate };
}
