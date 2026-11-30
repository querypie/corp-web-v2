import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

// Keep original artwork; replace only the explanatory text for anniversary images.
const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "public/assets/pages/anniversary/localized");
await mkdir(output, { recursive: true });
const fontFiles = {
  ko: "Pretendard-Regular.ttf",
  ja: "PretendardJP-Regular.ttf",
  en: "MonaSans-Regular.ttf",
};
const escape = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

async function localizedImage(name, source, locale, erase, labels) {
  const input = resolve(root, "public", source);
  const overlays = [];
  for (const { left, top, width, height } of erase) {
    // Interpolate clean rows above and below the lettering to preserve gradients.
    const upper = await sharp(input).extract({ left, top, width, height: 1 }).removeAlpha().raw().toBuffer();
    const lower = await sharp(input).extract({ left, top: top + height - 1, width, height: 1 }).removeAlpha().raw().toBuffer();
    const pixels = Buffer.alloc(width * height * 3);
    for (let y = 0; y < height; y++) {
      const blend = y / (height - 1);
      for (let x = 0; x < width * 3; x++) pixels[y * width * 3 + x] = Math.round(upper[x] * (1 - blend) + lower[x] * blend);
    }
    const patch = await sharp(pixels, { raw: { width, height, channels: 3 } }).png().toBuffer();
    overlays.push({ input: patch, left, top });
  }
  for (const { text, x, top, size, maxWidth, bold = false, color = "#000000", center = false } of labels) {
    const rendered = await sharp({ text: {
      text: `<span foreground="${color}"${bold ? ' weight="bold"' : ""}>${escape(text)}</span>`,
      font: `${locale === "ja" ? "Pretendard JP" : locale === "ko" ? "Pretendard" : "Mona Sans"} ${size}`,
      fontfile: resolve(root, "public/assets/fonts/og", fontFiles[locale]),
      rgba: true,
    } }).png().toBuffer({ resolveWithObject: true });
    if (rendered.info.width > maxWidth) throw new Error(`${name}/${locale}: text exceeds available width: ${text}`);
    overlays.push({ input: rendered.data, left: Math.round(center ? x - rendered.info.width / 2 : x), top });
  }
  await sharp(input).composite(overlays).webp({ quality: 92 }).toFile(resolve(output, `${name}-${locale}.webp`));
}

for (const [name, source, copy] of [
  ["lingo", "news/lingo-og.webp", {
    ko: ["회의의 언어 장벽을 실시간으로 허물다", "AI 음성 기록, 실시간 번역, AI 회의록을 하나의 워크스페이스에서."],
    ja: ["会議の言語の壁をリアルタイムで解消", "AI文字起こし、リアルタイム翻訳、AI議事録を一つのワークスペースで。"],
  }],
  ["notepie", "news/notepie-og.webp", {
    ko: ["자료가 많아져도, 업무는 매끄럽게", "질문, 요약, 슬라이드, 팟캐스트를 하나의 흐름으로"],
    ja: ["資料が増えても、業務はスムーズに", "質問、要約、スライド、ポッドキャストを一つの流れで"],
  }],
]) {
  for (const [locale, [headline, body]] of Object.entries(copy)) {
    await localizedImage(name, source, locale,
      [{ left: 0, top: 435, width: 1280, height: 140 }],
      [
        { text: headline, x: 640, top: 462, size: 43, maxWidth: 1150, bold: true, center: true },
        { text: body, x: 640, top: 536, size: 28, maxWidth: 1150, center: true },
      ]);
  }
}

for (const [locale, lines] of Object.entries({
  ko: ["지난달 매출이 가장 높은", "상위 5개 제품을 보여 주세요."],
  ja: ["先月の売上が最も高い", "上位5件の商品を表示して。"],
})) {
  await localizedImage("acp-ai-pack", "news/ai-pack-en.webp", locale,
    [{ left: 150, top: 266, width: 340, height: 78 }],
    lines.map((text, index) => ({ text, x: 153, top: 276 + 35 * index, size: 22, maxWidth: 330, color: "#171923" })));
}

for (const [locale, lines] of Object.entries({
  ko: ["기업을 위한 에이전틱 AI 플랫폼", "FDE와 함께하는 AI 전환"],
  ja: ["企業向けエージェンティックAIプラットフォーム", "FDEが支えるAIトランスフォーメーション"],
})) {
  await localizedImage("fde-japan", "news/news-fde.webp", locale,
    [{ left: 325, top: 351, width: 680, height: 85 }],
    [
      { text: lines[0], x: 330, top: 361, size: 24, maxWidth: 680, bold: true },
      { text: lines[1], x: 330, top: 402, size: 21, maxWidth: 680 },
    ]);
}

for (const [locale, lines] of Object.entries({
  ko: ["데스크톱에서, 언제나 AI와 함께.", "도구와 스킬을 하나의 워크스페이스에.", "프로젝트", "MCP · 스킬", "AI 모델"],
  en: ["AI on your desktop, always by your side.", "Tools and skills in one workspace.", "Projects", "MCP · Skills", "AI Models"],
})) {
  await localizedImage("aru", "news/aru-launch/thumbnail.png", locale,
    [
      { left: 65, top: 385, width: 640, height: 91 },
      { left: 90, top: 528, width: 122, height: 26 },
      { left: 252, top: 528, width: 131, height: 26 },
      { left: 412, top: 528, width: 104, height: 26 },
    ],
    [
      { text: lines[0], x: 75, top: 398, size: 27, maxWidth: 625, color: "#626963" },
      { text: lines[1], x: 75, top: 443, size: 27, maxWidth: 625, color: "#626963" },
      ...lines.slice(2).map((text, index) => ({ text, x: [149, 317, 467][index], top: 532, size: 20, maxWidth: [130, 140, 108][index], center: true, color: "#626963" })),
    ]);
}
