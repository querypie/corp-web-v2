import type { AnniversaryMilestoneTitle } from "./anniversaryHistory";

type Story = readonly [title: string, description: string];
type LocalizedStory = { en: Story; ja: Story };

export const vodafonePhotoAlt = {
  ko: "Vodafone ScaleupX 행사장에서 QueryPie 부스를 찾은 참가자들에게 제품을 소개하는 모습",
  en: "QueryPie team presenting the product to visitors at the Vodafone ScaleupX event",
  ja: "Vodafone ScaleupXの会場で、QueryPieブースを訪れた参加者に製品を紹介する様子",
};

export const iso42001PhotoAlt = {
  ko: "LRQA 관계자와 함께 ISO/IEC 42001 인증서를 들고 기념 촬영하는 쿼리파이 임직원",
  en: "QueryPie team holding the ISO/IEC 42001 certificate with LRQA representatives",
  ja: "LRQAの関係者とともにISO/IEC 42001認証書を手に記念撮影するQueryPieのメンバー",
};

export const yCombinatorPhotoAlt = {
  ko: "Y Combinator 로고",
  en: "Y Combinator logo",
  ja: "Y Combinatorのロゴ",
};

export const dataGovernancePhotoAlt = {
  ko: "사용자가 QueryPie DAC를 거쳐 데이터베이스에 접근하는 구조를 보여주는 다이어그램",
  en: "Diagram showing users connecting to a database through QueryPie DAC",
  ja: "ユーザーがQueryPie DACを経由してデータベースにアクセスする構成図",
};

export const oktaPhotoAlt = {
  ko: "QueryPie와 Okta의 로고, 'Supercharge your Identity Governance with Okta' 문구가 담긴 이미지",
  en: "QueryPie and Okta visual with the text “Supercharge your Identity Governance with Okta”",
  ja: "QueryPieとOktaのロゴ、「Supercharge your Identity Governance with Okta」の文字をあしらった画像",
};

export const koditPhotoAlt = {
  ko: "신용보증기금 혁신아이콘 로고",
  en: "Korea Credit Guarantee Fund Innovation Icon logo",
  ja: "韓国信用保証基金のInnovation Iconロゴ",
};

export const sacPhotoAlt = {
  ko: "사용자가 QueryPie SAC를 거쳐 서버에 접근하는 구조를 보여주는 다이어그램",
  en: "Diagram showing users connecting to a server through QueryPie SAC",
  ja: "ユーザーがQueryPie SACを経由してサーバーにアクセスする構成図",
};

export const superGapPhotoAlt = {
  ko: "초격차 스타트업 1000+ 프로젝트를 상징하는 일러스트",
  en: "Illustration for the Super Gap Startup 1000+ project",
  ja: "超格差スタートアップ1000+プロジェクトを象徴するイラスト",
};

export const kacPhotoAlt = {
  ko: "사용자가 QueryPie KAC를 거쳐 쿠버네티스 클러스터에 접근하는 구조를 보여주는 다이어그램",
  en: "Diagram showing users connecting to a Kubernetes cluster through QueryPie KAC",
  ja: "ユーザーがQueryPie KACを経由してKubernetesクラスターにアクセスする構成図",
};

export const wacPhotoAlt = {
  ko: "사용자가 QueryPie WAC를 거쳐 웹 애플리케이션에 접근하는 구조를 보여주는 다이어그램",
  en: "Diagram showing users connecting to web applications through QueryPie WAC",
  ja: "ユーザーがQueryPie WACを経由してWebアプリケーションにアクセスする構成図",
};

export const procurementPhotoAlt = {
  ko: "QueryPie Cloud-native Security Solution 제품 패키지 이미지",
  en: "QueryPie Cloud-native Security Solution product package",
  ja: "QueryPie Cloud-native Security Solutionの製品パッケージ",
};

export const ismsPhotoAlt = {
  ko: "정보보호 및 개인정보보호 관리체계 인증 ISMS-P 로고",
  en: "ISMS-P personal information and information security management system certification logo",
  ja: "個人情報保護・情報セキュリティ管理システム認証ISMS-Pのロゴ",
};

