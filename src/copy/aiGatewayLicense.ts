import { getLocalePath, type Locale } from "@/constants/i18n";

export type AiGatewayLicenseContactField = {
  label: string;
  name: string;
  placeholder: string;
  required?: boolean;
  type: "text" | "email";
};

export type AiGatewayLicenseOption = {
  label: string;
  value: string;
};

export type AiGatewayLicensePlanKey = "community" | "standard" | "enterprise";

export type AiGatewayLicenseSeatRule = {
  helper: string;
  max?: number;
  min?: number;
  placeholder: string;
  required: boolean;
  step: number;
};

export type AiGatewayLicenseInstallationIdRule = {
  helper: string;
  required: boolean;
};

export type AiGatewayLicensePlan = {
  installationId: AiGatewayLicenseInstallationIdRule;
  label: string;
  restrictions: string[];
  seatLimit: string;
  seats: AiGatewayLicenseSeatRule;
};

export type AiGatewayLicensePlansTeaser = {
  ctaLabel: string;
  description: string;
  eyebrow: string;
  title: string;
};

export type AiGatewayLicensePageCopy = {
  backHref: string;
  contactFields: AiGatewayLicenseContactField[];
  contactSectionLabel: string;
  description: string;
  documentationLabel: string;
  emailLinks: Array<{ href: string; label: string; value: string }>;
  errorMessage: string;
  errorServiceUnavailable: string;
  eyebrow: string;
  featureLimitLabel: string;
  highlights: string[];
  installationIdHelper: string;
  installationIdLabel: string;
  installationIdPlaceholder: string;
  installationIdPlaceholderNoPlan: string;
  installationIdRequiredValue: string;
  installationIdOptionalValue: string;
  licensePlans: Record<AiGatewayLicensePlanKey, AiGatewayLicensePlan>;
  licenseSectionLabel: string;
  licenseTypeHelper: string;
  licenseTypeLabel: string;
  licenseTypeOptions: AiGatewayLicenseOption[];
  licenseTypePlaceholder: string;
  marketingLabel: string;
  metadataDescription: string;
  metadataTitle: string;
  notesLabel: string;
  notesPlaceholder: string;
  privacyPolicyHref: string;
  privacyPolicyLabel: string;
  privacyTermsHref: string;
  privacyTermsLabel: string;
  privacyText: string;
  salesPlanCta: string;
  salesPlanDescription: string;
  salesPlanTitle: string;
  seatLimitLabel: string;
  seatsHelper: string;
  seatsLabel: string;
  seatsPlaceholder: string;
  selectedPlanLabel: string;
  submitLabel: string;
  submittingLabel: string;
  successButton: string;
  successDescription: string;
  successTitle: string;
  titleLines: string[];
};

const licensePlanKeys = ["community", "standard", "enterprise"] as const;

