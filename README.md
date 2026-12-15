# corp-web-v2

QueryPie 회사 웹사이트입니다. 영어·한국어·일본어 제품 소개와 Demo, Resources, News, Plans, Legal을 제공하며, `/admin`에서 관리형 콘텐츠를 편집합니다.

Next.js App Router 15 · React 19 · TypeScript · Tailwind CSS · Tiptap · Vitest를 사용합니다. 정확한 버전과 명령은 [package.json](package.json)에서 관리합니다.

## 로컬 실행

CI와 같은 Node.js 22와 npm을 사용합니다.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

`.env.local`이 이미 있으면 복사 명령을 생략하고 필요한 값만 병합합니다. 환경변수별 용도는 [.env.example](.env.example), 외부 연동 설정은 [문서 목록](docs/README.md)에서 확인합니다.

- 사이트: `http://localhost:3000`
- Admin: `http://localhost:3000/admin`

## 주요 경로

| 경로 | 역할 |
|---|---|
| `src/app` | 공개·Admin·API 라우트 |
| `src/components` | UI·섹션·페이지 구현 |
| `src/copy` | 정적 문구와 metadata copy |
| `src/features` | 조회·저장·라우팅·외부 연동 |
| `src/content` | CMS 콘텐츠와 Legal 원본 |
| `src/constants` | locale·메뉴·제품 경로 등 설정 |
| `public` | 이미지·영상·다운로드 자산 |

## 검증

변경 범위에 맞게 선택해서 실행합니다. 간단한 수정의 검증 생략·간소화 기준은 [작업 지침](AGENTS.md#검증)을 따릅니다.

```bash
npm run typecheck
npm run test:run
npm run build
```

build는 dev 서버를 중지한 상태에서 실행하고 typecheck와 동시에 실행하지 않습니다.

컴포넌트 사용처는 `npm run audit:components`, 미사용 자산 후보는 `npm run audit:public-assets`로 점검합니다.

개발 작업 규칙은 [AGENTS.md](AGENTS.md), 구조·기능·배포 설명은 [docs](docs/README.md)에서 관리합니다. `CLAUDE.md`는 같은 작업 지침을 참조합니다.