export const aiddPhotoAlt = {
  ko: "AI Data Discovery가 데이터 소스를 스캔하고 DAC·SAC·KAC를 통해 보안 정책을 적용하는 흐름을 보여주는 다이어그램",
  en: "Diagram showing AI Data Discovery scanning data sources and enforcing policies through DAC, SAC, and KAC",
  ja: "AI Data Discoveryがデータソースをスキャンし、DAC・SAC・KACを通じてポリシーを適用する流れを示す図",
};

export const kakaoPhotoAlt = {
  ko: "카카오인베스트먼트 로고",
  en: "kakao investment logo",
  ja: "Kakao Investmentのロゴ",
};

export const lgPhotoAlt = {
  ko: "LG전자의 ‘Welcome to the Mission’ 행사 비주얼",
  en: "Key visual for LG Electronics’ “Welcome to the Mission” event",
  ja: "LGエレクトロニクスの「Welcome to the Mission」イベントのキービジュアル",
};

export const fdePhotoAlt = {
  ko: "회의실에서 노트북과 화이트보드를 두고 고객과 논의하는 QueryPie 엔지니어",
  en: "QueryPie engineers discussing a project with a customer beside a laptop and whiteboard",
  ja: "会議室でノートPCとホワイトボードを前に顧客と打ち合わせをするQueryPieのエンジニア",
};

export const softwareCeoPhotoAlt = {
  ko: "황인서 대표를 포함한 2024년 소프트웨어 CEO 50인 선정자 네 명의 얼굴 사진",
  en: "Portraits of four CEOs named to the Top 50 Software CEOs of 2024, including Brant Hwang",
  ja: "Brant Hwangを含む、2024年のソフトウェアCEOトップ50に選ばれた4人の顔写真",
};

