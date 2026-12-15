import { describe, expect, it } from "vitest";
import { pricingProductsByLocale } from ".";

describe("pricingProductsByLocale", () => {
  it.each(["en", "ko", "ja"] as const)("contains one comparison value per current plan in %s", (locale) => {
    for (const [productKey, product] of Object.entries(pricingProductsByLocale[locale])) {
      expect(product.productKey).toBe(productKey);
      expect(product.locale).toBe(locale);
      expect(product.cards).toHaveLength(product.plans.length);
      for (const group of product.comparisonGroups) {
        for (const row of group.rows) {
          expect(row.values, `${product.tabLabel}: ${row.label}`).toHaveLength(product.plans.length);
        }
      }
    }

    const aip = pricingProductsByLocale[locale].aip;
    expect(aip.cards.map((card) => card.name)).toEqual(aip.plans);
    expect(aip.plans).toEqual(["Business", "Enterprise"]);
    expect(JSON.stringify(aip)).not.toMatch(/\$20(?:\/| per)/);
    expect(aip.comparisonGroups[0].rows[0].values[0].value).toContain("$650/");
    expect(JSON.stringify(aip)).not.toMatch(/Community|Standard|\$50\//);

    const acp = pricingProductsByLocale[locale].acp;
    expect(acp.cards).toHaveLength(3);
    expect(acp.comparisonGroups).toEqual([]);
    expect(JSON.stringify(acp)).not.toMatch(/\$650|20,000|\$(?:29|590)\//);

    const aig = pricingProductsByLocale[locale].aig;
    expect(aig.cards.map((card) => card.name)).toEqual(aig.plans);
    expect(aig.plans).toHaveLength(3);
    expect(aig.comparisonGroups).toEqual([]);
    expect(aig.cards[0].href).toContain("pr-1606.ai-gateway-docs.dev.querypie.io");
    expect(aig.cards[0].href).toContain("/self-hosted/");
    expect(aig.cards.slice(1).every((card) => card.href === "/contact-us")).toBe(true);
  });

  it("describes the AIG community limits and starting seats", () => {
    const aig = pricingProductsByLocale.ko.aig;
    const community = aig.cards[0];

    expect(community.priceLabel).toBe("무료");
    expect(community.billingLabel).toBe("최대 5명 사용자");
    expect(community.features).toContain("MCP 서버 최대 20개");
    expect(JSON.stringify(community.features)).toContain("OpenAI 호환 커스텀");
    expect(aig.cards[1].billingLabel).toBe("최소 10명 사용자");
    expect(aig.cards[2].billingLabel).toBe("유연한 사용자 수");
  });
});
