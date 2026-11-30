import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { getAnniversaryHistory } from "@/copy/anniversaryHistory";
import { groupMilestones } from "./archive";

describe("10주년 연혁", () => {
  it.each(["ko", "en", "ja"] as const)("%s에서 FDE 공통 현장 사진과 나머지 항목의 언어별 이미지를 제공한다", (locale) => {
    const history = getAnniversaryHistory(locale, new Map([
      ["lingo-launch", { src: "/news/unlocalized.webp", alt: "공통 뉴스 이미지" }],
    ])).flatMap(({ milestones }) => milestones);
    const images = [
      ["실시간 통역 서비스 Lingo 공개", "lingo", "/news/lingo-og.webp", "en"],
      ["문서 기반 AI 어시스턴트 NotePie 공개", "notepie", "/news/notepie-og.webp", "en"],
      ["ACP AI Pack 출시", "acp-ai-pack", "/news/ai-pack-en.webp", "en"],
      ["데스크톱 AI 에이전트 'Aru' 출시", "aru", "/news/aru-launch/thumbnail.png", "ja"],
      ["자체 개발 LLM 'QLM' 출시", "qlm", "/assets/pages/anniversary/localized/qlm-en.webp", "en"],
    ];
    const fde = history.find((entry) => entry.id === "일본에서 FDE 기반 AI 전환 지원 확대");
    expect(fde?.photo?.src).toBe("/assets/pages/anniversary/japan-fde-team.webp");
    expect(existsSync(resolve("public/assets/pages/anniversary/japan-fde-team.webp"))).toBe(true);
    expect(fde?.photo).toMatchObject({ width: 1600, height: 1200 });
    expect(fde?.photo?.alt).toBeTruthy();
    for (const [id, name, original, originalLocale] of images) {
      const photo = history.find((entry) => entry.id === id)?.photo;
      const expected = locale === originalLocale ? original : `/assets/pages/anniversary/localized/${name}-${locale}.webp`;
      expect(photo?.src).toBe(expected);
      expect(existsSync(resolve("public", expected.slice(1)))).toBe(true);
      expect(photo?.alt).toBeTruthy();
      if (locale !== "ko") expect(photo?.alt).not.toMatch(/[가-힣]/);
      if (locale === "en") expect(photo?.alt).not.toMatch(/[\u3040-\u30ff]/);
    }
  });

  it("세 언어에서 같은 연도와 사건 순서를 유지하고 제목과 설명을 번역한다", () => {
    const original = getAnniversaryHistory("ko");
    const korean = original.flatMap(({ milestones }) => milestones);

    for (const locale of ["en", "ja"] as const) {
      const translated = getAnniversaryHistory(locale);
      expect(translated.map(({ year }) => year)).toEqual(original.map(({ year }) => year));
      const entries = translated.flatMap(({ milestones }) => milestones);
      expect(entries.map(({ id }) => id)).toEqual(korean.map(({ id }) => id));
      for (const [index, entry] of entries.entries()) {
        expect(entry.title).not.toBe(korean[index].title);
        expect(entry.body).not.toBe(korean[index].body);
      }
    }
  });
  it("같은 해의 기록은 한 곳에 모으고 기록 없는 해는 만들지 않는다", () => {
    const archive = groupMilestones([
      { year: 2025, id: "a" },
      { year: 2022, id: "b" },
      { year: 2025, id: "c" },
    ]);

    expect(
      archive.map(({ year, milestones }) => [
        year,
        milestones.map(({ id }) => id),
      ]),
    ).toEqual([
      [2022, ["b"]],
      [2025, ["a", "c"]],
    ]);
    expect(groupMilestones([])).toEqual([]);
  });

  it("연도 사이에서도 사진 유무와 관계없이 전체 기록이 교차 정렬된다", () => {
    const first = { year: 2022, id: "first", image: "/first.jpg" };
    const middle = { year: 2025, id: "middle" };
    const last = { year: 2025, id: "last", image: "/last.jpg" };
    const placements = (entries: Array<typeof first | typeof middle>) => groupMilestones(entries)
      .flatMap(({ milestones }) => milestones)
      .map(({ id, align }) => [id, align]);

    expect(placements([first, middle, last])).toEqual([
      ["first", "left"], ["middle", "right"], ["last", "left"],
    ]);
    expect(placements([first, last])).toEqual([
      ["first", "left"], ["last", "right"],
    ]);
  });
});
