# Contact Us API 레퍼런스

`/contact-us` 페이지 폼 제출 기능의 설계 및 동작 방식.

다른 리드폼은 [리드 수집](lead-capture-forms.md), UTM 쿠키와 필드 변환은 [UTM](utm-attribution.md)을 참조한다.

---

## 폼과 구현 위치

| 파일 | 역할 |
|---|---|
| `src/copy/contact.ts` | locale별 필드·선택지·제품 옵션·메시지 (`getContactPageCopy`) |
| `src/components/pages/contact/ContactUsPage.tsx` | 서버 페이지 |
| `src/components/pages/contact/ContactForm.tsx` | 클라이언트 폼 상태·제출 |
| `src/components/forms/ContactFormParts.tsx` | 공유 필드·개인정보 안내 |
| `src/app/api/contact-us/route.ts` | API 처리 |

브라우저 폼은 이름·성·이메일·회사·부서/직책, 문의 종류·도입 예정 시기·제품 1개 이상·문의 내용을 요구한다. 전화번호와 마케팅 동의는 선택이다. 아래 API 표의 필수 여부는 서버 검증 기준이며 폼의 제출 조건과 구분한다. 비즈니스 이메일 도메인 차단은 비활성화돼 있다.

---

## 아키텍처

```
브라우저 방문
  → UtmCapture (Client Component, 레이아웃 전역 등록)
      → utm-attribution 쿠키에 first-touch / last-touch 기록

폼 제출
  → ContactForm (Client Component)
      → readUtmCookie()로 attribution 쿠키 읽기
      → POST /api/contact-us
          → Turnstile 검증 → MX 검증 → XSS 필터링 → DeskPie Lead API (after hook, best-effort) → Slack 알림 (best-effort)
          → { success: true } 또는 { success: false, errorMessage }
```

`ContactUsPage`는 Server Component으로 히어로 카피를 렌더링하고, 폼 상태는 `ContactForm` Client Component가 관리한다.

모든 언어의 문의 폼에서 Aru가 제품 목록의 첫 번째 항목으로 표시된다. 항목명은 한국어 `업무 지원 AI 에이전트 - Aru`, 영어 `AI Agent for Work - Aru`, 일본어 `業務を支援するAIエージェント - Aru`다. Aru 사이트의 도입문의 CTA가 사용하는 `utm_source=aru`로 `/{locale}/contact-us`에 방문하면 해당 언어의 Aru 항목이 기본 선택된다. 기존 `/{locale}/company/contact-us` 링크도 redirect 후 같은 쿼리를 유지한다. 일반 방문에는 기본 선택을 적용하지 않으며, 사용자는 선택을 해제하거나 다른 제품을 함께 선택할 수 있다. Aru 제품명은 다른 제품과 동일하게 Slack 및 DeskPie의 `Description`에 전달된다.

---

## API: `POST /api/contact-us`

### 요청 본문

| 필드 | 타입 | 필수 |
|------|------|------|
| `firstName` | string | ✅ |
| `lastName` | string | ✅ |
| `email` | string | ✅ |
| `company` | string | ✅ |
| `departmentTitle` | string | ✅ |
| `phoneNumber` | string | — |
| `inquiryType` | string | — |
| `plannedImplementationDate` | string | — |
| `products` | string[] | — |
| `message` | string | — |
| `marketingConsent` | boolean | — |
| `utmAttribution` | string | — (URL-encoded JSON, `readUtmCookie()` 반환값) |
| `turnstileToken` | string | Turnstile이 활성화된 환경에서 필수 |

### 처리 순서

