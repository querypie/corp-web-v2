import type { Locale } from "@/constants/i18n";
import { groupMilestones } from "@/features/anniversary/archive";
import { anniversaryProductPhotos } from "./anniversaryImages";
import { anniversaryHistoryLocales, aiddPhotoAlt, dataGovernancePhotoAlt, fdePhotoAlt, ismsPhotoAlt, iso42001PhotoAlt, kacPhotoAlt, kakaoPhotoAlt, koditPhotoAlt, lgPhotoAlt, oktaPhotoAlt, procurementPhotoAlt, sacPhotoAlt, softwareCeoPhotoAlt, superGapPhotoAlt, vodafonePhotoAlt, wacPhotoAlt, yCombinatorPhotoAlt } from "./anniversaryHistoryLocales";

const company = "https://www.querypie.com/ko/about-us";
const news = "https://www.querypie.com/ko/news/";
const seed = "https://www.newswire.co.kr/newsRead.php?no=936380";
const datanet = "https://www.datanet.co.kr/news/articleView.html?idxno=";
const japanNews = "https://www.querypie.com/ja/news/";

// Keep the date only as precise as the public record.
function event<Title extends string>(date: string, category: string, title: Title, body: string,
  source: string, href?: string, options?: {
    newsPhotoAlt?: Partial<Record<Locale, string>>;
    photo?: { src: string; srcByLocale?: Record<Locale, string>; alt: Record<Locale, string>; credit: string; width: number; height: number };
    plainTitleNames?: readonly string[];
  }) {
  return { date, year: Number(date.slice(0, 4)), category, title, body, source, href, ...options };
}

