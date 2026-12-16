import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ResourcesListClientPage from "./ResourcesListClientPage";

vi.mock("./ResourcesListPage", () => ({ default: ({ filters, items }: { filters: React.ReactNode; items: Array<{ title: string }> }) => <div>{filters}<ul aria-label="通常の一覧">{items.map(item => <li key={item.title}>{item.title}</li>)}</ul></div> }));
const end = "2027-01-20T13:45:00+09:00";
const event = { category: "イベント", href: "/ja/events/test", title: "Spotlight webinar", imageSrc: "/test.webp", eventEndsAt: end, eventFeatured: true };
const props = { fallbackItems: [event], locale: "ja" as const, selectedCategory: "events" as const, title: "イベント", visibleCategorySlugs: ["events" as const] };
beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date(Date.parse(end) - 1000)); });
afterEach(() => vi.useRealTimers());

describe("event spotlight", () => {
  it("shows the selected event once, then removes the entire section at the deadline and restores its normal card", () => {
    render(<ResourcesListClientPage {...props} />);
    expect(screen.getByRole("region", { name: "注目イベント" })).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "通常の一覧" })).toBeEmptyDOMElement();
    act(() => vi.advanceTimersByTime(1001));
    expect(screen.queryByRole("region", { name: "注目イベント" })).not.toBeInTheDocument();
    expect(screen.queryByText("注目イベント")).not.toBeInTheDocument();
    expect(screen.getByRole("listitem")).toHaveTextContent(event.title);
  });
  it("can be turned off and on without altering the event publication", () => {
    const { rerender } = render(<ResourcesListClientPage {...props} fallbackItems={[{ ...event, eventFeatured: false }]} />);
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
    expect(screen.getByRole("listitem")).toHaveTextContent(event.title);
    rerender(<ResourcesListClientPage {...props} />);
    expect(screen.getByRole("region", { name: "注目イベント" })).toBeInTheDocument();
    act(() => { vi.setSystemTime(new Date(Date.parse(end) + 1000)); fireEvent(window, new Event("focus")); });
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
  });
  it("does not create a spotlight on other resource categories or when no events are enabled", () => {
    render(<ResourcesListClientPage {...props} selectedCategory="all" />);
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
    expect(screen.getByRole("listitem")).toHaveTextContent(event.title);
  });
});