1. **필수 필드 검증** — `firstName`, `lastName`, `email`, `company`, `departmentTitle` 중 누락 시 `400`.
2. **Turnstile 검증** — Preview·Production에서는 두 키가 필수이며 Cloudflare Siteverify API 검증을 통과해야 한다. 로컬에서는 두 키가 없을 때 검증을 건너뛴다. 토큰 누락·검증 실패·키 설정 오류는 `400`으로 처리하며 검증 요청은 5초로 제한한다.
3. **MX 레코드 검증** — 이메일 도메인의 MX 레코드 확인. 실패 시 2초 딜레이 후 에러 반환 (brute-force 완화).
4. **XSS 필터링** — 모든 문자열 필드에 적용.
5. **DeskPie Lead API 전송** (best-effort) — `DESKPIE_API_BASE_URL`, `DESKPIE_API_KEY`가 모두 있으면 Next.js `after()`로 전송한다. 실패해도 에러 로그만 남긴다.
6. **Slack 알림** (best-effort) — 환경변수가 없거나 전송에 실패해도 에러 로그만 남기고 성공 응답 유지.
7. **성공 응답** — `{ success: true }`.

### 설계 결정: 외부 sink는 best-effort

DeskPie는 리드 저장용 외부 sink이고 Slack은 운영 알림 경로다. 둘 중 하나가 일시 실패해도 사용자의 Contact Us 제출 UX를 깨지 않기 위해 모두 best-effort로 처리한다.

### Lead payload 필드 매핑

DeskPie API는 기존 lead field name과 호환되는 payload를 받는다. Slack 알림도 같은 payload를 사용하므로 기존 알림 필드명이 유지된다.

| 요청 필드 | 전달 필드 | 비고 |
|-----------|----------------|------|
| `firstName` | `FirstName` | |
| `lastName` | `LastName` | |
| `email` | `Email` | |
| `company` | `Company` | 빈 값이면 `"None"` |
| `departmentTitle` | `Title` | |
| `phoneNumber` | `MobilePhone` | 값이 있을 때만 포함 |
| `inquiryType` | `Objective__c` | |
| `message` | `Questions__c` | |
| `products` + `plannedImplementationDate` | `Description` | `"Product: ...\nPlannedImplementationDate: ..."` |
| `marketingConsent` | `HasOptedInMarketing__c` | Slack 표시 항목에서는 제외 |
| referer 헤더 | `Referrer_URL__c` | Slack에는 `RequestURI`로 표시 |
| UTM attribution | `pi__utm_*__c`, `pi__first_touch_url__c` | `buildLeadUtmFields()` 변환 결과 |
| processType | — | DeskPie 전송 시 항상 `"LEAD_MS"` |

### 응답 형태

| 상황 | HTTP | 본문 |
|------|------|------|
| 필수 필드 누락 | 400 | `{ success: false, errorCode: "missing_required_fields", errorMessage: "Required fields are missing." }` |
| MX 레코드 없음 | 200 | `{ success: false, errorCode: "invalid_email", errorMessage: "Please enter a valid email address." }` |
| DeskPie 환경변수 미설정 | 200 | `DESKPIE_API_BASE_URL`, `DESKPIE_API_KEY` 중 하나라도 없으면 DeskPie 연동 skip, `{ success: true }` |
| DeskPie 실패 | 200 | 에러 로그만 남기고 `{ success: true }` |
| Slack 환경변수 미설정 | 200 | Slack 알림 skip, `{ success: true }` |
| Slack 실패 | 200 | 에러 로그만 남기고 `{ success: true }` |
| 성공 | 200 | `{ success: true }` |

---

## 환경변수

| 변수 | 필수 여부 | 미설정 시 동작 |
|------|-----------|--------------|
| `SLACK_BOT_OAUTH_TOKEN` | 선택 | Slack 알림 skip |
| `SLACK_CHANNEL_ALERT_WEBSITE_BUSINESS_INQUIRIES` | 선택 | Slack 알림 skip |
| `SLACK_CHANNEL_ALERT_WEBSITE_FORM_SUBMISSION_TESTING` | 선택 | non-production에서 미설정 시 `C083Y0300M7` fallback |
| `DESKPIE_API_BASE_URL` | 선택 | DeskPie 단계 skip |
| `DESKPIE_API_KEY` | 선택 | DeskPie 단계 skip |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Preview·Production 필수 | 미설정 시 브라우저 위젯 비활성화; Preview·Production의 API 요청은 거부 |
| `TURNSTILE_SECRET_KEY` | Preview·Production 필수 | Preview·Production에서는 키가 없으면 거부한다. 로컬에서 두 키가 모두 없으면 검증을 건너뛰며, 한쪽만 있으면 거부한다. |

