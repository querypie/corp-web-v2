# Vercel 배포

## 환경과 배포 소스

| 환경 | 접속 주소 | 트리거 |
|---|---|---|
| Development | `http://localhost:3000` | `npm run dev` |
| Preview | main: `stage.querypie.com`, `stage-v2.querypie.com`, `stage-v2.querypie.ai` / PR: 배포별 Vercel URL | main push / PR open·sync |
| Production | `www.querypie.com`, `querypie.ai` | `workflow_dispatch` |

Stage·Staging은 `main`의 Preview Deployment를 뜻한다. 별도 custom staging 환경이나 stage 브랜치는 사용하지 않는다. PR 배포도 같은 Preview 환경을 사용한다.

Vercel Production Branch는 `release`이며 Git 자동 배포는 `vercel.json`에서 비활성화한다. 배포는 GitHub Actions가 수행한다.

호스트별 locale·정규 도메인·redirect 정책은 [도메인 라우팅 명세](site-domain-routing.md)에서 관리한다. Production 별칭은 Vercel에서 정규 도메인으로 연결하고, Preview 도메인은 각각 직접 서비스한다.

## 워크플로우

| 파일 (`.github/workflows/`) | 역할 |
|---|---|
| `ci.yml` | main 대상 PR의 build·typecheck·전체 테스트. Node.js 22 사용 |
| `deploy-preview.yml` | PR open·sync 또는 수동 실행으로 PR Preview 배포 |
| `deploy-staging.yml` | main push 또는 수동 실행으로 항상 main을 Preview에 배포 |
| `deploy-production.yml` | 입력 `BRANCH`(기본 main)를 release로 갱신한 뒤 Production 배포 |
| `delete-deploy.yml` | 삭제된 브랜치의 Preview 배포 정리 |

main Preview는 `preview-main`, PR은 PR 번호·브랜치별 concurrency 그룹에서 이전 실행을 취소한다.

### Production

1. 입력 브랜치와 원격 release를 fetch한다.
2. checkout의 `GITHUB_TOKEN`과 `contents: write` 권한으로 release를 `--force-with-lease` 갱신한다.
3. `TARGET_ENV=production`, `BRANCH=release`로 배포한다.

release 준비와 배포는 하나의 concurrency 그룹에서 직렬화하며 실행 중인 배포를 취소하지 않는다. release 갱신 실패 시 배포하지 않는다. 배포 실패 시 이미 갱신한 release는 유지되므로, 실제 서비스 버전은 Vercel의 현재 Production SHA로 확인한다.

롤백에서는 release가 non-fast-forward로 갱신될 수 있다. 브랜치 보호 규칙 변경 시 이 동작을 고려한다. release는 개발·일반 PR 병합용 브랜치로 사용하지 않는다.

## 배포 스크립트와 설정

`scripts/deploy/index.js`는 `@vercel/sdk`로 gitSource(`querypie/corp-web-v2`, ref: `BRANCH`) 배포를 생성하고 5초 간격으로 상태를 조회한다. 기본 제한은 20분이며 `DEPLOY_POLL_TIMEOUT_MS`로 조정한다. 취소된 배포만 15초 후 1회 재시도한다. Preview 삭제는 `delete-deploy.js`가 담당한다.

| 설정 | 관리 위치 |
|---|---|
| 팀·프로젝트 ID | 각 배포 workflow |
| 프레임워크·설치·빌드·리전·Git 배포 설정 | `vercel.json` |
| `VERCEL_TOKEN` | querypie organization secret |
| 환경변수·도메인·브랜치별 alias | Vercel Project |

Stage 세 도메인은 Preview / main에 연결하며 배포 후 자동으로 alias가 갱신된다. 배포 스크립트에서 별도 alias 명령을 추가하지 않는다.

Vercel 시스템 도메인(`corp-web-v2.vercel.app`, `corp-web-v2-querypie.vercel.app`, `corp-web-v2-git-main-querypie.vercel.app`, PR별 URL)은 배포 확인용이다. 과거 `corp-web-v2-env-staging-querypie.vercel.app`을 현재 Stage로 사용하지 않는다.

## DNS와 도메인 연결