const licensePlans = {
  en: {
    community: {
      label: "Community",
      seatLimit: "Up to 5 users",
      restrictions: [
        "LLM providers: OpenAI and OpenAI-compatible custom",
        "Up to 20 MCP servers",
      ],
      installationId: {
        required: true,
        helper:
          "Required for automatic issuance. Find the lowercase UUID in your AI Gateway deployment settings.",
      },
      seats: {
        required: true,
        min: 1,
        max: 5,
        step: 1,
        placeholder: "e.g., 5",
        helper: "Community licenses support up to 5 users.",
      },
    },
    standard: {
      label: "Standard",
      seatLimit: "Minimum 10 users",
      restrictions: ["All LLM providers", "Unlimited MCP servers"],
      installationId: {
        required: false,
        helper:
          "Optional before installation. If AI Gateway is not installed yet, leave this blank and the licensing team will follow up.",
      },
      seats: {
        required: true,
        min: 10,
        step: 1,
        placeholder: "e.g., 10",
        helper: "Standard licenses start at 10 users.",
      },
    },
    enterprise: {
      label: "Enterprise",
      seatLimit: "Flexible user count",
      restrictions: ["All LLM providers", "Unlimited MCP servers"],
      installationId: {
        required: false,
        helper:
          "Optional before installation. Inquire first and the licensing team will guide the rollout and issuance.",
      },
      seats: {
        required: true,
        min: 1,
        step: 1,
        placeholder: "e.g., 100",
        helper: "Enterprise licenses support a flexible number of users.",
      },
    },
  },
  ko: {
    community: {
      label: "커뮤니티",
      seatLimit: "최대 5명 사용자",
      restrictions: [
        "LLM 프로바이더: OpenAI · OpenAI 호환 커스텀",
        "MCP 서버 최대 20개",
      ],
      installationId: {
        required: true,
        helper:
          "자동 발급을 위해 설치 ID가 필요합니다. AI Gateway 배포 설정에서 소문자 UUID를 확인할 수 있습니다.",
      },
      seats: {
        required: true,
        min: 1,
        max: 5,
        step: 1,
        placeholder: "예: 5",
        helper: "커뮤니티 라이선스는 최대 5명까지 사용할 수 있습니다.",
      },
    },
    standard: {
      label: "스탠다드",
      seatLimit: "최소 10명 사용자",
      restrictions: ["모든 LLM 프로바이더", "MCP 서버 무제한"],
      installationId: {
        required: false,
        helper:
          "설치 전이라면 비워두셔도 됩니다. 담당팀이 라이선스 발급 절차를 안내해 드립니다.",
      },
      seats: {
        required: true,
        min: 10,
        step: 1,
        placeholder: "예: 10",
        helper: "스탠다드 라이선스는 최소 10명부터 시작합니다.",
      },
    },
    enterprise: {
      label: "엔터프라이즈",
      seatLimit: "유연한 사용자 수",
      restrictions: ["모든 LLM 프로바이더", "MCP 서버 무제한"],
      installationId: {
        required: false,
        helper:
          "설치 전 상담도 가능합니다. 설치 ID 없이 신청하면 담당팀이 도입과 발급 절차를 함께 안내해 드립니다.",
      },
      seats: {
        required: true,
        min: 1,
        step: 1,
        placeholder: "예: 100",
        helper: "엔터프라이즈 라이선스는 사용자 수를 유연하게 협의할 수 있습니다.",
      },
    },
  },
  ja: {
    community: {
      label: "コミュニティ",
      seatLimit: "最大5名",
      restrictions: [
        "LLMプロバイダー: OpenAI および OpenAI 互換カスタム",
        "MCPサーバー最大20台",
      ],
      installationId: {
        required: true,
        helper:
          "自動発行のためインストールIDが必要です。AI Gateway のデプロイ設定で小文字のUUIDを確認できます。",
      },
      seats: {
        required: true,
        min: 1,
        max: 5,
        step: 1,
        placeholder: "例: 5",
        helper: "コミュニティライセンスは最大5名まで利用できます。",
      },
    },
    standard: {
      label: "スタンダード",
      seatLimit: "最小10名",
      restrictions: ["すべてのLLMプロバイダー", "MCPサーバー無制限"],
      installationId: {
        required: false,
        helper:
          "インストール前の場合は空欄のままでも構いません。担当チームが発行手続きをご案内します。",
      },
      seats: {
        required: true,
        min: 10,
        step: 1,
        placeholder: "例: 10",
        helper: "スタンダードライセンスは最小10名から開始します。",
      },
    },
    enterprise: {
      label: "エンタープライズ",
      seatLimit: "柔軟なユーザー数",
      restrictions: ["すべてのLLMプロバイダー", "MCPサーバー無制限"],
      installationId: {
        required: false,
        helper:
          "インストール前のご相談も可能です。インストールIDなしで申請された場合は、担当チームが導入と発行手続きをあわせてご案内します。",
      },
      seats: {
        required: true,
        min: 1,
        step: 1,
        placeholder: "例: 100",
        helper: "エンタープライズライセンスはユーザー数を柔軟に協議できます。",
      },
    },
  },
} satisfies Record<Locale, Record<AiGatewayLicensePlanKey, AiGatewayLicensePlan>>;

function toLicenseTypeOptions(
  plans: Record<AiGatewayLicensePlanKey, AiGatewayLicensePlan>,
): AiGatewayLicenseOption[] {
  return licensePlanKeys.map((value) => ({ label: plans[value].label, value }));
}

