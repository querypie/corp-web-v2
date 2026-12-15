import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const fetchMock = vi.fn();
const certificate =
  "-----BEGIN CERTIFICATE-----\nMIIBfakelicense\n-----END CERTIFICATE-----\n";
const installationId = "123e4567-e89b-12d3-a456-426614174000";

const validBody = {
  locale: "en",
  licenseType: "community",
  installationId,
  FirstName: "Ada",
  LastName: "Lovelace",
  Email: "ada@example.com",
  Company: "QueryPie E2E",
  Title: "Engineer",
  notes: "",
  marketingConsent: false,
};

function makeRequest(body: Record<string, unknown> = validBody) {
  return new Request("http://localhost/api/ai-gateway-license", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

function mockCertificateResponse() {
  fetchMock.mockResolvedValueOnce({
    ok: true,
    status: 200,
    json: async () => ({ certificate }),
  } as Response);
}

describe("POST /api/ai-gateway-license", () => {
  beforeEach(() => {
    vi.unstubAllEnvs();
    vi.stubEnv("DESKPIE_API_BASE_URL", "https://deskpie.example");
    vi.stubEnv("DESKPIE_API_KEY", "test-api-key");
    vi.stubEnv("AIG_LICENSE_E2E_TYPE", "");
    vi.stubEnv("AIG_LICENSE_E2E_RETURN_CERTIFICATE", "");
    fetchMock.mockReset();
    mockCertificateResponse();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("issues a community license through the DeskPie AIG test API", async () => {
    const response = await POST(makeRequest());
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.status).toBe("issued");
    expect(body.certificateFingerprint).toMatch(/^[0-9a-f]{64}$/);
    expect(body.certificate).toBeUndefined();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://deskpie.example/api/v1/public/aig-test-licenses");
    expect(init.headers).toMatchObject({ "X-API-KEY": "test-api-key" });
    expect(JSON.parse(init.body as string)).toEqual({
      installationId,
      licensee: "QueryPie E2E",
      type: "community",
      kind: "new",
      seats: 5,
    });
  });

  it("uses the local E2E type override without sending community seats", async () => {
    vi.stubEnv("AIG_LICENSE_E2E_TYPE", "commercial");
    vi.stubEnv("AIG_LICENSE_E2E_RETURN_CERTIFICATE", "true");

    const response = await POST(makeRequest());
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.certificate).toBe(certificate);
    expect(body.deskPieType).toBe("commercial");

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(JSON.parse(init.body as string)).toEqual({
      installationId,
      licensee: "QueryPie E2E",
      type: "commercial",
      kind: "new",
    });
  });

  it("rejects a community request without an installation ID", async () => {
    const response = await POST(
      makeRequest({ ...validBody, installationId: "" }),
    );

    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("issues community licenses with five fixed seats regardless of requested seats", async () => {
    const response = await POST(makeRequest({ ...validBody, seats: "99" }));

    expect(response.status).toBe(200);

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(JSON.parse(init.body as string).seats).toBe(5);
  });

  it("accepts a Standard request without calling DeskPie", async () => {
    const response = await POST(
      makeRequest({
        ...validBody,
        licenseType: "standard",
        installationId: "",
        seats: "10",
      }),
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual({ success: true, status: "requested" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("allows an Enterprise pre-install request without an installation ID", async () => {
    const response = await POST(
      makeRequest({
        ...validBody,
        licenseType: "enterprise",
        installationId: "",
        seats: "100",
      }),
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual({ success: true, status: "requested" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns 503 when DeskPie is not configured", async () => {
    vi.stubEnv("DESKPIE_API_BASE_URL", "");
    vi.stubEnv("DESKPIE_API_KEY", "");

    const response = await POST(makeRequest());
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(body.success).toBe(false);
    expect(body.errorCode).toBe("DESKPIE_NOT_CONFIGURED");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns the DeskPie error code when issuance is refused", async () => {
    fetchMock.mockReset();
    fetchMock.mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: async () => ({ error: { code: "sales_policy" } }),
    } as Response);

    const response = await POST(makeRequest());
    const body = await response.json();

    expect(response.status).toBe(502);
    expect(body.success).toBe(false);
    expect(body.errorCode).toBe("sales_policy");
  });

  it("rejects a DeskPie response without a certificate", async () => {
    fetchMock.mockReset();
    fetchMock.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({ certificate: "" }),
    } as Response);

    const response = await POST(makeRequest());
    const body = await response.json();

    expect(response.status).toBe(502);
    expect(body.errorCode).toBe("INVALID_CERTIFICATE");
  });
});
