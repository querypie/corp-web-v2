import { describe, expect, it, vi } from "vitest";
import { generateMetadata } from "./page";

vi.mock("next/headers", () => ({
  headers: async () => new Headers({ host: "stage.querypie.com", "x-forwarded-proto": "https" }),
}));

describe("모의 해킹 서비스 metadata", () => {
  it.each([
    ["ko", "AI 모의 해킹 서비스"],
    ["en", "AI Penetration Testing Service"],
    ["ja", "AI ペネトレーション・ループ"],
  ] as const)("%s 페이지·OG·Twitter와 공유 이미지에 새 서비스명을 사용한다", async (locale, name) => {
    const metadata = await generateMetadata({ params: Promise.resolve({ locale }) });

    expect(metadata.title).toBe(`${name} | QueryPie AI`);
    expect(metadata.description).toContain(name);
    expect(metadata.alternates?.canonical).toContain("/penetration-testing");
    expect(metadata.openGraph).toMatchObject({ title: name, description: metadata.description });
    expect(metadata.twitter).toMatchObject({ title: name, description: metadata.description });

    const images = metadata.openGraph?.images as Array<{ url: string; alt: string }>;
    expect(images).toHaveLength(1);
    expect(images[0].alt).toBe(name);
    const imageUrl = new URL(images[0].url, "https://stage.querypie.com");
    expect(imageUrl.pathname).toBe("/api/og");
    expect(imageUrl.searchParams.get("locale")).toBe(locale);
    expect(imageUrl.searchParams.get("title")).toBe(name);
    expect(imageUrl.searchParams.get("description")).toBe(metadata.description);
    expect(metadata.twitter?.images).toEqual([images[0].url]);
  });
});
