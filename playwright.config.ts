import { defineConfig } from "@playwright/test";

const appPort = 3000;
const stubPort = 3100;
const baseURL = `http://127.0.0.1:${appPort}`;
const stubURL = `http://127.0.0.1:${stubPort}`;
const realDeskPieBaseUrl = process.env.E2E_DESKPIE_BASE_URL?.trim();
const useRealDeskPie = Boolean(realDeskPieBaseUrl);

if (useRealDeskPie && !process.env.DESKPIE_API_KEY) {
  throw new Error(
    "DESKPIE_API_KEY is required when E2E_DESKPIE_BASE_URL is set.",
  );
}

const nextEnv: Record<string, string> = {};

for (const [name, value] of Object.entries(process.env)) {
  if (typeof value === "string") nextEnv[name] = value;
}

nextEnv.DESKPIE_API_BASE_URL = realDeskPieBaseUrl ?? stubURL;
nextEnv.DESKPIE_API_KEY = process.env.DESKPIE_API_KEY ?? "e2e-test-key";
nextEnv.AIG_LICENSE_E2E_TYPE =
  process.env.AIG_LICENSE_E2E_TYPE ?? (useRealDeskPie ? "commercial" : "community");
nextEnv.AIG_LICENSE_E2E_RETURN_CERTIFICATE = "true";

const webServers = [
  ...(useRealDeskPie
    ? []
    : [
        {
          command: "node tests/e2e/deskpie-stub.mjs",
          url: `${stubURL}/health`,
          reuseExistingServer: false,
          timeout: 10_000,
        },
      ]),
  {
    command: "npm run dev",
    url: `${baseURL}/ko/ai-gateway/license`,
    reuseExistingServer: false,
    timeout: 120_000,
    env: nextEnv,
  },
];

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  workers: 1,
  timeout: 120_000,
  expect: { timeout: 15_000 },
  use: {
    baseURL,
    channel: "chrome",
    actionTimeout: 15_000,
    navigationTimeout: 60_000,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  webServer: webServers,
});
