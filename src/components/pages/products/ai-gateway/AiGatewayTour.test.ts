import { readFileSync } from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";
import { afterEach, describe, expect, it, vi } from "vitest";

const assetDirectory = path.resolve("public/assets/pages/solutions/ai-gateway");
const html = readFileSync(path.join(assetDirectory, "aig-intro.html"), "utf8");
const copy = readFileSync(path.join(assetDirectory, "aig-intro-copy.js"), "utf8");
const playerScript = html.match(/<script>([\s\S]*?)<\/script>/)![1];
const players: JSDOM[] = [];

function loadPlayer(touch: boolean) {
  const dom = new JSDOM(html, {
    url: "https://example.com/assets/pages/solutions/ai-gateway/aig-intro.html?lang=ko",
    runScripts: "outside-only",
    pretendToBeVisual: true,
  });
  players.push(dom);
  const { window } = dom;
  Object.defineProperty(window, "matchMedia", {
    value: (query: string) => ({ matches: touch && query === "(pointer: coarse)" }),
  });
  Object.defineProperty(window.Element.prototype, "getAnimations", { value: () => [] });
  Object.defineProperty(window.Element.prototype, "animate", { value: vi.fn() });
  vi.spyOn(window.HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  const animationFrame = vi.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
  window.eval(`${copy}\n${playerScript}`);
  return { document: window.document, animationFrame };
}

afterEach(() => {
  players.splice(0).forEach(player => player.window.close());
  vi.restoreAllMocks();
});

describe("AI Gateway 소개 플레이어", () => {
  it("장면 이동과 재방문 시 현재 장면만 렌더링하고 첫 장면으로 순환한다", () => {
    const { document } = loadPlayer(true);
    const firstCaption = document.querySelector("#capH")!.textContent;
    const firstScene = document.querySelector("#scenes > section");
    const next = document.querySelector<HTMLButtonElement>("#next")!;
    const visited = new Set();

    for (let index = 0; index < 10; index++) {
      expect(document.querySelectorAll("#scenes > section")).toHaveLength(1);
      visited.add(document.querySelector("#scenes > section")!.getAttribute("data-name"));
      expect(document.querySelector("#capH")!.textContent).toBeTruthy();
      expect(document.querySelectorAll('#progress [aria-current="step"]')).toHaveLength(1);
      next.click();
    }

    expect(visited.size).toBe(10);
    expect(firstScene!.isConnected).toBe(false);
    expect(document.querySelector("#capH")!.textContent).toBe(firstCaption);
    document.querySelector<HTMLButtonElement>("#prev")!.click();
    expect(document.querySelector("#progress button:last-child")!.getAttribute("aria-current")).toBe("step");
  });

  it("터치 기기에서는 2D 카메라를 사용하고 지속 프레임 루프를 시작하지 않는다", () => {
    const { document, animationFrame } = loadPlayer(true);
    const camera = document.querySelector<HTMLElement>(".set")!;

    expect(camera.style.transform).toContain("scale(");
    expect(camera.style.transform).not.toContain("rotate");
    expect(animationFrame).not.toHaveBeenCalled();
  });

  it("데스크톱에서는 3D 카메라와 프레임 루프를 유지한다", () => {
    const { document, animationFrame } = loadPlayer(false);

    expect(document.querySelector<HTMLElement>(".set")!.style.transform).toContain("rotateY(");
    expect(animationFrame).toHaveBeenCalledOnce();
  });
});
