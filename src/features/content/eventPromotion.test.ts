import { describe, expect, it } from "vitest";
import { canShowInHomeNotice, eventEndFromJstInput, eventEndToJstInput, isEventPromotionActive, validateEventPromotion } from "./eventPromotion";

describe("event promotion deadlines", () => {
  const end = "2027-01-20T13:45:00+09:00";
  const instant = Date.parse(end);
  it("keeps a multi-session event active through the last session only", () => {
    expect(isEventPromotionActive(end, Date.parse("2026-12-23T00:00:00+09:00"))).toBe(true);
    expect(isEventPromotionActive(end, instant - 1)).toBe(true);
    expect(isEventPromotionActive(end, instant)).toBe(false);
    expect(isEventPromotionActive(end, instant + 1)).toBe(false);
    expect(isEventPromotionActive(end, null)).toBe(false);
  });
  it.each([undefined, "", "invalid", "2027-01-20T13:45:00"])("does not promote missing or ambiguous dates: %s", (value) => {
    expect(isEventPromotionActive(value, instant - 1000)).toBe(false);
  });
  it("excludes expired/unscheduled events from popovers but retains ordinary news", () => {
    expect(canShowInHomeNotice({ categorySlug: "events", eventEndsAt: end }, instant)).toBe(false);
    expect(canShowInHomeNotice({ categorySlug: "events" }, instant)).toBe(false);
    expect(canShowInHomeNotice({ categorySlug: "events", eventEndsAt: end }, instant - 1)).toBe(true);
    expect(canShowInHomeNotice({ categorySlug: "events", eventEndsAt: end, eventArchive: true }, instant - 1)).toBe(false);
    expect(canShowInHomeNotice({ categorySlug: "news" }, instant)).toBe(true);
  });
  it("requires a timezone-aware deadline to turn on the spotlight", () => {
    expect(validateEventPromotion({ categorySlug: "events", eventFeatured: true })).toBeTruthy();
    expect(validateEventPromotion({ categorySlug: "events", eventFeatured: false })).toBeNull();
    expect(validateEventPromotion({ categorySlug: "events", eventFeatured: true, eventEndsAt: end })).toBeNull();
  });
  it("keeps archived events out of the spotlight", () => {
    expect(validateEventPromotion({ categorySlug: "events", eventArchive: true })).toBeNull();
    expect(validateEventPromotion({ categorySlug: "events", eventArchive: true, eventFeatured: false })).toBeNull();
    expect(validateEventPromotion({ categorySlug: "events", eventArchive: true, eventFeatured: true, eventEndsAt: end })).toBeTruthy();
  });
  it("edits Japan time regardless of the browser timezone", () => {
    expect(eventEndToJstInput("2027-01-20T04:45:00Z")).toBe("2027-01-20T13:45");
    expect(eventEndFromJstInput("2027-01-20T13:45")).toBe(end);
    expect(eventEndFromJstInput("")).toBeUndefined();
  });
});
