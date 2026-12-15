# 리드 수집과 콘텐츠 게이팅

## 폼별 진입점

| 폼 | 대표 경로 | API | 상세 문서 |
|---|---|---|---|
| Contact Us | `/{locale}/contact-us` | `/api/contact-us` | [문의 폼·API](contact-us-api.md) |
| Community License | `/{locale}/community-license`, `/{locale}/querypie/license/community/apply` | `/api/community-license` | [신청·발급](community-license.md) |
| 콘텐츠 게이팅 | Demo·Resources 상세의 제한 본문·PDF | `/api/downloads/content` | 아래 설명 |

표의 경로는 내부 locale 경로이며, 호스트별 공개 표기는 [도메인 라우팅](site-domain-routing.md)을 따른다. 폼의 UTM 캡처·변환은 [UTM](utm-attribution.md)에서 관리한다.

## 콘텐츠 게이팅·다운로드

| 파일 | 역할 |
|---|---|
| `src/components/forms/ContentLeadForm.tsx` | 폼 상태·제출·성공 후 이동 |
| `src/copy/contact.ts` | Contact Us와 공유하는 필드 copy |
| `src/features/content/gating.ts` | 언락 쿠키 이름·판정 |
| `src/app/api/downloads/content/route.ts` | 언락·다운로드 요청 처리 |
| `src/features/deskpie/lead.ts` | 공용 DeskPie Lead 전송 |

Contact Us 필드 copy를 공유하되 `message`는 받지 않는다. 클라이언트는 필수값과 제품·서비스 1개 이상 선택을 확인한다.

### 모드

| 모드 | 성공 응답 | 클라이언트 동작 |
|---|---|---|
| `download` | `{ downloadUrl, previewUrl }` | 다운로드, PDF 미리보기 창 이동, `returnUrl` 복귀 |
| `unlock` | `{ unlocked: true }`와 언락 쿠키 | 게이팅 오버레이 제거·PDF 버튼 활성화 |

### 서버 처리

1. `form`과 모드별 payload를 검증한다. download는 `attachmentUrl`, `attachmentFileName`, `returnUrl`, `pdfPreviewUrl`이 필요하다.
2. `contentId`, `section`이 있으면 실제 게시 상태와 PDF 첨부를 재확인한다.
3. 이메일 도메인의 MX를 확인한다. 실패하면 HTTP 400을 반환한다.
4. DeskPie 설정이 있으면 `CONTENT_GATING` payload를 Next.js `after()`로 전송한다.
5. Slack 설정이 있으면 `Gating Form To Unlock/Download Document` 알림을 보낸다.
6. 모드별 응답을 반환한다. download URL은 `/api/downloads/file` 프록시를 사용한다.

DeskPie·Slack은 설정이 없거나 전송이 실패해도 제출 성공을 유지한다. 클라이언트는 `invalid_email`, `missing_required_fields`, `content_unavailable`, `download_unavailable`, `server_error` 등의 `errorCode`를 locale별 문구로 표시한다.

### 언락 상태

쿠키는 `querypie_content_unlocked_{id}`이며 ID의 특수문자는 `_`로 치환한다. 유효기간 30일, `httpOnly: false`, `sameSite: lax`로 설정한다. `hasUnlockedContentAccess(value)`가 `"true"`를 확인한다.

제출 전 PDF 버튼은 확인창을 거쳐 폼으로 스크롤하고, 제출 후에는 PDF를 새 창으로 연다.

## 공용 외부 연동 설정

DeskPie·Slack 변수는 [Contact Us 환경변수](contact-us-api.md#환경변수)를 공유한다. 라이선스 발급의 실패 처리는 [Community License](community-license.md)를 따른다. Turnstile은 Contact Us 설정이며 콘텐츠 게이팅에 적용되는 것으로 해석하지 않는다.

Preview 설정 예시는 [staging-lead-form.env.example](staging-lead-form.env.example)을 참고한다. non-production 폼 알림 채널은 `SLACK_CHANNEL_ALERT_WEBSITE_FORM_SUBMISSION_TESTING`으로 지정한다.