const licenseTypeOptions = {
  en: toLicenseTypeOptions(licensePlans.en),
  ko: toLicenseTypeOptions(licensePlans.ko),
  ja: toLicenseTypeOptions(licensePlans.ja),
} satisfies Record<Locale, AiGatewayLicenseOption[]>;

const plansTeaserCopy = {
  en: {
    eyebrow: "AI Gateway",
    title: "Need an AI Gateway license?",
    description:
      "AI Gateway is licensed per installation. Choose Community, Standard, or Enterprise for your deployment.",
    ctaLabel: "Request a license",
  },
  ko: {
    eyebrow: "AI Gateway",
    title: "AI Gateway 라이선스가 필요하신가요?",
    description:
      "AI Gateway는 설치 단위로 라이선스가 발급됩니다. 배포 규모에 맞는 커뮤니티·스탠다드·엔터프라이즈 라이선스를 신청하세요.",
    ctaLabel: "라이선스 신청",
  },
  ja: {
    eyebrow: "AI Gateway",
    title: "AI Gateway ライセンスが必要ですか？",
    description:
      "AI Gateway はインストール単位でライセンスが発行されます。デプロイ規模に合わせてコミュニティ・スタンダード・エンタープライズをお選びください。",
    ctaLabel: "ライセンスを申請",
  },
} satisfies Record<Locale, AiGatewayLicensePlansTeaser>;

export function getAiGatewayLicensePlansTeaserCopy(
  locale: Locale,
): AiGatewayLicensePlansTeaser {
  return plansTeaserCopy[locale];
}

