import { mkdirSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

const stubURL = "http://127.0.0.1:3100";
const useRealDeskPie = Boolean(process.env.E2E_DESKPIE_BASE_URL?.trim());
const installationId = "123e4567-e89b-12d3-a456-426614174000";

async function dismissCookieBanner(page: Page) {
  await page
    .getByRole("button", { name: "동의합니다" })
    .click({ timeout: 1_000 })
    .catch(() => undefined);
}

async function fillContactFields(page: Page) {
  await page.getByLabel("성", { exact: true }).fill("홍");
  await page.getByLabel("이름", { exact: true }).fill("길동");
  await page.getByLabel("이메일", { exact: true }).fill("gildong@example.com");
  await page.getByLabel("회사명", { exact: true }).fill("QueryPie E2E");
  await page.getByLabel("직책", { exact: true }).fill("Engineer");
}

test.describe("AI Gateway license request", () => {
  test.beforeEach(async ({ page, request }) => {
    if (!useRealDeskPie) {
      await request.post(`${stubURL}/reset`);
    }

    await page.context().addCookies([
      {
        name: "querypie_language_banner_dismissed",
        value: "1",
        url: "http://127.0.0.1:3000",
      },
    ]);
    await page.goto("/ko/ai-gateway/license");
    await dismissCookieBanner(page);
  });

  test("community issues a certificate through DeskPie", async ({
    page,
    request,
  }) => {
    await page
      .getByRole("combobox", { name: "라이선스 유형" })
      .selectOption("community");
    await fillContactFields(page);
    await page.getByLabel("설치 ID", { exact: true }).fill(installationId);
    await page.getByRole("spinbutton", { name: "좌석 수" }).fill("5");

    const responsePromise = page.waitForResponse(
      (response) =>
        response.url().endsWith("/api/ai-gateway-license") &&
        response.request().method() === "POST",
    );

    await page.getByRole("button", { name: "신청하기" }).click();

    const response = await responsePromise;
    const responseBody = await response.text();

    expect(response.status(), responseBody).toBe(200);

    const body = JSON.parse(responseBody) as {
      certificate?: string;
      certificateFingerprint?: string;
      deskPieType?: string;
      status?: string;
      success?: boolean;
    };

    expect(body.success).toBe(true);
    expect(body.status).toBe("issued");
    expect(body.certificateFingerprint).toMatch(/^[0-9a-f]{64}$/);
    expect(body.deskPieType).toBe(useRealDeskPie ? "commercial" : "community");

    if (useRealDeskPie) {
      expect(body.certificate).toContain("-----BEGIN CERTIFICATE-----");
      console.log(
        `[deskpie-dev] certificate sha256: ${body.certificateFingerprint}`,
      );
    }

    await expect(
      page.getByRole("heading", { name: "신청이 접수되었습니다." }),
    ).toBeVisible();
    await expect(
      page.getByText(/입력하신 이메일로 전송되었습니다/),
    ).toBeVisible();

    mkdirSync("test-results", { recursive: true });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: "test-results/ai-gateway-license-community-success-ko.png",
    });

    if (!useRealDeskPie) {
      const stubResponse = await request.get(`${stubURL}/requests`);
      const stubBody = (await stubResponse.json()) as {
        requests: Array<{ body: Record<string, unknown> }>;
      };

      expect(stubBody.requests).toHaveLength(1);
      expect(stubBody.requests[0].body).toEqual({
        installationId,
        licensee: "QueryPie E2E",
        type: "community",
        kind: "new",
        seats: 5,
      });
    }
  });

  test("standard and enterprise guide to Contact us instead of the license form", async ({
    page,
    request,
  }) => {
    await page
      .getByRole("combobox", { name: "라이선스 유형" })
      .selectOption("standard");

    await expect(
      page.getByRole("heading", { name: "스탠다드·엔터프라이즈 라이선스" }),
    ).toBeVisible();
    await expect(
      page.locator("form").getByRole("link", { name: "문의하기" }),
    ).toHaveAttribute("href", "/ko/contact-us?inquiry=pricing&product=aig");
    await expect(page.getByLabel("설치 ID", { exact: true })).toHaveCount(0);
    await expect(page.getByLabel("성", { exact: true })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "신청하기" })).toHaveCount(0);

    await page
      .getByRole("combobox", { name: "라이선스 유형" })
      .selectOption("enterprise");

    await expect(
      page.getByRole("heading", { name: "스탠다드·엔터프라이즈 라이선스" }),
    ).toBeVisible();
    await expect(page.getByText("유연한 사용자 수")).toBeVisible();

    await page.locator("form").getByRole("link", { name: "문의하기" }).click();

    await expect(page).toHaveURL(
      /\/ko\/contact-us\?inquiry=pricing&product=aig$/,
    );
    await expect(
      page.getByRole("checkbox", { name: "AI 게이트웨이 QueryPie AIG" }),
    ).toBeChecked();

    if (!useRealDeskPie) {
      const stubResponse = await request.get(`${stubURL}/requests`);
      const stubBody = (await stubResponse.json()) as {
        requests: Array<{ body: Record<string, unknown> }>;
      };

      expect(stubBody.requests).toHaveLength(0);
    }
  });
});