const milestones = [
  event("2016", "설립", "QueryPie 설립", "오늘의 쿼리파이로 이어지는 첫 법인, 쿼리파이가 문을 열었습니다.", "쿼리파이 공식 연혁", company),
  event("2018", "투자", "카카오인베스트먼트 투자 유치", "카카오인베스트먼트의 투자를 유치하고, 개발자를 위한 SQL 클라이언트 개발을 시작했습니다.", "쿼리파이 공식 연혁", company, {
    photo: {
      src: "/assets/pages/anniversary/kakao-investment.webp",
      width: 772,
      height: 342,
      alt: kakaoPhotoAlt,
      credit: "kakao investment",
    },
  }),
  event("2019", "제품 출시", "QueryPie SQL Client 출시", "개발자가 데이터베이스에 접속해 쿼리를 작성하고 실행하는 도구를 선보였습니다.", "쿼리파이 공식 연혁", company),
  event("2019", "수상", "LG Startup Competition 수상", "첫 제품을 출시한 해, LG Startup Competition에서 수상했습니다.", "쿼리파이 공식 연혁", company, {
    photo: {
      src: "/assets/pages/anniversary/lg-startup-tech-fair.webp",
      width: 1200,
      height: 743,
      alt: lgPhotoAlt,
      credit: "LG",
    },
  }),
  event("2020", "투자", "Y Combinator W20 선정", "미국 스타트업 액셀러레이터 Y Combinator의 투자를 받았습니다. 같은 해 제품의 초점을 SQL 개발 도구에서 기업의 데이터 보호로 옮겼습니다.", "쿼리파이 공식 연혁", company, {
    photo: {
      src: "/assets/pages/anniversary/ycombinator-logo.webp",
      width: 743,
      height: 265,
      alt: yCombinatorPhotoAlt,
      credit: "Y Combinator",
    },
  }),
  event("2020-06", "제품 출시", "데이터 거버넌스 솔루션 출시", "기업이 데이터 접근 권한과 사용 이력을 관리할 수 있도록 QueryPie를 출시했습니다. 야놀자와 카카오페이 등이 초기 고객이 됐습니다.", "뉴스와이어 · 회사 보도자료", seed, {
    plainTitleNames: ["データガバナンス"],
    photo: {
      src: "/assets/pages/anniversary/data-governance-dac.webp",
      width: 1200,
      height: 675,
      alt: dataGovernancePhotoAlt,
      credit: "QueryPie",
    },
  }),
  event("2021-07", "파트너십", "Okta Integration Network 합류", "Okta의 계정 인증과 QueryPie의 데이터 접근 제어를 연결하는 파트너가 됐습니다.", "CIO Applications", "https://robotic-process-automation.cioapplications.com/news/querypie-becomes-okta-integration-network-partner-in-korea-nid-8103.html", {
    photo: {
      src: "/assets/pages/anniversary/okta-integration.webp",
      width: 1280,
      height: 688,
      alt: oktaPhotoAlt,
      credit: "QueryPie",
    },
  }),
  event("2021-12", "투자", "1,775만 달러 시드 투자 유치", "에이티넘인베스트먼트와 뮤렉스파트너스가 공동으로 주도한 투자 라운드에서 약 210억 원을 유치했습니다.", "뉴스와이어 · 회사 보도자료", seed, {
    newsPhotoAlt: { ja: "QueryPieによる1,775万ドルのシード資金調達を伝える画像" },
  }),
  event("2022-10", "선정", "신용보증기금 혁신아이콘 선정", "신용보증기금이 성장 가능성이 높은 스타트업을 지원하는 혁신아이콘 프로그램에 선정됐습니다.", "KoreaTechDesk", "https://koreatechdesk.com/korea-credit-guarantee-fund-backs-4-startups-with-a-13-million-credit-guarantee-to-become-unicorns", {
    photo: {
      src: "/assets/pages/anniversary/kodit-innovation-icon.webp",
      width: 960,
      height: 373,
      alt: koditPhotoAlt,
      credit: "신용보증기금",
    },
  }),
  event("2023-08", "제품 출시", "DAC에 이어 서버 접근 제어 제품 SAC 출시", "데이터베이스 접속을 관리하는 DAC에 이어, 서버 접속 권한을 관리하고 작업 이력을 기록하는 SAC를 출시했습니다.", "데이터넷", datanet + "185851", {
    plainTitleNames: ["アクセス制御"],
    photo: {
      src: "/assets/pages/anniversary/sac-architecture.webp",
      width: 1200,
      height: 675,
      alt: sacPhotoAlt,
      credit: "QueryPie",
    },
  }),
  event("2024", "투자", "Salesforce Ventures·Z Venture Capital 투자 유치", "두 투자사가 전략적 투자자로 합류했습니다. 쿼리파이는 일본 현지 파트너와 함께 사업을 넓혀 갔습니다.", "쿼리파이 공식 연혁", company),
  event("2024-05", "선정", "초격차 스타트업 1000+ 선정", "중소벤처기업부가 첨단 기술 스타트업을 육성하는 사업에 사이버보안 기업으로 선정됐습니다.", "데이터넷", datanet + "193658", {
    photo: {
      src: "/assets/pages/anniversary/super-gap-1000-crop.webp",
      width: 640,
      height: 360,
      alt: superGapPhotoAlt,
      credit: "중소벤처기업부",
    },
  }),
  event("2024", "시장 진출", "일본 법인 QueryPie Japan 출범", "일본 고객과 파트너를 현지에서 지원할 사업 거점을 마련했습니다.", "쿼리파이 공식 연혁", company),
  event("2024-06", "제품 출시", "쿠버네티스 접근 제어 제품 KAC 출시", "여러 쿠버네티스 환경의 역할과 접근 정책을 통합 관리하고, 사용자별 API 활동을 확인할 수 있는 제품을 선보였습니다.", "데이터넷", datanet + "194202", {
    photo: {
      src: "/assets/pages/anniversary/kac-architecture.webp",
      width: 1200,
      height: 675,
      alt: kacPhotoAlt,
      credit: "QueryPie",
    },
  }),
  event("2024-07", "제품 출시", "민감정보 탐지 솔루션 AIDD 출시", "기업의 데이터와 시스템 자산에서 개인정보 등 민감 데이터를 찾아내고, 탐지 결과를 보안 정책과 감사에 활용할 수 있게 했습니다.", "데이터넷", datanet + "195218", {
    photo: {
      src: "/assets/pages/anniversary/aidd-architecture.webp",
      width: 1200,
      height: 675,
      alt: aiddPhotoAlt,
      credit: "QueryPie",
    },
  }),
  event("2024-08", "선정", "레알 마드리드 액셀러레이터 선정", "아시아 스타트업과 스포츠 산업의 기술 협력을 모색하는 Real Madrid Next Accelerator for Asia에 선정됐습니다.", "데이터넷", datanet + "195720", {
    newsPhotoAlt: { ja: "Real Madrid Next Accelerator for AsiaへのQueryPieの採択を伝える画像" },
  }),
  event("2024-10", "선정", "Vodafone ScaleupX 선정", "글로벌 통신사 보다폰의 스타트업 성장 프로그램 ScaleupX에 선정됐습니다. 유럽 시장에서 QueryPie의 데이터 보안 기술을 소개하고 현지 기업과 협업할 기회를 얻었습니다.", "Vodafone ScaleupX · 선정 소식", undefined, {
    photo: {
      src: "/assets/pages/anniversary/vodafone-scaleupx.webp",
      width: 1200,
      height: 871,
      alt: vodafonePhotoAlt,
      credit: "사진 제공: QueryPie",
    },
  }),
  event("2024-11", "선정", "글로벌 소프트웨어 기업 100곳에 이름을 올리다", "미국 매체 The Software Report가 발표한 ‘The Top 100 Software Companies of 2024’에 선정됐습니다.", "The Software Report · 선정 명단", "https://www.thesoftwarereport.com/the-top-100-software-companies-of-2024/", {
    newsPhotoAlt: { ja: "QueryPieの世界のソフトウェア企業トップ100選出を伝える画像" },
  }),
  event("2024-12", "제품 공개", "웹 애플리케이션 접근 제어 WAC 초기 버전 공개", "사내 웹 애플리케이션에 누가 접근할 수 있는지 관리하는 WAC의 초기 버전을 QueryPie 10.2.0에서 선보였습니다.", "QueryPie ACP · 공식 릴리스 노트", "https://docs.querypie.com/ko/release-notes/10.2.0-10.2.12", {
    photo: {
      src: "/assets/pages/anniversary/wac-architecture.webp",
      width: 1200,
      height: 675,
      alt: wacPhotoAlt,
      credit: "QueryPie",
    },
  }),
  event("2025-01", "선정", "황인서 대표, 소프트웨어 CEO 50인 선정", "The Software Report가 선정한 2024년 소프트웨어 CEO 50인에 쿼리파이 창업자 황인서 대표가 이름을 올렸습니다.", "쿼리파이 · 선정 소식", news + "top-50-software-ceos-of-2024", {
    newsPhotoAlt: softwareCeoPhotoAlt,
  }),
  event("2025-03", "시장 진출", "싱가포르 CyberBoost Catalyse 선정", "싱가포르 정부가 지원하는 사이버보안 기업 육성 프로그램에 선정돼 현지 시장과 만날 기회를 얻었습니다.", "아시아경제", "https://view.asiae.co.kr/article/2025033108392136156", {
    newsPhotoAlt: { ja: "QueryPieのCyberBoost Catalyse採択を伝える画像" },
  }),
  event("2025-07", "시장 진출", "조달청 디지털서비스몰 등록", "공공기관이 데이터베이스와 서버의 접근 권한과 작업 이력을 관리하는 QueryPie 보안 솔루션을 조달청 디지털서비스몰에서 도입할 수 있게 됐습니다.", "데이터넷 · 등록 소식", datanet + "203322", {
    photo: {
      src: "/assets/pages/anniversary/procurement-mall.webp",
      width: 836,
      height: 741,
      alt: procurementPhotoAlt,
      credit: "QueryPie",
    },
  }),
  event("2025-07", "제품 출시", "접근 제어 커뮤니티 버전 공개", "스타트업과 중소기업도 데이터베이스·서버·쿠버네티스·웹 애플리케이션의 접근 제어와 감사 기능을 경험할 수 있도록 무료 버전을 선보였습니다.", "데일리시큐", "https://www.dailysecu.com/news/articleView.html?idxno=168156", {
    newsPhotoAlt: { ja: "アクセス制御製品のコミュニティ版を紹介する画像" },
  }),
  event("2025-08", "기술 제휴", "일본 HR 기업 Payroll과 보안 협력", "일본 급여 관리 기업 Payroll과 인사 데이터를 안전하게 다루기 위한 AI 보안 기술 협력을 시작했습니다.", "데이터넷", datanet + "204196"),
  event("2025", "제품 출시", "QueryPie AIP와 FDE 서비스 출시", "기업의 업무 도구와 AI를 연결하는 플랫폼 AIP를 출시했습니다. 엔지니어가 고객 현장에서 도입과 구현을 돕는 FDE 서비스도 시작했습니다.", "쿼리파이 공식 연혁", company, {
    photo: {
      src: "/assets/pages/anniversary/fde-service.webp",
      width: 1200,
      height: 675,
      alt: fdePhotoAlt,
      credit: "QueryPie",
    },
  }),
  event("2025-11", "파트너십", "TerraSky, mitoco Buddy에 AIP 채택", "일본 클라우드 기업 TerraSky가 업무용 AI 에이전트 mitoco Buddy를 발표했습니다. AI가 기업의 업무 도구와 데이터를 사용할 수 있게 연결하는 QueryPie AIP를 기반으로 합니다.", "TerraSky · 공식 발표", "https://www.terrasky.co.jp/news/2025/11/mitoco-buddy.php/"),
  event("2025-12", "인증", "AIP, 한국 AI 서비스 중 최초 ISMS-P 인증", "AI 서비스 AIP가 한국 AI 서비스 가운데 처음으로 ISMS-P 인증을 획득했습니다. 개인정보 처리와 정보보호 관리 체계를 함께 평가하는 국내 최고 수준의 인증입니다.", "쿼리파이 · 인증 발표", undefined, {
    photo: {
      src: "/assets/pages/anniversary/isms-p-certification.webp",
      width: 600,
      height: 511,
      alt: ismsPhotoAlt,
      credit: "QueryPie",
    },
  }),
  event("2026-06", "인증", "AIP, LRQA 한국 1호 고객으로 ISO/IEC 42001 인증 획득", "AIP가 LRQA의 한국 1호 고객으로 ISO/IEC 42001 인증을 획득했습니다. AI를 개발하고 운영할 때 위험을 식별하고 관리하는 체계를 국제표준에 따라 인정받았습니다.", "쿼리파이 · 인증 발표", news + "iso-42001-certification-announcement", {
    photo: {
      src: "/assets/pages/anniversary/iso-42001-lrqa.webp",
      width: 1200,
      height: 881,
      alt: iso42001PhotoAlt,
      credit: "사진 제공: QueryPie",
    },
  }),
  event("2026-06", "제품 출시", "실시간 통역 서비스 Lingo 공개", "서로 다른 언어로 말하는 회의에서 실시간 자막과 번역을 제공하고, 회의가 끝나면 요약과 후속 업무로 이어지도록 했습니다.", "쿼리파이 · Lingo 출시 발표", news + "lingo-launch", { photo: anniversaryProductPhotos.lingo }),
  event("2026-06", "제품 출시", "문서 기반 AI 어시스턴트 NotePie 공개", "사용자가 고른 문서와 웹 자료에서 답을 찾고, 근거를 확인하며 보고서나 슬라이드로 정리할 수 있는 NotePie를 선보였습니다.", "쿼리파이 · NotePie 출시 발표", news + "notepie-launch", { photo: anniversaryProductPhotos.notepie }),
  event("2026-06", "제품 출시", "ACP AI Pack 출시", "데이터베이스와 서버, 쿠버네티스의 접근 권한을 관리하는 ACP에 AI 기능을 더했습니다. AI 에이전트도 기존 승인과 감사 정책 안에서 데이터를 분석하고 시스템을 운영할 수 있습니다.", "쿼리파이 · ACP 발표", news + "querypie-expands-access-control-platform-ai-capabilities", { photo: anniversaryProductPhotos.acpAiPack }),
  event("2026-07", "시장 진출", "일본에서 FDE 기반 AI 전환 지원 확대", "일본 기업의 현장에 엔지니어를 배치해 업무에 맞는 AI 환경을 설계·구축하고 정착까지 돕는 현지 지원 사업을 본격화했습니다.", "쿼리파이 일본 · 공식 발표", japanNews + "fde-ai-transformation-support-japan", { photo: anniversaryProductPhotos.fdeJapan }),
  event("2026-08", "파트너십", "AI Terasu와 일본 기업의 AI 도입 지원", "일본 AI 컨설팅 기업 AI Terasu와 기업의 업무 도구를 AI 에이전트에 연결하는 플랫폼 AIP를 함께 판매하고 구축하기로 했습니다.", "쿼리파이 · 협력 발표", news + "querypie-ai-ashisuto-ai-terasu-partnership"),
  event("2026-09", "기술 공개", "다국어 DLP 모델 공개", "여러 언어의 텍스트에서 민감정보를 식별하는 데이터 유출 방지(DLP) 모델을 Hugging Face에 공개했습니다.", "쿼리파이 · 연구 발표", news + "querypie-open-multilingual-dlp-ai-models"),
  event("2026-10", "제품 출시", "데스크톱 AI 에이전트 'Aru' 출시", "사용자의 컴퓨터에서 업무를 수행하는 데스크톱 AI 에이전트 Aru를 출시했습니다. 자연어로 요청하면 자료 조사부터 문서 작성, 데이터 분석, 개발 작업까지 다양한 업무를 수행하고, 연결된 업무 도구를 활용해 실행으로 이어갑니다.", "쿼리파이 일본 · 공식 발표", japanNews + "aru-desktop-ai-agent-launch", { photo: anniversaryProductPhotos.aru }),
  event("2026-10", "기술 공개", "자체 의사결정 AI 모델 QEV 발표", "QueryPie가 자체 개발한 의사결정 AI 모델 QEV를 공개했습니다. 요청의 문맥과 목적을 이해해 민감정보 포함 여부를 판단하고, 업무에 적합한 AI 모델을 선택할 수 있습니다.", "쿼리파이 · 기술 해설", "https://www.querypie.com/ko/blog/qev-decision-ai-dlp-detection"),
  event("2026-10", "제품 출시", "기업 AI 통합 관리 솔루션 AI Gateway 출시", "AI 모델과 MCP 도구를 한곳에서 연결하고 관리하는 AI Gateway를 출시했습니다. API 키와 접근 권한, 보안 정책을 통합 관리하고, 사용량과 비용, 이용 기록을 확인할 수 있어 기업의 안전하고 효율적인 AI 운영을 지원합니다.", "쿼리파이 · 경영진 인터뷰", "https://www.querypie.com/en/news/querypie-ceo-cto-interview-ai-security-2026", {
    newsPhotoAlt: { ja: "AIによるセキュリティ脅威について語るQueryPie経営陣" },
  }),
  event("2026-11", "제품 출시", "자체 개발 LLM 'QLM' 출시", "QueryPie가 자체 개발한 프런티어급 성능의 LLM으로, 자체 데이터센터에서 운영하여 데이터의 외부 유출 위험을 최소화합니다. 기업의 보안 정책을 준수하면서도 합리적인 비용으로 뛰어난 AI 성능을 제공합니다.", "쿼리파이 · QLM 소개", "https://www.querypie.com/ko/qlm", { photo: anniversaryProductPhotos.qlm }),
  event("2026-11", "서비스 출시", "AI 모의해킹 서비스 공개", "AI 기반 모의해킹 서비스를 공개했습니다. 자체 보안 AI 모델 QLM을 활용해 웹 서비스와 API의 취약점을 진단하고, 결과 보고부터 수정 지원과 재검증까지 돕습니다.", "쿼리파이 일본 · 공식 발표", japanNews + "ai-penetration-testing-service-launch"),
];

