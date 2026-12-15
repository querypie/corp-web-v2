# 문서 안내

프로젝트 실행은 [README](../README.md), 코딩 에이전트의 작업 규칙은 [AGENTS.md](../AGENTS.md)를 따릅니다. 아래 문서는 각 주제의 상세 기준입니다.

| 주제 | 문서 | 담당 범위 |
|---|---|---|
| 구현 구조 | [컴포넌트 구조](reference/component-architecture.md) | 컴포넌트 배치·재사용·서버/클라이언트 경계 |
| 페이지 | [페이지와 URL](reference/page-architecture.md) | 제품·서비스 경로, 메뉴, 홈 구성, 이전 절차 |
| 도메인 | [사이트 도메인 라우팅](reference/site-domain-routing.md) | 호스트별 locale, redirect, canonical, sitemap |
| 콘텐츠 | [콘텐츠 관리](reference/content-management.md) | CMS 원본·읽기·저장·Legal 버전·SEO 진입점 |
| 콘텐츠 분류 | [ACP 실습 노트](reference/acp-lab-note-topics.md) | 주제 배정 기준 |
| 가격 | [가격표 원본](reference/pricing-source.md) | 제품·언어별 가격 copy의 소유 위치 |
| 리드폼 | [리드 수집](reference/lead-capture-forms.md) | 폼별 진입점과 콘텐츠 게이팅·다운로드 |
| 문의 | [Contact Us API](reference/contact-us-api.md) | 문의 폼·Turnstile·DeskPie·Slack |
| 라이선스 | [Community License](reference/community-license.md) | 신청·발급·외부 연동 |
| 유입 정보 | [UTM](reference/utm-attribution.md) | 쿠키·캡처·payload 매핑 |
| AI 상담 | [연결·검증](reference/ai-product-chat-test.md) | Hermes 계약·환경변수·Slack·서버 연결 진단 |
| 브라우저 오류 | [AI 상담 오류 진단](reference/ai-chat-client-diagnostics.md) | 오류 경계·클라이언트 로그·청크 오류 조사 |
| 배포 | [Vercel 배포](reference/vercel-deployment.md) | 환경·워크플로우·DNS·설정 확인 |

문서를 수정할 때는 담당 문서 한 곳을 갱신하고 다른 곳에서는 링크로 참조합니다. 메뉴 항목·버전·설정값은 코드에서 확인하며, 완료한 작업의 경과·일회성 통계는 상시 레퍼런스에 쌓지 않습니다.
