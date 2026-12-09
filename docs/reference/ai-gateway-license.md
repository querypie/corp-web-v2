# AI Gateway License 신청

## 화면과 API

| 항목 | 값 |
|---|---|
| 신청 화면 | `/{locale}/ai-gateway/license` |
| 신청 API | `POST /api/ai-gateway-license` |
| DeskPie 발급 API | `POST /api/v1/public/aig-test-licenses` |
| DeskPie 발급 클라이언트 | `src/features/ai-gateway-license/deskpie-license-service.ts` |

Community는 설치 ID만 필수이며, 좌석은 입력받지 않고 5로 고정해 DeskPie AIG Test License API를 호출한다. Standard·Enterprise는 이 화면에서 폼을 제공하지 않고 `/contact-us?inquiry=pricing&product=aig`로 안내한다. Standard·Enterprise의 발급·Slack 핸드오프는 구현 범위에 포함하지 않는다.

Plans의 QueryPie AIG 탭에서 Community는 설치 문서 quickstart(영문 `/self-hosted/install/quickstart/`, 한국어·일본어 `/self-hosted/{ko|ja}/install/quickstart/`)로, Standard·Enterprise는 Contact us로 이동한다. 설치 문서의 License 행과 bootstrap 2단계에서 이 신청 화면으로 오는 링크를 제공한다.

## 환경변수

| 이름 | 설명 |
|---|---|
| `DESKPIE_API_BASE_URL` | Dev E2E에서는 `https://deskpie.dev.querypie.io` |
| `DESKPIE_API_KEY` | DeskPie public API key (`op://Dev/DESKPIE_SECRET/APP_API_KEY`) |
| `AIG_LICENSE_E2E_TYPE` | Dev E2E 전용. `commercial` 또는 `poc`로 덮어쓴다. Production에서는 무시된다. |
| `AIG_LICENSE_E2E_RETURN_CERTIFICATE` | Dev E2E 전용. API 응답에 발급된 PEM을 포함한다. Production에서는 무시된다. |

## 로컬 E2E

스텁 DeskPie로 폼부터 서버 라우트까지 검증한다.

```bash
npm run test:e2e
```

실제 Dev DeskPie로 발급까지 검증한다.

```bash
DESKPIE_API_KEY="$(op read 'op://Dev/DESKPIE_SECRET/APP_API_KEY')" \
E2E_DESKPIE_BASE_URL='https://deskpie.dev.querypie.io' \
npm run test:e2e
```

테스트는 `test-results/ai-gateway-license-community-success-ko.png`에 성공 화면을 남긴다.

## 현재 제약

- DeskPie Dev AIG Test License API는 `commercial`·`poc`만 받고 항상 `enterprise` plan 인증서를 발급한다. Community 자동 발급을 실제로 지원하려면 DeskPie에 Community 타입·plan 발급 경로가 먼저 필요하다.
- 로컬 E2E는 이 제약을 우회하기 위해 `AIG_LICENSE_E2E_TYPE=commercial`을 사용한다. 이 인증서는 테스트용이며 Community 플랜을 의미하지 않는다.
- Dev DeskPie 테스트 API는 발급 결과를 저장하거나 이메일을 보내지 않는다. 커뮤니티 자동 발급 메일은 별도 구현이 필요하다.
- Standard·Enterprise의 Slack 발급 절차는 이번 범위가 아니다.
