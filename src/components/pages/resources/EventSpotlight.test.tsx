import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ResourcesListClientPage from "./ResourcesListClientPage";

type MockItem = { title: string };
type MockSection = { description?: string; id: string; items: MockItem[]; title: string };

vi.mock("./ResourcesListPage", () => ({
  default: ({ filters, items, sections }: { filters: React.ReactNode; items: MockItem[]; sections?: MockSection[] }) => (
    <div>
      {filters}
      {sections ? sections.map((section) => (
        <section aria-label={section.title} key={section.id}>
          <h2>{section.title}</h2>
          {section.description ? <p>{section.description}</p> : null}
          <ul>{section.items.map((item) => <li key={item.title}>{item.title}</li>)}</ul>
        </section>
      )) : <ul aria-label="通常の一覧">{items.map((item) => <li key={item.title}>{item.title}</li>)}</ul>}
    </div>
  ),
}));
const end = "2027-01-20T13:45:00+09:00";
const event = { category: "イベント", href: "/ja/events/test", title: "Spotlight webinar", imageSrc: "/test.webp", eventEndsAt: end, eventFeatured: true };
const archive = { category: "イベント", href: "/ja/events/archive", title: "Archive webinar", imageSrc: "/archive.webp", eventArchive: true };
const props = { fallbackItems: [event, archive], locale: "ja" as const, selectedCategory: "events" as const, title: "イベント", visibleCategorySlugs: ["events" as const] };
beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date(Date.parse(end) - 1000)); });
afterEach(() => vi.useRealTimers());

describe("event spotlight", () => {
  it("shows the selected event once, then removes the entire section at the deadline and restores its normal card", () => {
    render(<ResourcesListClientPage {...props} />);
    expect(screen.getByRole("region", { name: "注目イベント" })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "開催予定のイベント" })).not.toBeInTheDocument();
    const archives = screen.getByRole("region", { name: "イベントアーカイブ" });
    expect(within(archives).getByText("過去に開催したイベントのアーカイブ動画をご視聴いただけます。")).toBeInTheDocument();
    expect(within(archives).getByRole("listitem")).toHaveTextContent(archive.title);
    act(() => vi.advanceTimersByTime(1001));
    expect(screen.queryByRole("region", { name: "注目イベント" })).not.toBeInTheDocument();
    expect(screen.queryByText("注目イベント")).not.toBeInTheDocument();
    expect(within(screen.getByRole("region", { name: "開催予定のイベント" })).getByRole("listitem")).toHaveTextContent(event.title);
  });
  it("can be turned off and on without altering the event publication", () => {
    const { rerender } = render(<ResourcesListClientPage {...props} fallbackItems={[{ ...event, eventFeatured: false }, archive]} />);
    expect(screen.queryByRole("region", { name: "注目イベント" })).not.toBeInTheDocument();
    expect(within(screen.getByRole("region", { name: "開催予定のイベント" })).getByRole("listitem")).toHaveTextContent(event.title);
    rerender(<ResourcesListClientPage {...props} />);
    expect(screen.getByRole("region", { name: "注目イベント" })).toBeInTheDocument();
    act(() => { vi.setSystemTime(new Date(Date.parse(end) + 1000)); fireEvent(window, new Event("focus")); });
    expect(screen.queryByRole("region", { name: "注目イベント" })).not.toBeInTheDocument();
  });
  it("does not create a spotlight on other resource categories or when no events are enabled", () => {
    render(<ResourcesListClientPage {...props} selectedCategory="all" />);
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
    expect(screen.getByRole("list", { name: "通常の一覧" })).toHaveTextContent(event.title);
    expect(screen.getByRole("list", { name: "通常の一覧" })).toHaveTextContent(archive.title);
  });
  it("groups event lists into upcoming events and the video archive, omitting empty sections", () => {
    const { rerender } = render(<ResourcesListClientPage {...props} fallbackItems={[{ ...event, eventFeatured: false }, archive]} />);
    const upcoming = screen.getByRole("region", { name: "開催予定のイベント" });
    expect(within(upcoming).getByRole("listitem")).toHaveTextContent(event.title);
    expect(within(upcoming).queryByText(archive.title)).not.toBeInTheDocument();
    const archives = screen.getByRole("region", { name: "イベントアーカイブ" });
    expect(within(archives).getByText("過去に開催したイベントのアーカイブ動画をご視聴いただけます。")).toBeInTheDocument();
    expect(within(archives).getByRole("listitem")).toHaveTextContent(archive.title);
    rerender(<ResourcesListClientPage {...props} fallbackItems={[archive]} />);
    expect(screen.queryByRole("region", { name: "開催予定のイベント" })).not.toBeInTheDocument();
    expect(screen.getByRole("region", { name: "イベントアーカイブ" })).toBeInTheDocument();
  });
  it("never promotes an event that is already in the archive", () => {
    render(<ResourcesListClientPage {...props} fallbackItems={[{ ...event, eventArchive: true }]} />);
    expect(screen.queryByRole("region", { name: "注目イベント" })).not.toBeInTheDocument();
    expect(within(screen.getByRole("region", { name: "イベントアーカイブ" })).getByRole("listitem")).toHaveTextContent(event.title);
  });
});
