# 작업 지침

QueryPie 회사 웹사이트와 보조 Admin CMS 저장소입니다. 공개 사이트와 CMS가 같은 콘텐츠 원본을 사용합니다.

## Git

- 작업 브랜치는 최신 `origin/main`에서 만듭니다. `main`에 직접 수정·push하지 않습니다.
- 커밋 메시지·PR 제목·설명은 한국어로 작성합니다.
- PR은 개인 GitHub 계정으로 생성합니다.
- PR 승인·병합은 사람이 수행합니다. PR 닫기는 사용자의 명시적 요청이 있을 때만 합니다.

## 구현 경계

- 정적 문구·metadata copy는 `src/copy`, 저장·조회·브라우저 상태·경로 계산은 `src/features`에 둡니다.
- `src/app`은 locale 확인, metadata 생성, 데이터 조회, 페이지 연결을 담당합니다. 내부 모듈 import는 `@/` alias를 우선합니다.
- UI primitive → 공유 섹션·폼·콘텐츠 UI → 페이지 전용 구현 순으로 기존 코드를 찾습니다. 배치는 [컴포넌트 구조](docs/reference/component-architecture.md)를 따릅니다.
- 메뉴 이동만으로 공개 URL이나 구현 폴더를 바꾸지 않습니다. 제품·서비스 링크는 `getOfferingHref()`, 콘텐츠 링크는 `getPublicListHref()`·`getPublicDetailHref()`를 사용합니다.
- locale은 `en / ko / ja`입니다. 호스트별 locale·URL 처리는 [도메인 라우팅 명세](docs/reference/site-domain-routing.md)와 기존 헬퍼를 따릅니다. 호스트 판별을 새로 복제하지 않습니다.
- 일본어 홈은 별도 `JapanHomePage`를 유지합니다. 차이를 공통 `HomePage`의 locale 조건문으로 누적하지 않습니다.
- 일반 UI 아이콘은 `lucide-react`를 사용합니다. 장식용은 `aria-hidden`, 아이콘만 있는 버튼·링크는 `aria-label`을 적용합니다. 브랜드·제품 자산과 다이어그램은 예외입니다.
- 콘텐츠 변경은 Admin과 공개 화면의 데이터 일치를 확인합니다. 저장 구조와 Legal 버전 관리는 [콘텐츠 관리](docs/reference/content-management.md)를 따릅니다.

## 검증

- 문구·링크·스타일·문서 등 간단한 수정은 테스트·빌드를 생략하고 diff·관련 링크·화면 등 필요한 부분만 확인합니다.
- 로직 변경은 관련 테스트·타입 검사를 우선하고, 영향이 넓을 때만 전체 테스트를 실행합니다.
- build는 라우팅·의존성·서버/클라이언트 경계 등 빌드 영향이 있는 변경에 한해 실행합니다.
- build는 dev 서버·typecheck와 동시에 실행하지 않습니다.
- 로컬 서버는 3000번만 사용합니다.
- 레이아웃 변경 시 한국어·일본어 줄바꿈과 모바일 overflow를 확인합니다.

## 작업별 참조

전체 문서 목록과 담당 범위는 [docs](docs/README.md)에 있습니다. 관련 문서만 읽습니다.

| 작업 | 먼저 볼 곳 |
|---|---|
| 페이지·공용 UI | [컴포넌트 구조](docs/reference/component-architecture.md), [페이지·URL](docs/reference/page-architecture.md) |
| GNB·푸터 | `src/constants/navigation.ts`, `src/copy/*Navigation.ts` |
| CMS·콘텐츠 | [콘텐츠 관리](docs/reference/content-management.md), `src/features/content/config.ts` |
| 리드폼·UTM | [리드폼](docs/reference/lead-capture-forms.md), [UTM](docs/reference/utm-attribution.md) |
| AI 상담 | [연결·검증·진단](docs/reference/ai-product-chat-test.md) |
| 배포·로그 | [배포·조회 명령](docs/reference/vercel-deployment.md) |
