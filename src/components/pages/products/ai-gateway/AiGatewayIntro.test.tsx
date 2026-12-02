// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import type { Locale } from "@/constants/i18n";
import { aiGatewayIntroCopy } from "@/copy/aiGatewayLocalized";
import AiGatewayIntro from "./AiGatewayIntro";

function renderIntro(locale: Locale) {
  const copy = aiGatewayIntroCopy[locale];
  const { container } = render(<AiGatewayIntro copy={copy} locale={locale} />);
  const dialog = container.querySelector("dialog")!;
  dialog.showModal = () => dialog.setAttribute("open", "");
  dialog.close = () => {
    dialog.removeAttribute("open");
    dialog.dispatchEvent(new Event("close"));
  };
  return copy;
}

describe("AI Gateway 소개 모달", () => {
  afterEach(cleanup);

  it.each(["ko", "en", "ja"] as const)("%s 사용자가 모달을 열 때만 해당 언어의 자료를 불러온다", locale => {
    const copy = renderIntro(locale);

    expect(screen.queryByTitle(copy.title)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: copy.action }));

    expect(screen.getByRole("dialog", { name: copy.title })).toBeVisible();
    const player = screen.getByTitle(copy.title);
    expect(new URL(player.getAttribute("src")!, location.href).searchParams.get("lang")).toBe(locale);
    expect(player).toHaveAttribute("sandbox", "allow-scripts");

    fireEvent.click(screen.getByRole("button", { name: copy.close }));
    expect(player).not.toBeInTheDocument();
  });

  it("자료 프레임이 아닌 곳에서 온 닫기 요청을 무시한다", () => {
    const copy = renderIntro("ko");
    fireEvent.click(screen.getByRole("button", { name: copy.action }));

    window.dispatchEvent(new MessageEvent("message", { origin: "null", data: "aig-intro:dismiss" }));

    expect(screen.getByRole("dialog", { name: copy.title })).toBeVisible();
  });
});