Cloudflare 계정 정보와 Turnstile 환경변수는 [1Password 항목](https://start.1password.com/open/i?a=W2QE5422ENEWNN6FOEG6XAW6VY&v=6pb3pjtcelwh4r7xjhvm23qcwa&i=h3hwo4craznlpablziv4myfstq&h=chequer.1password.com)을 참고한다. 실제 키 값은 저장소에 기록하지 않는다. Vercel의 Production과 Preview에는 해당 환경의 Site Key와 Secret Key를 함께 설정하고, 변경 후 새로 배포한다. Site Key는 빌드 시 클라이언트에 반영된다.

Turnstile 검증은 Siteverify 응답의 `success`와 `hostname`을 함께 확인한다. `hostname`은 요청의 `x-forwarded-host`와 `host` 후보 중 하나와 일치하면 통과하며, 포트·대소문자·trailing dot은 정규화한다. 응답에 `hostname`이 없거나 후보와 모두 다르면 `turnstile_failed`로 거부한다. 위젯 스크립트가 로드되지 않으면 클라이언트는 15초 후 렌더링 재시도를 중단하고 안내 문구를 표시한다.

Slack 알림 채널 선택은 Community License, 콘텐츠 게이팅 폼과 같은 resolver를 공유한다.

---

## 클라이언트 제출 흐름 (ContactForm)

```
handleSubmit()
  → status = "submitting"
  → utmAttribution = readUtmCookie()
  → Turnstile 토큰 수집 (활성화 환경)
  → POST /api/contact-us
  → success:true  → status = "success"  (성공 화면)
  → success:false → status = "error"    (errorCode를 locale별 사용자 문구로 변환)
  → 빈 응답 / JSON 파싱 실패 → status = "error" (locale별 서버 오류 문구 표시)
  → 네트워크 오류 → status = "error"    (locale별 네트워크 오류 문구 표시)
```

클라이언트는 서버의 영문 `errorMessage`를 그대로 노출하지 않는다. `errorCode`를 기준으로 `en / ko / ja` 안내 문구를 표시하고, 알 수 없는 오류는 locale별 일반 실패 문구로 fallback한다.

서버 API는 UTM 변환 함수를 `src/features/utm/attribution.ts`에서 직접 가져온다. 이 공용 파일에는 `"use client"` 선언이나 브라우저 훅이 없다. 쿠키 읽기와 캡처 훅은 클라이언트 전용 `src/features/utm/utm.ts`에 둔다. 서버에서 클라이언트 전용 파일의 함수를 호출하면 UTM 쿠키가 포함된 제출이 500으로 실패할 수 있다.

### 성공 화면 UX

| Locale | 제목 | 버튼 | 이동 경로 |
|--------|------|------|----------|
| EN | Submission Complete | Go to Home | `/{locale}` |
| KO | 제출이 완료되었습니다. | 홈으로 이동 | `/{locale}` |
| JA | 送信が完了しました。 | ホームに戻る | `/{locale}` |

---

## 테스트

| 파일 | 범위 |
|------|------|
| `src/features/utm/utm.test.ts` | UTM 순수함수 + `readUtmCookie` 유닛 테스트 |
| `src/app/api/contact-us/route.test.ts` | API Route 통합 테스트 (Slack/DeskPie mock 포함) |
| `src/components/pages/contact/ContactForm.test.tsx` | ContactForm 컴포넌트 렌더링·제출·상태 테스트 |
