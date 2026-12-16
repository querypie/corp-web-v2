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
- 아카이브 영상이 있는 지난 이벤트는 Admin 이벤트 편집 화면에서 `이벤트 아카이브로 목록에 표시`를 켭니다(`eventArchive: true`). 이벤트 목록은 `개최 예정 이벤트`와 `이벤트 아카이브` 영역으로 나뉘며, 아카이브 영역에는 시청 가능한 영상이 있다는 안내를 함께 표시합니다. 아카이브 이벤트는 주목 배너와 홈 팝업 대상이 될 수 없습니다.
- 상태 전환은 수동입니다. 제목·게시일이나 본문 내 영상 링크의 유무로 자동 판단하지 않습니다. 반복 개최·다회차 이벤트는 마지막 회차가 종료된 뒤 확인합니다.

### 주목 이벤트 배너와 홈 팝업

- Admin의 이벤트 편집 화면에서 `이벤트 목록 주목 배너 표시`를 켜고 `최종 행사 종료 (일본 시간)`를 설정합니다. 여러 회차는 마지막 회차의 종료 시각을 입력합니다. 저장된 값은 `eventFeatured`와 timezone이 포함된 `eventEndsAt`입니다.
- 공개·노출 중인 이벤트만 후보가 됩니다. 주목 설정이 켜져 있고 종료 전인 이벤트 중 목록에서 가장 앞선 1개를 크게 표시하며, 그동안 일반 카드의 중복 노출은 제거합니다.
- 설정을 끄거나 종료 시각이 되면 배너 제목·영역·여백 전체가 사라지고 일반 목록으로 돌아갑니다. 열린 페이지와 캐시된 페이지에서도 브라우저 시각으로 다시 확인합니다. 기간 종료는 콘텐츠의 공개 상태를 변경하지 않습니다.
- 홈 팝업은 종료된 이벤트를 제외합니다. 종료 시각이 없는 기존 이벤트도 팝업 후보에서 제외하여 지난 신청 페이지가 다시 강조되지 않게 합니다. 일반 뉴스·블로그 공지는 기존 방식으로 표시됩니다. 종료 시각을 설정하면 개최 전 이벤트는 다시 후보가 됩니다.
- 이벤트 설정 저장 시 공개 목록과 홈 캐시를 갱신합니다. 아카이브 추가 후의 일반 목록 재공개는 위 수동 운영을 따릅니다.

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
