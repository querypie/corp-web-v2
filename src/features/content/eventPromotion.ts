import type { ManagedContentEntry } from "./data";

export function getEventEndTime(value: unknown): number | null {
  if (typeof value !== "string" || !/(?:Z|[+-]\d{2}:\d{2})$/.test(value)) return null;
  const time = Date.parse(value);
  return Number.isFinite(time) ? time : null;
}

export function isEventPromotionActive(eventEndsAt: unknown, now: number | null) {
  const end = getEventEndTime(eventEndsAt);
  return now !== null && end !== null && now < end;
}

export function canShowInHomeNotice(
  item: Pick<ManagedContentEntry, "categorySlug" | "eventArchive" | "eventEndsAt">,
  now: number,
) {
  return item.categorySlug !== "events" || (
    item.eventArchive !== true && isEventPromotionActive(item.eventEndsAt, now)
  );
}

export function validateEventPromotion(item: Pick<ManagedContentEntry, "categorySlug" | "eventEndsAt" | "eventArchive" | "eventFeatured">) {
  if (item.categorySlug !== "events") return null;
  if (item.eventEndsAt !== undefined && item.eventEndsAt !== "" && getEventEndTime(item.eventEndsAt) === null) {
    return "Event end time must be a valid ISO date/time with a timezone.";
  }
  if (item.eventArchive !== undefined && typeof item.eventArchive !== "boolean") return "Event archive flag must be on or off.";
  if (item.eventFeatured !== undefined && typeof item.eventFeatured !== "boolean") return "Event spotlight must be on or off.";
  if (item.eventArchive === true && item.eventFeatured === true) return "Turn off the event spotlight for an archived event.";
  if (item.eventFeatured === true && getEventEndTime(item.eventEndsAt) === null) return "Set the final session end time before enabling the event spotlight.";
  return null;
}

export function eventEndToJstInput(value: string | undefined) {
  const end = getEventEndTime(value);
  return end === null ? "" : new Date(end + 9 * 60 * 60 * 1000).toISOString().slice(0, 16);
}

export function eventEndFromJstInput(value: string) {
  return value ? `${value}:00+09:00` : undefined;
}
