# 컴포넌트 구조

## 배치 기준

| 경로 (`src/components/` 기준) | 책임 |
|---|---|
| `ui` | 도메인에 의존하지 않는 버튼·입력·선택 등 primitive |
| `layout` | GNB·Footer·Admin shell |
| `sections/common` | 여러 페이지에서 공유하는 CTA·제목·미디어 목록 등 섹션 |
| `sections` | `Home*`, `Aip*` 등 페이지·도메인 전용 섹션 |
| `content` | Tiptap·상세 본문·공유·게이팅·미리보기 |
| `forms` | 공유 폼과 필드 조각 |
| `site` | 쿠키·언어·테마·분석 등 사이트 전역 동작 |
| `pages/products`, `pages/services`, `pages/solutions` | 제품·서비스·활용 솔루션별 페이지 구현 |
| `pages/shared` | 페이지 간 공통 스타일과 작은 다이어그램 요소 |
| `pages/home/japan` | 일본 시장 전용 홈 |
| `admin` | CMS 관리 화면 |
| `mockups` | 제품 시연용 목업 |

페이지·서비스 경로와 홈의 언어별 구성은 [페이지와 URL](page-architecture.md)을 따릅니다.

## 재사용 기준

- UI primitive, layout, 공유 섹션·폼·콘텐츠 UI를 먼저 확인합니다. 페이지 전용 컴포넌트·스타일·테스트는 해당 페이지 폴더에 함께 둡니다.
- 공유 콘텐츠 상세는 `content/ContentDetailPage`, 공유 리드폼은 `forms/ContentLeadForm`을 사용합니다. 다른 페이지가 `pages/resources` 내부 구현에 의존하지 않도록 합니다.
- QEV·QLM의 공통 입력·연결선은 `pages/shared/AiAgentSource`, `DiagramConnector`를 사용합니다. 다른 제품의 전용 CSS를 직접 가져오지 않습니다.
- 공통 컴포넌트에 특정 페이지의 이미지·문구를 기본값으로 숨기지 않고 호출부에서 전달합니다.
- 한 번만 사용해도 독립적인 상호작용·상태·접근성 책임이 있으면 분리할 수 있습니다. 파일 크기나 사용 횟수만으로 분리·삭제하지 않습니다.

## 서버와 클라이언트 경계

정적 콘텐츠는 서버에서 렌더링하고 브라우저 상호작용 부분만 클라이언트로 분리합니다.
`FeatureMediaList`는 서버에서 텍스트·이미지를 구성하고, 영상이 있을 때만 `FeatureVideoPlayback`이 재생을 제어합니다. 영상 재생은 화면·탭 상태를 따르며 해제 시 이벤트와 재생 상태를 정리합니다.

## 사용처 점검

```bash
npm run audit:components
npm run audit:components -- --json
```

TypeScript AST로 `src`의 import·재수출·문자열 동적 import를 추적하며 테스트는 사용처 집계에서 제외합니다. 타입 import도 포함됩니다. 변수 기반 동적 로딩·외부 registry는 집계만으로 판단할 수 없으므로 삭제 전 실제 라우트와 문자열 참조를 확인합니다.