export type AnniversaryMilestoneTitle = (typeof milestones)[number]["title"];

// These milestones cite other sources, but the same events are covered in company news.
const matchingNewsIds: Partial<Record<AnniversaryMilestoneTitle, string>> = {
  "Okta Integration Network 합류": "querypie-becomes-okta-integration-network-partner-in-korea",
  "1,775만 달러 시드 투자 유치": "querypie-closes-usd-1775-million-in-oversubscribed-preferred-series-seed-round-co-led-by-atinum-investment-and-murex-partners",
  "신용보증기금 혁신아이콘 선정": "data-governance-and-security-solutions-provider-querypie-partners-with-collaborative-documentation-tool-typed-to-enhance-productivity-and-streamline-collaboration-2",
  "레알 마드리드 액셀러레이터 선정": "querypie-selected-for-real-madrid-next-accelerator-program",
  "글로벌 소프트웨어 기업 100곳에 이름을 올리다": "쿼리파이-글로벌-탑-100-소프트웨어-기업-선정",
  "싱가포르 CyberBoost Catalyse 선정": "쿼리파이-싱가포르-정부-지원-글로벌-사이버보안-프로그램-선정",
  "접근 제어 커뮤니티 버전 공개": "쿼리파이-ai-기반-데이터-보안-솔루션-버전-공개1년간-무료-사용-가능",
  "일본 HR 기업 Payroll과 보안 협력": "payroll-partners-with-querypie-on-ai-security-solutions",
  "TerraSky, mitoco Buddy에 AIP 채택": "terrasky-and-querypie-ai-unveil-mitoco-buddy-for-work",
  "자체 의사결정 AI 모델 QEV 발표": "qev-decision-ai-dlp-press-release",
};
const companyNewsHref = /^https:\/\/www\.querypie\.com\/(?:en|ko|ja)\/news\/([^/?#]+)/;

export type AnniversaryNewsThumbnail = { src: string; alt: string };

export function getAnniversaryHistory(locale: Locale, newsThumbnails?: ReadonlyMap<string, AnniversaryNewsThumbnail>) {
  return groupMilestones(milestones.map(({ title, body, year, href, photo, newsPhotoAlt, plainTitleNames }) => {
    const [localizedTitle, localizedBody] = locale === "ko"
      ? [title, body]
      : anniversaryHistoryLocales[title][locale];
    const newsId = matchingNewsIds[title] ?? href?.match(companyNewsHref)?.[1];
    const thumbnail = newsId ? newsThumbnails?.get(newsId) : undefined;
    const localizedPhoto = photo
      ? { ...photo, src: photo.srcByLocale?.[locale] ?? photo.src, alt: photo.alt[locale] }
      : thumbnail && { ...thumbnail, alt: newsPhotoAlt?.[locale] ?? thumbnail.alt };

    return {
      id: title,
      year,
      title: localizedTitle,
      body: localizedBody,
      photo: localizedPhoto,
      plainTitleNames,
    };
  }));
}