export const anniversaryHistoryLocales = {
  "QueryPie 설립": {
    en: ["QueryPie is founded", "QueryPie opens its doors as the first company on the path to who we are today."],
    ja: ["QueryPie設立", "QueryPieにつながる最初の法人として、CHEQUER Inc.（現 CHEQUER Global, Inc.）を設立しました。"],
  },
  "카카오인베스트먼트 투자 유치": {
    en: ["Investment from Kakao Investment", "We secured funding from Kakao Investment and began building an SQL client for developers."],
    ja: ["Kakao Investmentから資金調達", "Kakao Investmentから出資を受け、開発者向けSQLクライアントの開発を始めました。"],
  },
  "QueryPie SQL Client 출시": {
    en: ["QueryPie SQL Client launches", "We released a tool that lets developers connect to databases, write queries, and run them."],
    ja: ["QueryPie SQL Clientを提供開始", "開発者がデータベースに接続し、クエリを作成・実行できるツールの提供を開始しました。"],
  },
  "LG Startup Competition 수상": {
    en: ["LG Startup Competition award", "In the year we released our first product, we won an award at the LG Startup Competition."],
    ja: ["LG Startup Competitionで受賞", "最初の製品の提供を開始した年に、LG Startup Competitionで受賞しました。"],
  },
  "Y Combinator W20 선정": {
    en: ["Selected for Y Combinator W20", "We received investment from U.S. startup accelerator Y Combinator. That same year, we shifted our focus from SQL developer tools to protecting enterprise data."],
    ja: ["Y Combinator W20に採択", "米国のスタートアップ支援機関Y Combinatorから出資を受けました。同年、SQL開発ツールから企業のデータ保護へ製品の軸足を移しました。"],
  },
  "데이터 거버넌스 솔루션 출시": {
    en: ["Data governance solution launches", "We released QueryPie to help companies manage who can access data and track how it’s used. Yanolja and Kakao Pay were among its first customers."],
    ja: ["データガバナンス製品DACを提供開始", "データベースアクセス制御「QueryPie DAC（Database Access Controller）」の提供を開始しました。企業がデータへのアクセス権限と利用状況を管理できます。YanoljaやKakao Payが初期の導入企業となりました。"],
  },
  "Okta Integration Network 합류": {
    en: ["Joining the Okta Integration Network", "As an integration partner, we connected Okta’s identity authentication with QueryPie’s data access controls."],
    ja: ["Okta Integration Networkに参画", "連携パートナーとして、Oktaの認証機能とQueryPieのデータアクセス制御をつなぎました。"],
  },
  "1,775만 달러 시드 투자 유치": {
    en: ["$17.75 million in seed funding", "Atinum Investment and Murex Partners co-led the seed round, which raised about KRW 21 billion."],
    ja: ["シードラウンドで1,775万ドルを調達", "Atinum InvestmentとMurex Partnersが共同で主導したラウンドで、約210億ウォンを調達しました。"],
  },
  "신용보증기금 혁신아이콘 선정": {
    en: ["Named a KODIT Innovation Icon", "The Korea Credit Guarantee Fund selected us for Innovation Icon, its program for startups with high growth potential."],
    ja: ["韓国信用保証基金の\n「Innovation Icon」に選定", "成長が期待されるスタートアップを支援する韓国信用保証基金の「Innovation Icon」に選ばれました。"],
  },
  "DAC에 이어 서버 접근 제어 제품 SAC 출시": {
    en: ["From DAC to SAC: access control expands to servers", "After building DAC to manage database access, we released SAC to control server access and record user activity."],
    ja: ["サーバーアクセス制御SACを提供開始", "データベースアクセスを管理するQueryPie DACに続き、サーバーアクセス制御「QueryPie SAC（System Access Controller）」の提供を開始しました。アクセス権限を管理し、操作履歴を記録できます。"],
  },
  "Salesforce Ventures·Z Venture Capital 투자 유치": {
    en: ["Salesforce Ventures and Z Venture Capital invest", "The two firms joined as strategic investors as QueryPie expanded its business with local partners in Japan."],
    ja: ["Salesforce VenturesとZ Venture Capitalから資金調達", "両社が戦略的投資家として参画しました。QueryPieは現地パートナーとともに日本で事業を拡大しました。"],
  },
  "초격차 스타트업 1000+ 선정": {
    en: ["Selected for Korea’s Super Gap Startup 1000+ program", "Korea’s Ministry of SMEs and Startups selected QueryPie as a cybersecurity company for its deep tech startup program."],
    ja: ["韓国「超格差スタートアップ1000+」に選定", "韓国の中小ベンチャー企業部が先端技術を持つスタートアップを育成する事業に、サイバーセキュリティ企業として選ばれました。"],
  },
  "일본 법인 QueryPie Japan 출범": {
    en: ["QueryPie Japan opens", "We established a local presence to better support customers and partners in Japan."],
    ja: ["日本法人QueryPie Japanを設立", "日本のお客様とパートナーを現地で支援する拠点として、QueryPie Japan合同会社（現 QueryPie AI合同会社）を設立しました。"],
  },
  "쿠버네티스 접근 제어 제품 KAC 출시": {
    en: ["KAC launches for Kubernetes access control", "KAC brings role and access policy management across Kubernetes environments together and makes API activity visible for each user."],
    ja: ["Kubernetesアクセス制御KACを提供開始", "複数のKubernetes環境を一元管理する「QueryPie KAC（Kubernetes Access Controller）」の提供を開始しました。ロールとアクセスポリシーを管理し、ユーザーごとのAPI操作を確認できます。"],
  },
  "민감정보 탐지 솔루션 AIDD 출시": {
    en: ["AIDD launches for sensitive data discovery", "AIDD finds personal and other sensitive information in enterprise data and systems, so teams can use the findings in security policies and audits."],
    ja: ["機密情報検出ソリューションAIDDを提供開始", "機密情報検出ソリューション「AI Data Discovery (AIDD)」の提供を開始しました。企業のデータやシステム資産から個人情報などの機密データを検出し、その結果をセキュリティポリシーや監査に活用できます。"],
  },
  "레알 마드리드 액셀러레이터 선정": {
    en: ["Selected for the Real Madrid accelerator", "The Real Madrid Next Accelerator for Asia selected QueryPie for a program that brings Asian startups and the sports industry together."],
    ja: ["レアル・マドリードのアクセラレーターに採択", "アジアのスタートアップとスポーツ業界との技術連携を目指す「Real Madrid Next Accelerator for Asia」に選ばれました。"],
  },
  "Vodafone ScaleupX 선정": {
    en: ["Selected for Vodafone ScaleupX", "We were selected for ScaleupX, Vodafone’s startup growth program, opening the door to introduce our data security technology to companies in Europe."],
    ja: ["Vodafone ScaleupXに選定", "グローバル通信企業Vodafoneのスタートアップ成長プログラム「ScaleupX」に選ばれ、欧州企業にデータセキュリティ技術を紹介する機会を得ました。"],
  },
  "글로벌 소프트웨어 기업 100곳에 이름을 올리다": {
    en: ["Named a top 100 software company", "The Software Report included QueryPie in its Top 100 Software Companies of 2024."],
    ja: ["世界のソフトウェア企業トップ100に選出", "米国のメディアThe Software Reportが発表した「The Top 100 Software Companies of 2024」に選ばれました。"],
  },
  "웹 애플리케이션 접근 제어 WAC 초기 버전 공개": {
    en: ["First version of WAC released", "With QueryPie 10.2.0, we introduced the first version of WAC, which controls who can access internal web applications."],
    ja: ["Webアプリケーションアクセス制御WACの初期版を提供開始", "Webアプリケーションへのアクセスを管理する「QueryPie WAC（Web Access Controller）」の初期版の提供を、QueryPie 10.2.0で開始しました。"],
  },
  "황인서 대표, 소프트웨어 CEO 50인 선정": {
    en: ["Brant Hwang named a top 50 software CEO", "The Software Report included QueryPie founder Brant Hwang in its Top 50 Software CEOs of 2024."],
    ja: ["創業者Brant HwangがソフトウェアCEOトップ50に選出", "The Software Report（現 The AI & Software Report）が発表した「The Top 50 Software CEOs of 2024」に、QueryPie創業者のBrant Hwangが選ばれました。"],
  },
  "싱가포르 CyberBoost Catalyse 선정": {
    en: ["Selected for Singapore’s CyberBoost Catalyse", "The Singapore government-backed program for cybersecurity companies gave us an opportunity to connect with the local market."],
    ja: ["シンガポールのCyberBoost Catalyseに採択", "シンガポール政府が支援するサイバーセキュリティ企業の育成プログラムに選ばれ、現地市場との接点を得ました。"],
  },
  "조달청 디지털서비스몰 등록": {
    en: ["Listed on Korea’s public procurement marketplace", "Korean public institutions could procure QueryPie’s security software for managing database and server access and tracking activity through the government’s Digital Service Mall."],
    ja: ["韓国調達庁のデジタルサービスモールに登録", "韓国の公共機関が、データベースやサーバーのアクセス権限と操作履歴を管理するQueryPieを、調達庁のデジタルサービスモールから導入できるようになりました。"],
  },
  "접근 제어 커뮤니티 버전 공개": {
    en: ["Community edition of access control released", "We released a free edition for startups and small businesses to try access control and auditing for databases, servers, Kubernetes, and web applications."],
    ja: ["アクセス制御のコミュニティ版を提供開始", "スタートアップや中小企業が、データベース、サーバー、Kubernetes、Webアプリケーションのアクセス制御と監査を試せるコミュニティ版の提供を開始しました。"],
  },
  "일본 HR 기업 Payroll과 보안 협력": {
    en: ["Security partnership with Japan’s Payroll", "We began working with Japanese payroll provider Payroll on AI security technology to help protect HR data."],
    ja: ["ペイロールとAIセキュリティ分野で協業", "給与計算サービスを提供する株式会社ペイロールと、人事データを安全に扱うためのAIセキュリティ技術で協業を開始しました。"],
  },
  "QueryPie AIP와 FDE 서비스 출시": {
    en: ["QueryPie AIP and FDE Services launch", "We launched AIP to connect AI with enterprise tools. We also introduced FDE Services, where engineers work with customers on site to put AI into practice."],
    ja: ["QueryPie AIPとFDEサービスを提供開始", "企業の業務ツールとAIをつなぐプラットフォーム「QueryPie AIP」と、FDE（Forward Deployed Engineer）サービスの提供を開始しました。FDEサービスでは、エンジニアがお客様の現場で導入・実装を支援します。"],
  },
  "TerraSky, mitoco Buddy에 AIP 채택": {
    en: ["TerraSky chooses AIP for mitoco Buddy", "Japanese cloud provider TerraSky announced mitoco Buddy, an AI agent for work. It uses QueryPie AIP to connect AI with enterprise tools and data."],
    ja: ["テラスカイのmitoco Buddyに技術提供", "株式会社テラスカイが業務向けAIエージェント「mitoco Buddy」を発表しました。QueryPieは、AIを企業の業務ツールやデータと連携させ、安全に活用するための技術を提供しました。"],
  },
  "AIP, 한국 AI 서비스 중 최초 ISMS-P 인증": {
    en: ["AIP earns Korea’s first ISMS-P certification for an AI service", "AIP became the first AI service in Korea to earn ISMS-P certification, which evaluates both personal data protection and information security management."],
    ja: ["AIPがISMS-P認証を取得", "QueryPie AIPがISMS-P認証を取得しました。個人情報保護と情報セキュリティ管理の両面が評価されました。"],
  },
  "AIP, LRQA 한국 1호 고객으로 ISO/IEC 42001 인증 획득": {
    en: ["AIP becomes LRQA Korea’s first ISO/IEC 42001 client", "AIP earned ISO/IEC 42001 certification as LRQA Korea’s first client, recognizing its system for identifying and managing risks in AI development and operations."],
    ja: ["AIPがISO/IEC 42001認証を取得", "QueryPie AIPがISO/IEC 42001認証を取得しました。AIマネジメントシステムに関する国際規格に基づく認証です。"],
  },
  "실시간 통역 서비스 Lingo 공개": {
    en: ["Lingo introduces real-time interpretation", "Lingo provides live captions and translation for multilingual meetings, then helps teams summarize the discussion and follow up afterward."],
    ja: ["リアルタイム通訳サービスLingoを提供開始", "多言語会議向けにリアルタイム字幕と翻訳を提供するサービス「Lingo」の提供を開始しました。会議後の要約やフォローアップにも活用できます。"],
  },
  "문서 기반 AI 어시스턴트 NotePie 공개": {
    en: ["NotePie introduces a source-based AI assistant", "NotePie finds answers in the documents and web sources users select, shows where those answers come from, and helps turn them into reports or slides."],
    ja: ["資料をもとに回答するAIアシスタントNotePieを提供開始", "資料をもとに回答するAIアシスタント「NotePie」の提供を開始しました。選択した文書やWeb資料をもとに、根拠を示しながら回答し、レポートやスライドの作成を支援します。"],
  },
  "ACP AI Pack 출시": {
    en: ["ACP AI Pack launches", "We added AI capabilities to ACP, which controls access to databases, servers, and Kubernetes. AI agents can analyze data and operate systems under existing approval and audit policies."],
    ja: ["ACP AI Packを提供開始", "QueryPie ACPにAI Packを追加しました。AIエージェントによるデータ分析やシステム運用を、既存の承認・監査ポリシーのもとで統制できます。"],
  },
  "일본에서 FDE 기반 AI 전환 지원 확대": {
    en: ["Expanding AI adoption support in Japan with FDE Services", "We expanded local support by placing engineers on site to design, build, and help Japanese companies adopt AI for their day-to-day work."],
    ja: ["日本でFDEサービスによるAI導入支援を拡大", "日本企業の現場にエンジニアを配置し、業務に合わせたAI環境の設計・構築から定着まで支援する事業を本格化しました。"],
  },
  "AI Terasu와 일본 기업의 AI 도입 지원": {
    en: ["Helping Japanese companies adopt AI with AI Terasu", "We agreed to work with Japanese AI consultancy AI Terasu to sell and implement AIP, the platform that connects enterprise tools to AI agents."],
    ja: ["アシストAIテラスと戦略的協業を開始", "AIコンサルティングを手がける株式会社アシストAIテラスと、日本企業のAI活用とAIガバナンスの推進に向けた協業を開始しました。"],
  },
  "다국어 DLP 모델 공개": {
    en: ["Multilingual DLP models released", "We published data loss prevention models on Hugging Face that identify sensitive information in text across multiple languages."],
    ja: ["多言語DLPモデルを公開", "複数の言語のテキストから機密情報を識別するデータ漏えい防止（DLP）モデルを、Hugging Faceで公開しました。"],
  },
  "데스크톱 AI 에이전트 'Aru' 출시": {
    en: ["Desktop AI agent 'Aru' launched", "We launched Aru, a desktop AI agent that performs tasks on the user’s computer. With natural language requests, it handles research, document creation, data analysis, and development, using connected work tools to carry tasks through to execution."],
    ja: ["デスクトップAIエージェントAruを提供開始", "デスクトップAIエージェントAruの提供を開始しました。自然言語で依頼すると、調査、文書作成、データ分析、開発などを支援します。"],
  },
  "자체 의사결정 AI 모델 QEV 발표": {
    en: ["In-house decision AI model QEV announced", "QueryPie unveiled QEV, its in-house decision AI model. By understanding the context and purpose of a request, QEV can determine whether it contains sensitive information and select an AI model suited to the task."],
    ja: ["自社開発の意思決定AIモデルQEVを発表", "QueryPieが自社開発した意思決定AIモデル「QEV」を発表しました。リクエストの文脈と目的を踏まえて機密情報の有無を判断し、業務に応じたAIモデルの選択を支援します。"],
  },
  "기업 AI 통합 관리 솔루션 AI Gateway 출시": {
    en: ["AI Gateway launches as a unified enterprise AI management solution", "We launched AI Gateway to connect and manage AI models and MCP tools in one place. It centralizes API key management, access permissions, and security policies, while providing visibility into usage, costs, and activity logs to support secure and efficient enterprise AI operations."],
    ja: ["企業向けAI統合管理ソリューションAI Gatewayを発表", "企業向けAI統合管理ソリューション「QueryPie AI Gateway」を発表しました。AIモデルとMCPツールを一か所で接続・管理し、APIキー、アクセス権限、セキュリティポリシーを一元管理するソリューションです。"],
  },
  "자체 개발 LLM 'QLM' 출시": {
    en: ["In-house LLM 'QLM' launched", "QLM is a frontier-class LLM developed in-house by QueryPie and operated in our own data centers, minimizing the risk of data leaving the company. It delivers excellent AI performance at a reasonable cost while complying with enterprise security policies."],
    ja: ["自社開発LLM QLMを提供開始", "自社開発の大規模言語モデルQLMの提供を開始しました。自社データセンターで運用することで、データの外部送信を抑えた利用環境を提供します。"],
  },
  "AI 모의해킹 서비스 공개": {
    en: ["AI penetration testing service unveiled", "We unveiled an AI-powered penetration testing service. Our in-house security AI model QLM helps assess websites and APIs, from reporting and remediation support to retesting."],
    ja: ["AIペネトレーションテストサービスを提供開始", "AIペネトレーションテストサービスの提供を開始しました。自社開発のセキュリティAIモデルQLMを活用し、WebサービスやAPIの診断から結果報告、修正、再検証までを支援します。"],
  },
} satisfies Record<AnniversaryMilestoneTitle, LocalizedStory>;
