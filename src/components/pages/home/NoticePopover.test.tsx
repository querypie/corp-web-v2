import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import NoticePopover from "./NoticePopover";
const end = "2027-01-20T13:45:00+09:00";
const item = { category: "イベント", href: "/ja/events/test", imageSrc: "/test.webp", isExternal: false, title: "Event notice", expiresAt: end };
beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date(Date.parse(end) - 1000)); vi.spyOn(document, "cookie", "get").mockReturnValue(""); });
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });
describe("home event notice expiry", () => {
  it("removes an open event notice exactly when the final session ends", () => {
    render(<NoticePopover items={[item]} locale="ja" />);
    expect(screen.getByText(item.title)).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1001));
    expect(screen.queryByLabelText("最新コンテンツのお知らせ")).not.toBeInTheDocument();
  });
  it("does not revive an expired event from cached page data", () => {
    vi.setSystemTime(new Date(Date.parse(end) + 1000));
    render(<NoticePopover items={[item]} locale="ja" />);
    expect(screen.queryByText(item.title)).not.toBeInTheDocument();
  });
  it("continues showing ordinary news after an event expires", () => {
    render(<NoticePopover items={[item, { ...item, href: "/ja/news/test", title: "News notice", expiresAt: undefined }]} locale="ja" />);
    act(() => vi.advanceTimersByTime(1001));
    expect(screen.queryByText(item.title)).not.toBeInTheDocument();
    expect(screen.getByText("News notice")).toBeInTheDocument();
  });
});
