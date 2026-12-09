import type { Locale } from "@/constants/i18n";
import { acpPricingEn } from "./acp/acp-plans.en";
import { acpPricingJa } from "./acp/acp-plans.ja";
import { acpPricingKo } from "./acp/acp-plans.ko";
import { aigPricingEn } from "./aig/aig-plans.en";
import { aigPricingJa } from "./aig/aig-plans.ja";
import { aigPricingKo } from "./aig/aig-plans.ko";
import { aipPricingEn } from "./aip/aip-plans.en";
import { aipPricingJa } from "./aip/aip-plans.ja";
import { aipPricingKo } from "./aip/aip-plans.ko";
import type { PricingProducts } from "./types";

export const pricingProductsByLocale: Record<Locale, PricingProducts> = {
  en: { aip: aipPricingEn, acp: acpPricingEn, aig: aigPricingEn },
  ko: { aip: aipPricingKo, acp: acpPricingKo, aig: aigPricingKo },
  ja: { aip: aipPricingJa, acp: acpPricingJa, aig: aigPricingJa },
};

export type { ComparisonGroup, ComparisonValue, PlanCard, PlanFeature, PricingProduct, PricingProductKey } from "./types";