export function getAiGatewayLicensePageCopy(locale: Locale): AiGatewayLicensePageCopy {
  const copies = {
    en: {
      metadataTitle: "AI Gateway License Request | QueryPie AI",
      metadataDescription:
        "Request a Community license for AI Gateway. Community licenses are issued automatically with an installation ID. Standard and Enterprise licensing is handled through Contact us.",
      eyebrow: "AI Gateway License",
      titleLines: ["Request an AI Gateway license."],
      description:
        "Community licenses are issued automatically on this page. For Standard and Enterprise licensing, contact our sales team and we will help you choose the right plan.",
      highlights: [
        "Community requires an installation ID and is issued automatically.",
        "Community supports up to 5 users, Standard starts at 10 users, and Enterprise scales flexibly.",
        "Community is limited to OpenAI and OpenAI-compatible custom providers, with up to 20 MCP servers.",
        "For Standard and Enterprise, contact our sales team through Contact us.",
      ],
      documentationLabel: "AI Gateway installation guide",
      emailLinks: [
        { label: "Sales", value: "sales@querypie.com", href: "mailto:sales@querypie.com" },
        { label: "Support", value: "support@querypie.com", href: "mailto:support@querypie.com" },
      ],
      contactSectionLabel: "Contact details",
      contactFields: [
        {
          label: "First Name",
          name: "FirstName",
          placeholder: "Enter your given name",
          required: true,
          type: "text",
        },
        {
          label: "Last Name",
          name: "LastName",
          placeholder: "Enter your family name",
          required: true,
          type: "text",
        },
        {
          label: "Email",
          name: "Email",
          placeholder: "Enter your work email",
          required: true,
          type: "email",
        },
        {
          label: "Company",
          name: "Company",
          placeholder: "Enter your company name",
          required: true,
          type: "text",
        },
        {
          label: "Job Title",
          name: "Title",
          placeholder: "Enter your job title",
          type: "text",
        },
      ],
      licenseSectionLabel: "License details",
      installationIdLabel: "Installation ID",
      installationIdPlaceholder: "e.g., 123e4567-e89b-12d3-a456-426614174000",
      installationIdHelper:
        "Select a license type to see whether an installation ID is required.",
      installationIdPlaceholderNoPlan: "Select a license type first",
      installationIdRequiredValue: "Required",
      installationIdOptionalValue: "Optional · pre-install inquiry available",
      licenseTypeLabel: "License type",
      licenseTypePlaceholder: "Select a license type",
      licenseTypeHelper:
        "Select a plan to see its user limit, feature limits, and next step.",
      licenseTypeOptions: licenseTypeOptions.en,
      licensePlans: licensePlans.en,
      selectedPlanLabel: "Selected plan",
      seatLimitLabel: "User limit",
      featureLimitLabel: "Feature limits",
      seatsLabel: "Seats",
      seatsPlaceholder: "Select a license type first",
      seatsHelper: "Seat requirements appear after you choose a license type.",
      notesLabel: "Notes",
      notesPlaceholder:
        "Tell us about your deployment, timeline, or anything else we should know.",
      marketingLabel:
        "Keep me updated on QueryPie news, events, and product information.",
      privacyText: "QueryPie values your privacy. Please review our",
      privacyTermsLabel: "Terms of Service",
      privacyTermsHref: getLocalePath(locale, "/terms-of-service"),
      privacyPolicyLabel: "Privacy Policy",
      privacyPolicyHref: getLocalePath(locale, "/privacy-policy"),
      salesPlanTitle: "Standard and Enterprise licenses",
      salesPlanDescription:
        "Standard and Enterprise licenses are handled by our sales team. Tell us about your deployment and requirements, and we will guide you through licensing and onboarding.",
      salesPlanCta: "Contact us",
      submitLabel: "Submit request",
      submittingLabel: "Submitting...",
      errorMessage:
        "We couldn't submit your request. Please try again or contact support@querypie.com.",
      errorServiceUnavailable:
        "License issuance is temporarily unavailable. Please try again later or contact support@querypie.com.",
      successTitle: "Request received",
      successDescription:
        "Thank you for your interest in AI Gateway.\nYour Community license has been issued automatically and sent to the email address you provided.",
      successButton: "Back to AI Gateway",
      backHref: getLocalePath(locale, "/ai-gateway"),
    },
    ko: {
      metadataTitle: "AI Gateway 라이선스 신청 | QueryPie AI",
      metadataDescription:
        "AI Gateway 커뮤니티 라이선스를 신청하세요. 커뮤니티는 설치 ID로 자동 발급되며, 스탠다드·엔터프라이즈는 문의하기를 통해 상담할 수 있습니다.",
      eyebrow: "AI Gateway 라이선스",
      titleLines: ["AI Gateway 라이선스를", "신청하세요."],
      description:
        "커뮤니티 라이선스는 이 페이지에서 자동으로 발급됩니다. 스탠다드·엔터프라이즈 라이선스는 영업팀에 문의해 주세요.",
      highlights: [
        "커뮤니티는 설치 ID가 필요하며 신청 후 자동으로 발급됩니다.",
        "커뮤니티는 최대 5명, 스탠다드는 최소 10명부터 시작하며, 엔터프라이즈는 사용자 수를 유연하게 조정할 수 있습니다.",
        "커뮤니티는 OpenAI 및 OpenAI 호환 커스텀 LLM과 MCP 서버 20개로 제한됩니다.",
        "스탠다드·엔터프라이즈는 문의하기 페이지에서 영업팀과 상담해 주세요.",
      ],
      documentationLabel: "AI Gateway 설치 가이드",
      emailLinks: [
        { label: "영업", value: "sales@querypie.com", href: "mailto:sales@querypie.com" },
        { label: "기술 지원", value: "support@querypie.com", href: "mailto:support@querypie.com" },
      ],
      contactSectionLabel: "신청자 정보",
      contactFields: [
        {
          label: "성",
          name: "LastName",
          placeholder: "성을 입력해주세요.",
          required: true,
          type: "text",
        },
        {
          label: "이름",
          name: "FirstName",
          placeholder: "이름을 입력해주세요.",
          required: true,
          type: "text",
        },
        {
          label: "이메일",
          name: "Email",
          placeholder: "이메일을 입력해주세요.",
          required: true,
          type: "email",
        },
        {
          label: "회사명",
          name: "Company",
          placeholder: "회사명을 입력해주세요.",
          required: true,
          type: "text",
        },
        {
          label: "직책",
          name: "Title",
          placeholder: "직책을 입력해주세요.",
          type: "text",
        },
      ],
      licenseSectionLabel: "라이선스 정보",
      installationIdLabel: "설치 ID",
      installationIdPlaceholder: "예: 123e4567-e89b-12d3-a456-426614174000",
      installationIdHelper:
        "라이선스 유형을 선택하면 설치 ID 필수 여부가 표시됩니다.",
      installationIdPlaceholderNoPlan: "라이선스 유형을 먼저 선택하세요",
      installationIdRequiredValue: "필수",
      installationIdOptionalValue: "선택 · 설치 전 문의 가능",
      licenseTypeLabel: "라이선스 유형",
      licenseTypePlaceholder: "라이선스 유형을 선택하세요",
      licenseTypeHelper:
        "플랜을 선택하면 사용자 수, 기능 제한, 다음 단계가 표시됩니다.",
      licenseTypeOptions: licenseTypeOptions.ko,
      licensePlans: licensePlans.ko,
      selectedPlanLabel: "선택한 플랜",
      seatLimitLabel: "사용자 수",
      featureLimitLabel: "기능 제한",
      seatsLabel: "좌석 수",
      seatsPlaceholder: "라이선스 유형을 먼저 선택하세요",
      seatsHelper: "라이선스 유형을 선택하면 좌석 조건이 표시됩니다.",
      notesLabel: "추가 요청 사항",
      notesPlaceholder:
        "배포 환경, 도입 일정 등 담당팀이 참고할 내용을 입력해 주세요.",
      marketingLabel:
        "QueryPie의 최신 소식, 이벤트, 제품 정보를 이메일로 받아보겠습니다.",
      privacyText: "QueryPie는 개인정보를 소중히 다룹니다.",
      privacyTermsLabel: "이용약관",
      privacyTermsHref: getLocalePath(locale, "/terms-of-service"),
      privacyPolicyLabel: "개인정보 처리방침",
      privacyPolicyHref: getLocalePath(locale, "/privacy-policy"),
      salesPlanTitle: "스탠다드·엔터프라이즈 라이선스",
      salesPlanDescription:
        "스탠다드·엔터프라이즈 라이선스는 영업팀에서 안내합니다. 배포 규모와 요구 사항을 남겨주시면 라이선스 발급과 도입 절차를 함께 안내해 드립니다.",
      salesPlanCta: "문의하기",
      submitLabel: "신청하기",
      submittingLabel: "신청 중...",
      errorMessage:
        "신청을 완료하지 못했습니다. 다시 시도하시거나 support@querypie.com으로 문의해 주세요.",
      errorServiceUnavailable:
        "라이선스 발급 서비스를 일시적으로 사용할 수 없습니다. 잠시 후 다시 시도하시거나 support@querypie.com으로 문의해 주세요.",
      successTitle: "신청이 접수되었습니다.",
      successDescription:
        "AI Gateway에 관심을 가져주셔서 감사합니다.\n커뮤니티 라이선스가 자동으로 발급되어 입력하신 이메일로 전송되었습니다.",
      successButton: "AI Gateway로 이동",
      backHref: getLocalePath(locale, "/ai-gateway"),
    },
    ja: {
      metadataTitle: "AI Gateway ライセンス申請 | QueryPie AI",
      metadataDescription:
        "AI Gateway のコミュニティライセンスを申請できます。コミュニティはインストールIDで自動発行され、スタンダード・エンタープライズはお問い合わせからご相談ください。",
      eyebrow: "AI Gateway ライセンス",
      titleLines: ["AI Gateway ライセンスを", "申請する。"],
      description:
        "コミュニティライセンスはこのページで自動発行されます。スタンダード・エンタープライズのライセンスについては、営業チームまでお問い合わせください。",
      highlights: [
        "コミュニティはインストールIDが必要で、申請後に自動発行されます。",
        "コミュニティは最大5名、スタンダードは最小10名から開始し、エンタープライズは柔軟にユーザー数を設定できます。",
        "コミュニティは OpenAI および OpenAI 互換カスタム LLM、MCPサーバー20台までに制限されます。",
        "スタンダード・エンタープライズはお問い合わせページから営業チームにご相談ください。",
      ],
      documentationLabel: "AI Gateway インストールガイド",
      emailLinks: [
        { label: "営業", value: "sales@querypie.com", href: "mailto:sales@querypie.com" },
        { label: "サポート", value: "support@querypie.com", href: "mailto:support@querypie.com" },
      ],
      contactSectionLabel: "お申し込み者情報",
      contactFields: [
        {
          label: "姓",
          name: "LastName",
          placeholder: "例: 山田",
          required: true,
          type: "text",
        },
        {
          label: "名",
          name: "FirstName",
          placeholder: "例: 太郎",
          required: true,
          type: "text",
        },
        {
          label: "メールアドレス",
          name: "Email",
          placeholder: "メールアドレスを入力してください。",
          required: true,
          type: "email",
        },
        {
          label: "会社名",
          name: "Company",
          placeholder: "会社名を入力してください。",
          required: true,
          type: "text",
        },
        {
          label: "役職名",
          name: "Title",
          placeholder: "役職名を入力してください。",
          type: "text",
        },
      ],
      licenseSectionLabel: "ライセンス情報",
      installationIdLabel: "インストールID",
      installationIdPlaceholder: "例: 123e4567-e89b-12d3-a456-426614174000",
      installationIdHelper:
        "ライセンスタイプを選択すると、インストールIDが必須かどうかが表示されます。",
      installationIdPlaceholderNoPlan: "先にライセンスタイプを選択してください",
      installationIdRequiredValue: "必須",
      installationIdOptionalValue: "任意 · インストール前の相談可",
      licenseTypeLabel: "ライセンスタイプ",
      licenseTypePlaceholder: "ライセンスタイプを選択してください",
      licenseTypeHelper:
        "プランを選択すると、ユーザー数、機能制限、次のステップが表示されます。",
      licenseTypeOptions: licenseTypeOptions.ja,
      licensePlans: licensePlans.ja,
      selectedPlanLabel: "選択したプラン",
      seatLimitLabel: "ユーザー数",
      featureLimitLabel: "機能制限",
      seatsLabel: "シート数",
      seatsPlaceholder: "先にライセンスタイプを選択してください",
      seatsHelper: "ライセンスタイプを選択するとシート条件が表示されます。",
      notesLabel: "ご要望・補足",
      notesPlaceholder:
        "デプロイ環境やご導入予定時期など、担当チームへの補足事項をご入力ください。",
      marketingLabel:
        "QueryPie の最新ニュース、イベント、製品情報をメールで受け取ります。",
      privacyText: "QueryPie はプライバシーを大切にしています。",
      privacyTermsLabel: "利用規約",
      privacyTermsHref: getLocalePath(locale, "/terms-of-service"),
      privacyPolicyLabel: "プライバシーポリシー",
      privacyPolicyHref: getLocalePath(locale, "/privacy-policy"),
      salesPlanTitle: "スタンダード・エンタープライズライセンス",
      salesPlanDescription:
        "スタンダード・エンタープライズライセンスは営業チームがご案内します。デプロイ規模とご要件をお知らせいただければ、ライセンス発行と導入の手順をご案内します。",
      salesPlanCta: "お問い合わせ",
      submitLabel: "申請する",
      submittingLabel: "送信中...",
      errorMessage:
        "申請を完了できませんでした。もう一度お試しいただくか、support@querypie.com までお問い合わせください。",
      errorServiceUnavailable:
        "ライセンス発行サービスを一時的にご利用いただけません。しばらくしてから再度お試しいただくか、support@querypie.com までお問い合わせください。",
      successTitle: "申請を受け付けました。",
      successDescription:
        "AI Gateway にご関心をお寄せいただき、ありがとうございます。\nコミュニティライセンスを自動発行し、ご登録のメールアドレス宛に送信しました。",
      successButton: "AI Gateway へ移動",
      backHref: getLocalePath(locale, "/ai-gateway"),
    },
  } satisfies Record<Locale, AiGatewayLicensePageCopy>;

  return copies[locale];
}
