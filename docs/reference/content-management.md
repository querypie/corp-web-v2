# 콘텐츠 관리

## CMS 원본과 저장

관리형 Demo·Resources·News의 원본은 `src/content/{demo,resources,news}/**/cnt_xxxxxx/`입니다.

| 파일 | 내용 |
|---|---|
| `meta.json` | ID·slug·카테고리·게시 상태·locale별 메타데이터 |
| `en.html`, `ko.html`, `ja.html` | 공개 본문 |
| `*.tiptap.json` | Admin 편집기 원본 |

Admin 저장은 `/api/admin/content/state` → `src/features/content/authored.server.ts` → 원본 파일 순서입니다. 읽기 진입점은 `src/features/content/contentState.server.ts`, `src/features/content/data.ts`이며, 카테고리와 공개 경로는 `src/features/content/config.ts`, `publicPaths.ts`에서 관리합니다.

콘텐츠 변경 후 Admin과 공개 화면이 같은 원본을 읽는지 확인합니다. 공개 목록 누락은 게시 상태·locale 본문·`isPublishedContentVisible()`를, Admin 누락은 state API·`meta.json`·`clientStore.ts`를 확인합니다.

## 일본어 웨비나 공개 상태

- 개최 예정인 웨비나와 시청 가능한 아카이브 영상이 있는 웨비나는 공개 상태를 유지합니다.
- 개최가 끝났고 신청 안내만 남은 웨비나는 Admin에서 `hidden`으로 전환합니다. 원본 HTML·Tiptap·이미지는 삭제하지 않습니다. 비공개 상태는 목록뿐 아니라 공개 상세 페이지에도 적용됩니다.
- 아카이브를 추가할 때는 같은 콘텐츠의 본문에 영상 또는 시청 링크를 넣고, Admin에서 미리보기를 확인한 뒤 `published`로 전환합니다. 기존 ID·slug·게시일은 유지합니다.
- 상태 전환은 수동입니다. 제목·게시일이나 본문 내 영상 링크의 유무로 자동 판단하지 않습니다. 반복 개최·다회차 이벤트는 마지막 회차가 종료된 뒤 확인합니다.

## 개인정보처리방침

- 원본은 `src/content/legal/privacy-policy/{en|ko}/YYYY-MM-DD.md`입니다. 적용일별 파일을 추가하며 기존 버전을 덮어쓰지 않습니다.
- 최신 파일은 `/{locale}/privacy-policy`, 과거 버전은 `/{locale}/privacy-policy/YYYY-MM-DD`에서 제공합니다. 일본어는 영어 원본을 사용합니다.
- 버전·원본 조회는 `src/constants/privacyPolicy.ts`, Markdown 렌더링은 `src/features/legal/legalMarkdown.server.ts`에서 확인합니다. 호스트별 공개 URL 표기는 [도메인 라우팅](site-domain-routing.md)을 따릅니다.

## 관련 원본

| 내용 | 위치 |
|---|---|
| 정적 페이지 문구·metadata copy | `src/copy` |
| 가격 카드·비교표 | [가격표 원본](pricing-source.md) |
| ACP 실습 노트 주제 | [주제 분류](acp-lab-note-topics.md) |
| metadata·OG 이미지 | `src/features/seo/metadata.ts`, `ogImage.tsx`, `ogTitle.ts` |
| 전역 스타일·폰트 | `src/styles/globals.css`, `src/app/layout.tsx`, `src/app/[locale]/layout.tsx` |

이미지·다운로드 오류는 원본의 URL, `public/`의 파일, `next.config.ts`의 redirect를 대조합니다.