| Hosted Zone | Terraform 저장소·파일 |
|---|---|
| `querypie.com` | `chequer-io/cloud-platform` → `terraform/aws/chequer-inc/record_querypie_com.tf` |
| `querypie.ai` | `chequer-io/aws-resource` → `tf/account_shared/record_querypie_ai.tf` |

정규·별칭 FQDN 모두 Vercel Project에 등록한다. apex는 Vercel이 안내하는 apex 레코드, 서브도메인은 안내된 CNAME을 Route53에 반영한다. 아래는 기존 등록값이며 변경 전 Vercel의 현재 안내와 대조한다.

| 이름 | 등록된 CNAME 대상 |
|---|---|
| `www.querypie.com`, `stage.querypie.com` | `30b9851d69a3855d.vercel-dns-016.com.` |
| `www-v2.querypie.com`, `www-v2.querypie.ai`, `stage-v2.querypie.com`, `stage-v2.querypie.ai` | `82199b027e940a05.vercel-dns-016.com.` |

`_vercel.querypie.com`의 기존 소유 인증 TXT:

- `vc-domain-verify=www-v2.querypie.com,a044783bea27666ce9d8`
- `vc-domain-verify=stage-v2.querypie.com,030aee6c0d76e6de9a8c`

`querypie.ai`는 QueryPie Vercel 팀 소유로, 기존 stage-v2·www-v2 서브도메인 등록 시 추가 인증 TXT가 필요하지 않았다. 신규 등록은 현재 Vercel 안내를 따른다.

기존 DNS 변경: [cloud-platform #610](https://github.com/chequer-io/cloud-platform/pull/610), [aws-resource #768](https://github.com/chequer-io/aws-resource/pull/768).

## 환경변수

Preview 공통 값은 PR과 main이 사용하며, Preview / main 범위 값이 있으면 main에서 우선한다. 실제 등록값은 `vercel env ls`로 확인한다. Development는 `sensitive`를 지원하지 않으므로 로컬 pull이 필요한 값은 `encrypted`로 등록한다.

기능별 변수와 실패 시 동작은 담당 문서에서 관리한다.

- [AI 상담](ai-product-chat-test.md): 환경별 Partner Portal token, 활성화 정책
- [Contact Us](contact-us-api.md): Turnstile·DeskPie·Slack
- [Community License](community-license.md): 발급 API·Slack
- [리드폼](lead-capture-forms.md): 콘텐츠 게이팅과 Preview 설정 예시

AI 상담은 모든 환경에서 외부 접근 가능한 Production Partner Portal을 사용한다. 사내 Dev Partner Portal과 `licensepie.dev.querypie.io`는 Vercel에서 접근할 수 없다. CMS 번역은 별도 `CMS_TRANSLATION_*` 설정이며 [.env.example](../../.env.example)을 참고한다.

기존 `.env.local`이 있으면 임시 gitignored 파일로 받은 뒤 필요한 값만 병합한다.

```bash
vercel env pull .env.vercel-development.local --environment=development
```

새 파일을 만드는 경우에만 `.env.local`을 직접 대상으로 사용할 수 있다. 비밀 값은 문서·커밋·로그에 기록하지 않는다.

## CLI 조회

프로젝트는 `corp-web-v2`, 팀 slug는 `querypie`다. `.vercel/project.json`의 연결 대상을 확인하고, 다른 팀이 선택돼 있으면 `--scope querypie`를 명시한다. 인증은 기존 QueryPie 팀의 `VERCEL_TOKEN`을 사용하며 값을 출력하지 않는다. 인증 실패 시 계정·팀·토큰 설정을 확인한다.

```bash
# Stage: Preview 환경의 main 브랜치
vercel logs --environment preview --branch main --level error --since 1h
vercel logs --environment production --level error --since 1h --expand

# 특정 오류·배포
vercel logs --environment preview --search 'community-license' --since 24h --expand
vercel inspect <deployment-id-or-url>

# 배포·설정
vercel ls --environment preview
vercel ls --environment production
vercel env ls
vercel domains ls
```

로그는 필요한 기간·환경·브랜치로 제한하며, 비밀정보와 문의·대화 본문을 응답에 그대로 옮기지 않는다. 토큰 발급·설정 변경·재배포는 조회 작업에 포함하지 않는다.
