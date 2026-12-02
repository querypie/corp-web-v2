/* The Korean source text lives in the tour HTML. Each row is Korean | English | Japanese. */
const aiGatewayTourCopy = (() => {
  const requested = new URLSearchParams(location.search).get('lang');
  const locale = requested === 'en' || requested === 'ja' ? requested : 'ko';
  const controls = {
    ko: { title: 'AI Gateway 소개 · 실제 화면', previous: '이전 장면', next: '다음 장면', select: '장면 선택', scene: n => `${n}번 장면` },
    en: { title: 'AI Gateway product tour', previous: 'Previous scene', next: 'Next scene', select: 'Select a scene', scene: n => `Scene ${n}` },
    ja: { title: 'AI Gateway 製品ツアー', previous: '前のシーン', next: '次のシーン', select: 'シーンを選択', scene: n => `シーン ${n}` },
  }[locale];

  const words = new Map();
  if (locale !== 'ko') {
    const column = locale === 'en' ? 1 : 2;
    // Captions, in playback order.
    const captions = `
지금|Today|現状
도구마다 키가 다르고, 모델도 비용도 제각각|Different tools, different keys, models, and costs|ツールごとにキーもモデルもコストもバラバラ
개인 키로 쓰는 Claude Code, 팀 공용 키의 Cursor, 개인 계정 ChatGPT. 누가 무엇을 얼마나 쓰는지 아무도 모릅니다.|Claude Code uses a personal key, Cursor uses a shared key, and ChatGPT runs on a personal account. No one can see who uses what or how much.|Claude Codeは個人キー、Cursorはチーム共有キー、ChatGPTは個人アカウント。誰が何をどれだけ使っているか把握できません。
회사 계정 하나로 들어갑니다|Sign in with one company account|会社のアカウントひとつでログイン
별도 가입도, 개인 API 키도 없습니다. 회사 SSO로 로그인하면 끝.|No separate signup or personal API key. Just sign in with company SSO.|個別の登録や個人のAPIキーは不要です。会社のSSOでログインするだけです。
프로젝트에 들어가면|Start in your team's project|チームのプロジェクトから開始
팀마다 프로젝트 하나. 모델, 키, 한도, 비용이 이 단위로 관리됩니다.|Give each team a project to manage its models, keys, limits, and costs.|チームごとにプロジェクトを作成し、モデル、キー、上限、コストを管理します。
모델 카탈로그|Model catalog|モデルカタログ
회사가 허용한 모델만 보입니다|See only the models your company approves|会社が許可したモデルだけを表示
Anthropic, OpenAI, Bedrock, Gemini, 사내 LLM. 프로바이더가 달라도 목록은 하나.|Anthropic, OpenAI, Bedrock, Gemini, and internal LLMs all appear in the same catalog.|Anthropic、OpenAI、Bedrock、Gemini、社内LLM。プロバイダーが違っても、カタログはひとつです。
어느 모델이든 같은 주소, 같은 방식|One endpoint for every model|すべてのモデルに同じエンドポイントで接続
모든 모델이 OpenAI 호환 API로 열립니다. 도구에서는 모델 이름만 고르면 됩니다.|Every model is available through an OpenAI-compatible API. Select the model name in your tool.|各モデルはOpenAI互換APIから利用できます。ツールではモデル名を選ぶだけです。
키는 본인이 직접 발급합니다|Create your own gateway key|ゲートウェイキーを自分で発行
프로바이더 키를 나눠 받을 필요가 없습니다. 프로젝트에서 내 키를 만들면 끝.|There's no need to share provider keys. Create your own key in the project.|プロバイダーのキーを共有する必要はありません。プロジェクト内で自分のキーを発行できます。
이름만 정하면 됩니다|Give the key a name|キーに名前を付けるだけ
만료일을 두면 기한이 지난 키는 저절로 꺼집니다.|Set an expiration date to disable the key automatically when it expires.|有効期限を設定すると、期限を過ぎたキーは自動的に無効になります。
시크릿은 지금 한 번만 보입니다|The secret is shown only once|シークレットが表示されるのはこの一度だけ
누구 키인지, 언제 마지막으로 썼는지 목록에 남고, 필요하면 바로 폐기합니다.|See who owns each key and when it was last used. Revoke it immediately if needed.|キーの所有者と最終使用日時を確認でき、必要に応じてすぐに失効できます。
연결|Connection|接続
쓰던 도구 그대로|Keep using your usual tools|使い慣れたツールをそのまま利用
주소와 키, 두 칸만 바꾸면 Claude Code, Codex, Cursor, ChatGPT 앱이 모두 게이트웨이를 지납니다.|Update the endpoint and key to route Claude Code, Codex, Cursor, and the ChatGPT app through the gateway.|接続先とキーを変更するだけで、Claude Code、Codex、Cursor、ChatGPTアプリがゲートウェイ経由になります。
요청을 어느 모델로 보낼지, 규칙으로 정합니다|Route requests to models with rules|ルールでリクエスト先のモデルを指定
사용자는 평소처럼 요청합니다. 어디로 갈지는 관리자가 정한 규칙이 결정합니다.|Users send requests as usual. The gateway routes them according to rules set by admins.|ユーザーは普段どおりにリクエストを送信します。送信先は管理者が設定したルールで決まります。
조건은 고르기만 하면 됩니다|Select a condition and a destination|条件と送信先を選ぶだけ
"요청 모델이 gpt-5이고, 이번 달 예산을 80% 넘게 썼다면" → 저렴한 모델로 보낸다.|If the requested model is gpt-5 and monthly budget usage exceeds 80%, route to a lower-cost model.|リクエスト先がgpt-5で、今月の予算消化率が80%を超えた場合は、低コストのモデルに送信します。
규칙 하나로 비용이 저절로 줄어듭니다|A single rule can reduce costs|ルールひとつでコストを削減
우선순위 순으로 첫 번째 일치 규칙이 적용됩니다. 끄고 켜기는 스위치 하나.|The first matching rule in priority order applies. Use the switch to turn each rule on or off.|優先順位順で最初に一致したルールが適用されます。ルールの有効・無効はスイッチで切り替えられます。
한도|Limits|上限
요청 수, 토큰, 예산. 한도는 세 가지로 겁니다|Set limits for requests, tokens, and spend|リクエスト数・トークン数・予算に上限を設定
분당 요청, 이번 달 토큰, 이번 달 예산. 프로젝트마다 따로 정합니다.|Set requests per minute, monthly tokens, and a monthly budget for each project.|プロジェクトごとに、1分あたりのリクエスト数、月間トークン数、月間予算を設定します。
지금 얼마나 썼는지 바로 보입니다|See usage at a glance|現在の使用量をすぐに把握
결제팀은 이번 달 예산의 82%. 한도에 가까워지면 미리 알 수 있습니다.|The Payments team has used 82% of its monthly budget. See when a project is approaching its limit.|決済チームは今月の予算の82%を使用済み。上限に近づいていることを事前に把握できます。
넘으면 요청은 여기서 멈춥니다|Requests stop when they exceed a limit|上限を超えたリクエストは送信を停止
프로바이더에 닿기 전에 게이트웨이가 거부합니다. 청구서가 예산을 넘는 일은 없습니다.|The gateway rejects over-limit requests before they reach the provider, keeping spending within the configured budget.|上限を超えたリクエストは、プロバイダーに届く前にゲートウェイが拒否し、設定した予算内に収めます。
로그|Logs|ログ
모든 요청이 한 줄씩 남습니다|Every request gets a log entry|すべてのリクエストを1件ずつ記録
누가, 어느 프로젝트에서, 어떤 모델에, 얼마짜리 요청을 보냈는지. 실시간으로.|See who sent each request, the project and model they used, and the estimated cost in real time.|誰が、どのプロジェクトから、どのモデルにリクエストを送り、推定コストはいくらかをリアルタイムで確認できます。
한 줄을 열면 전부 보입니다|Open an entry to see the details|ログを開いて詳細を確認
어떤 도구로 보냈는지, 토큰은 몇 개였는지, 비용은 얼마였는지, 무슨 내용이었는지.|Inspect the tool, token count, estimated cost, and message content.|使用したツール、トークン数、推定コスト、メッセージの内容を確認できます。
이번 달 요청, 비용, 토큰이 한 화면에|This month's requests, costs, and tokens in one view|今月のリクエスト数・コスト・トークン数を一画面に
숫자는 로그에서 그대로 계산됩니다. 따로 집계할 필요가 없습니다.|The dashboard calculates totals directly from logs, so there's no need to tally them separately.|ログから自動で集計されるため、別途集計する必要はありません。
어느 팀이, 어느 모델에 얼마를 썼는지|See what each team spent on each model|チームがどのモデルにいくら使ったかを把握
청구서가 오기 전에 압니다. 프로젝트별로, 모델별로.|Track spending by project and model before the bill arrives.|請求書が届く前に、プロジェクト別・モデル別のコストを確認できます。
사내 도구(MCP)도 관리자가 허용한 것만|Use only admin-approved MCP tools|MCPツールも管理者が許可したものだけ
GitHub, Jira, Confluence, Datadog, Notion. 한 번 등록하면 모든 프로젝트가 같은 서버를 씁니다.|Register GitHub, Jira, Confluence, Datadog, and Notion once so projects can use the same servers.|GitHub、Jira、Confluence、Datadog、Notion。一度登録すれば、各プロジェクトで同じサーバーを利用できます。
사용자는 내 계정으로 연결만 합니다|Users connect with their own accounts|ユーザーは自分のアカウントで接続
OAuth로 한 번 로그인하면 토큰은 게이트웨이가 보관합니다. 키를 파일에 적을 일이 없습니다.|Sign in with OAuth. The gateway stores the tokens, so users don't need to put keys in files.|OAuthでログインすると、ゲートウェイがトークンを保管します。ファイルにキーを記載する必要はありません。
필요한 도구만 골라 하나로 묶습니다|Build a toolset with just the tools you need|必要なツールだけを選んでひとつにまとめる
코드 리뷰에 필요한 GitHub, Jira, Confluence 도구 12개를 툴셋 하나로.|Combine 12 GitHub, Jira, and Confluence tools for code review into a single toolset.|コードレビューに必要なGitHub、Jira、Confluenceの12ツールを、ひとつのツールセットにまとめます。
주소 하나로 AI 도구에 연결|Connect AI tools with one endpoint|ひとつのエンドポイントでAIツールに接続
Claude Code든 Cursor든, 툴셋 주소 하나만 등록하면 도구 12개가 한꺼번에 들어옵니다.|Register the toolset endpoint in Claude Code or Cursor to make all 12 tools available at once.|Claude CodeやCursorにツールセットのエンドポイントを登録すると、12のツールをまとめて利用できます。
AI에 보낸 내용에서 민감정보를 찾습니다|Detect sensitive data sent to AI|AIに送信された内容から機密情報を検出
자격 증명, 고객 개인정보, 이메일, 전화번호. 누가 얼마나 보냈는지 한눈에.|See who sent credentials, customer data, email addresses, or phone numbers, and how much they sent.|認証情報、顧客の個人情報、メールアドレス、電話番号。誰がどれだけ送信したかを一目で確認できます。
요청마다 점수와 근거가 남습니다|Each request has a score and supporting details|リクエストごとにスコアと根拠を記録
AI 분류 점수와 패턴 일치 건수. 높은 점수부터 정렬됩니다.|Review AI classification scores and pattern matches, sorted by highest score first.|AI分類スコアとパターン一致件数を確認できます。結果はスコアの高い順に並びます。
원문은 마스킹된 채로 확인합니다|Review the original with sensitive data masked|原文はマスキングされた状態で確認
어떤 정보가 어디에 있었는지는 보되, 민감정보 자체는 가려집니다.|See what type of data was found and where it appeared. The sensitive values stay hidden.|どのような情報がどこに含まれていたかを確認できます。機密情報そのものは伏せられます。
사람은 회사 디렉터리에서 옵니다|Sync members from your company directory|会社のディレクトリからメンバーを同期
Okta와 동기화되어 입사와 퇴사가 그대로 반영됩니다. 역할은 팀 단위로.|Okta sync reflects joiners and leavers automatically. Assign roles by team.|Oktaと同期し、入退社を自動で反映します。ロールはチーム単位で割り当てます。
온프레미스|On premises|オンプレミス
전부 회사 서버 안에서 돕니다|Run everything on your own servers|すべてを社内サーバーで実行
로그, 키, 스캔 결과가 회사 밖으로 나가지 않습니다. 설치는 패키지 하나.|Logs, keys, and scan results stay within your company. Install the gateway with one package.|ログ、キー、スキャン結果を社内に保持できます。インストールに必要なのはパッケージひとつです。`;

    // Text in the simulated product screens, including the example data.
    const screens = `
▮ Claude Code — 결제 서비스|▮ Claude Code — Payments service|▮ Claude Code — 決済サービス
› 환불 처리 로직에 테스트를 추가해 줘|› Add tests for the refund logic|› 返金処理のテストを追加して
개인 키 · 모델 claude-opus-4-6|Personal key · model claude-opus-4-6|個人キー · モデル claude-opus-4-6
팀 공용 키 · 누가 쓰는지 모름|Shared team key · users unknown|チーム共有キー · 使用者不明
고객 명단 엑셀을 정리해 줘|Organize the customer list in Excel|Excelの顧客リストを整理して
개인 계정 · 회사 밖으로 나감|Personal account · data leaves the company|個人アカウント · データが社外に流出
▦ API 키 관리.xlsx|▦ API key inventory.xlsx|▦ APIキー管理.xlsx
sk-ant-api03-…  데이터팀  만료?|sk-ant-api03-…  Data team  Expired?|sk-ant-api03-…  データチーム  期限切れ？
sk-proj-…  마케팅  공용|sk-proj-…  Marketing  Shared|sk-proj-…  マーケティング  共有
AIza…  누구 키인지 모름|AIza…  Owner unknown|AIza…  所有者不明
▤ 11월 청구서|▤ November bill|▤ 11月の請求書
팀별로 얼마인지 알 수 없음|Spend per team is unknown|チーム別の支出が不明
AI Gateway 로그인|Sign in to AI Gateway|AI Gatewayにログイン
Okta 계정으로 계속 진행하세요.|Continue with your Okta account.|Oktaアカウントで続行してください。
Okta로 계속하기|Continue with Okta|Oktaで続行
민|M|M
관|A|A
프로젝트|Projects|プロジェクト
조직 설정|Organization settings|組織設定
워크스페이스를 열 프로젝트를 선택하세요.|Select a project to open its workspace.|ワークスペースを開くプロジェクトを選択してください。
결제팀|Payments|決済チーム
결제·정산 서비스 개발|Payment and settlement services|決済・精算サービスの開発
데이터플랫폼|Data Platform|データ基盤
데이터 파이프라인과 분석|Data pipelines and analytics|データパイプラインと分析
고객지원|Customer Support|カスタマーサポート
상담 보조와 FAQ 자동화|Support assistance and FAQ automation|問い合わせ対応支援とFAQの自動化
마케팅|Marketing|マーケティング
콘텐츠와 캠페인 제작|Content and campaign production|コンテンツとキャンペーンの制作
신규사업 TF|New Ventures|新規事業チーム
▣ 결제팀|▣ Payments|▣ 決済チーム
모델|Model|モデル
MCP 카탈로그|MCP catalog|MCPカタログ
게이트웨이 키|Gateway keys|ゲートウェイキー
프로젝트 설정|Project settings|プロジェクト設定
이 프로젝트에서 사용할 수 있는 모델과 Gateway 엔드포인트를 확인합니다.|View the models and gateway endpoints available to this project.|このプロジェクトで利用できるモデルとゲートウェイのエンドポイントを確認します。
모델 키워드|Model keyword|モデルキーワード
⌕ 모델 이름으로 필터링|⌕ Filter by model name|⌕ モデル名で絞り込み
프로바이더|Provider|プロバイダー
모든 프로바이더|All providers|すべてのプロバイダー
유형|Type|種類
모든 유형|All types|すべての種類
사용 가능한 모델|Available models|利用可能なモデル
전체 12개 모델 중 12개|12 of 12 models|全12モデル中12件
설치 안내|Setup guide|セットアップガイド
사내-llm|internal-llm|社内LLM
OpenAI-compatible|OpenAI-compatible|OpenAI互換
이 프로젝트에서는 본인의 게이트웨이 키만 발급하고 폐기할 수 있습니다. 시크릿은 한 번만 표시됩니다.|You can create and revoke your own keys for this project. Each secret is shown only once.|このプロジェクトでは自分のゲートウェイキーのみ発行・失効できます。シークレットが表示されるのは一度だけです。
+ 키 발급|+ Create key|+ キーを発行
키 이름|Key name|キー名
미리보기|Preview|プレビュー
생성일|Created|作成日
만료일|Expires|有効期限
마지막 사용|Last used|最終使用
상태|Status|ステータス
작업|Actions|操作
내 맥북|My MacBook|自分のMacBook
🔑 내 맥북|🔑 My MacBook|🔑 自分のMacBook
없음|None|なし
방금|Just now|たった今
활성|Active|有効
⊘ 폐기|⊘ Revoke|⊘ 失効
발급된 키가 없습니다|No keys have been created|発行済みのキーはありません
게이트웨이 키 발급|Create a gateway key|ゲートウェイキーを発行
이 프로젝트에서 쓸 내 키를 만듭니다.|Create a personal key for this project.|このプロジェクトで使う自分のキーを発行します。
취소|Cancel|キャンセル
키 발급|Create key|キーを発行
키가 발급되었습니다|Key created|キーを発行しました
이 값은 지금 한 번만 표시됩니다. 복사해 두세요.|Copy this secret now. It won't be shown again.|この値が表示されるのは一度だけです。今のうちにコピーしてください。
⧉ 복사|⧉ Copy|⧉ コピー
닫기|Close|閉じる
연결된 도구|Connected tools|接続済みツール
게이트웨이 키 하나로, 쓰던 도구를 그대로 연결합니다.|Connect the tools you already use with one gateway key.|ゲートウェイキーひとつで、使い慣れたツールを接続できます。
주소 ai-gateway.우리회사.com|Endpoint ai-gateway.example.com|接続先 ai-gateway.example.com
내 키|My key|自分のキー
연결됨|Connected|接続済み
ChatGPT 앱|ChatGPT app|ChatGPTアプリ
일반|General|一般
할당량|Quotas|クォータ
접근 제어|Access control|アクセス制御
역할 할당|Role assignments|ロール割り当て
모델 접근 제어|Model access|モデルアクセス制御
MCP 접근 제어|MCP access|MCPアクセス制御
활동|Activity|アクティビティ
대시보드|Dashboard|ダッシュボード
모델 로그|Model logs|モデルログ
MCP 로그|MCP logs|MCPログ
라우팅|Routing|ルーティング
규칙 기반|Rule based|ルールベース
규칙 기반 라우팅|Rule-based routing|ルールベースのルーティング
우선순위에 따라 조건으로 요청을 라우팅합니다.|Route requests by condition and priority.|条件と優先順位に基づいてリクエストを振り分けます。
+ 규칙 추가|+ Add rule|+ ルールを追加
활성 0 / 15|Active 0 / 15|有効 0 / 15
활성 1 / 15|Active 1 / 15|有効 1 / 15
· 낮은 우선순위 값부터 첫 번째 일치 규칙 선택|· First match wins, starting with the lowest priority value|· 優先順位の値が小さい順に、最初に一致したルールを選択
우선순위|Priority|優先順位
규칙|Rule|ルール
조건|Condition|条件
대상|Target|送信先
예산 80% 넘으면 절약|Save when spend exceeds 80%|予算消化率が80%を超えたら節約
요청 모델 = gpt-5|Requested model = gpt-5|リクエストモデル = gpt-5
이번 달 예산 사용률 > 80%|Monthly budget used > 80%|今月の予算消化率 > 80%
기본|Default|デフォルト
요청한 프로바이더의 모델|Requested provider's model|指定したプロバイダーのモデル
라우팅 규칙 만들기|Create a routing rule|ルーティングルールを作成
규칙의 적용 조건과 일치하는 요청을 보낼 대상을 설정하세요.|Set the destination for requests that match this rule.|このルールの条件に一致するリクエストの送信先を設定してください。
✓ 활성|✓ Active|✓ 有効
이 규칙은 요청과 일치할 수 있습니다.|Requests can match this rule.|このルールはリクエストに適用できます。
규칙 빌더|Rule builder|ルールビルダー
그룹 연산자|Group operator|グループ演算子
요청 모델|Requested model|リクエストモデル
이번 달 예산 사용률|Monthly budget used|今月の予算消化率
+ 조건 추가|+ Add condition|+ 条件を追加
직접 대상|Direct target|送信先を指定
이 규칙이 일치할 때 선택할 프로바이더와 모델을 지정하세요.|Choose the provider and model to use when this rule matches.|条件に一致した場合に使用するプロバイダーとモデルを指定してください。
규칙 저장|Save rule|ルールを保存
사용량 한도 편집|Edit usage limits|使用量の上限を編集
이 프로젝트의 모델 사용량 한도 정책을 교체합니다. 필요한 행을 추가하거나 삭제하세요.|Update this project's model usage policy. Add or remove rows as needed.|このプロジェクトのモデル使用量ポリシーを更新します。必要に応じて行を追加・削除してください。
요청|Requests|リクエスト
분 단위의 연속 회복 한도와 기간별 요청 한도를 추가합니다.|Set rolling per-minute limits and request limits for specific periods.|1分単位で回復する上限と、期間別のリクエスト上限を追加します。
+ 요청 추가|+ Add request limit|+ リクエスト上限を追加
분당|Per minute|1分あたり
60 건|60 requests|60件
토큰|Tokens|トークン
기간별 토큰 한도를 추가합니다.|Set token limits for specific periods.|期間別のトークン上限を追加します。
+ 토큰 추가|+ Add token limit|+ トークン上限を追加
이번 달|This month|今月
300,000,000 토큰|300,000,000 tokens|300,000,000トークン
예산|Budget|予算
기간별 또는 초기화 없는 USD 예산을 추가합니다.|Set a USD budget for a specific period or with no reset.|期間別またはリセットなしの米ドル予算を追加します。
+ 예산 추가|+ Add budget|+ 予算を追加
✕ 취소|✕ Cancel|✕ キャンセル
💾 저장|💾 Save|💾 保存
사용량 한도|Usage limits|使用量の上限
이 프로젝트의 모델 요청·토큰·예산 한도를 구간별로 관리합니다.|Manage request, token, and budget limits for this project.|このプロジェクトのリクエスト数、トークン数、予算の上限を期間別に管理します。
✎ 한도 편집|✎ Edit limits|✎ 上限を編集
분당 · 지금 1분|Per minute · current minute|1分あたり · 現在の1分間
41건|41 requests|41件
한도 60건|Limit: 60 requests|上限 60件
2.1억 토큰|210M tokens|2.1億トークン
한도 3억|Limit: 300M|上限 3億
한도 US$2,000|Limit: US$2,000|上限 US$2,000
한도를 넘으면 요청은 게이트웨이에서 멈추고, 모델 로그에|The gateway blocks over-limit requests and logs them as|上限を超えたリクエストはゲートウェイで停止し、モデルログに
거부|Denied|拒否
로 남습니다.|.|として記録されます。
✕ 거부|✕ Denied|✕ 拒否
결제팀 · 이번 달 예산 100% 도달 — 요청이 게이트웨이에서 멈췄습니다|Payments · Monthly budget reached 100%. The gateway blocked the request.|決済チーム · 今月の予算が100%に達したため、ゲートウェイがリクエストを停止しました。
조직|Organization|組織
멤버|Members|メンバー
팀|Team|チーム
AI 리소스|AI resources|AIリソース
모델 프로바이더|Model providers|モデルプロバイダー
MCP 서버|MCP servers|MCPサーバー
역할 바인딩|Role bindings|ロールバインディング
보안 · DLP|Security · DLP|セキュリティ · DLP
스캔 결과|Scan results|スキャン結果
스캔 작업|Scan jobs|スキャンジョブ
설정|Settings|設定
감사|Audit|監査
관리자 활동 로그|Admin activity logs|管理者アクティビティログ
필터|Filters|フィルター
↺ 전체 초기화|↺ Reset all|↺ すべてリセット
⌕ 옵션 검색|⌕ Search options|⌕ オプションを検索
결과|Result|結果
성공|Success|成功
실패|Failed|失敗
사용자 이메일|User email|ユーザーのメールアドレス
입력 후 Enter로 추가|Type and press Enter|入力してEnterで追加
프로바이더/모델|Provider / model|プロバイダー / モデル
실시간 새로고침|Live refresh|リアルタイム更新
📅 최근 24시간 ✕|📅 Last 24 hours ✕|📅 過去24時間 ✕
시간|Time|時刻
행위자|Actor|実行者
예상 비용|Est. cost|推定コスト
지연 시간|Latency|レイテンシー
상세|Details|詳細
김민지|Minji Kim|キム・ミンジ
박준호|Junho Park|パク・ジュノ
이서연|Seoyeon Lee|イ・ソヨン
최도윤|Doyun Choi|チェ・ドユン
정하늘|Haneul Jung|チョン・ハヌル
한지우|Jiwoo Han|ハン・ジウ
채팅 스트림|Chat stream|チャットストリーム
채팅|Chat|チャット
거부 · 한도 초과|Denied · Limit exceeded|拒否 · 上限超過
임베딩|Embedding|埋め込み
모델 목록|Model list|モデル一覧
요청 상세|Request details|リクエストの詳細
도구|Tool|ツール
입력 토큰|Input tokens|入力トークン
(캐시 960)|(960 cached)|（キャッシュ済み960）
출력 토큰|Output tokens|出力トークン
메시지|Messages|メッセージ
사용자|User|ユーザー
환불 처리 로직에 단위 테스트를 추가해 줘. 부분 환불과 중복 환불 요청 케이스를 포함해서.|Add unit tests for the refund logic, including partial refunds and duplicate refund requests.|返金処理に単体テストを追加して。部分返金と返金リクエストの重複もテストして。
부분 환불, 중복 요청, 환불 한도 초과 세 가지 케이스로 테스트를 추가했습니다. …|I added tests for partial refunds, duplicate requests, and refunds exceeding the limit. …|部分返金、重複リクエスト、返金上限の超過の3パターンについてテストを追加しました。…
📅 이번 달 ✕|📅 This month ✕|📅 今月 ✕
KPI 요약|KPI summary|KPIサマリー
선택한 기간과 범위의 확인된 합계입니다.|Confirmed totals for the selected period and scope.|選択した期間と範囲の集計値です。
요청 수|Requests|リクエスト数
↗ 지난달 대비 +18%|↗ +18% vs. last month|↗ 前月比 +18%
예산 US$2,000의 82%|82% of US$2,000 budget|予算US$2,000の82%
요청당 오류율|Request error rate|リクエストのエラー率
거부 31건 · 실패 9건|31 denied · 9 failed|拒否31件 · 失敗9件
입력 1.9억 · 출력 0.2억|190M input · 20M output|入力1.9億 · 出力0.2億
합계 US$1,642.18|Total US$1,642.18|合計 US$1,642.18
프로젝트별 비용|Cost by project|プロジェクト別コスト
모델별 비용|Cost by model|モデル別コスト
qwen3-32b (사내)|qwen3-32b (internal)|qwen3-32b（社内）
이 설치 환경에서 공유하는 원격 MCP 서버를 관리합니다.|Manage remote MCP servers shared by this deployment.|この環境で共有するリモートMCPサーバーを管理します。
+ MCP 서버 추가|+ Add MCP server|+ MCPサーバーを追加
GitHub 저장소, 이슈, PR (OAuth)|GitHub repositories, issues, and PRs (OAuth)|GitHubのリポジトリ、Issue、PR（OAuth）
사용 중|Enabled|有効
Atlassian Jira 이슈 검색·편집 (OAuth)|Search and edit Atlassian Jira issues (OAuth)|Atlassian Jiraの課題を検索・編集（OAuth）
Confluence 문서 검색·편집 (OAuth)|Search and edit Confluence docs (OAuth)|Confluence文書を検索・編集（OAuth）
Notion 페이지·데이터베이스|Notion pages and databases|Notionページとデータベース
Slack 메시지 검색·전송|Search and send Slack messages|Slackメッセージを検索・送信
인증 없음|No auth|認証なし
Managed OAuth|Managed OAuth|マネージドOAuth
사용 안 함|Disabled|無効
사용 가능한 MCP 서버를 확인하고 본인의 OAuth와 API 키 인증 정보만 관리할 수 있습니다.|See available MCP servers and manage your own OAuth and API key credentials.|利用可能なMCPサーバーを確認し、自分のOAuthやAPIキーの認証情報を管理できます。
+ MCP 툴셋 만들기|+ Create MCP toolset|+ MCPツールセットを作成
⌕ 서버와 툴셋 검색|⌕ Search servers and toolsets|⌕ サーバーとツールセットを検索
서버 3개 · 도구 12개 · github · jira · confluence|3 servers · 12 tools · github · jira · confluence|サーバー3件 · ツール12件 · github · jira · confluence
툴셋|Toolset|ツールセット
MCP 툴셋|MCP toolset|MCPツールセット
✎ 편집|✎ Edit|✎ 編集
⧉ 클라이언트 설정|⧉ Client settings|⧉ クライアント設定
연결되지 않음|Not connected|未接続
OAuth 연결|Connect OAuth|OAuthで接続
MCP 툴셋 만들기|Create an MCP toolset|MCPツールセットを作成
여러 서버의 도구를 골라 주소 하나로 묶습니다.|Choose tools from several servers and give them one endpoint.|複数のサーバーからツールを選び、ひとつのエンドポイントにまとめます。
툴셋 이름|Toolset name|ツールセット名
서버 선택|Select servers|サーバーを選択
선택한 서버의 도구 110개 중|Tools on selected servers: 110. Selected:|選択したサーバーのツール110件のうち
12개|12|12件
를 골랐습니다 — create_pull_request, get_issue, search_pages …|— create_pull_request, get_issue, search_pages …|を選択 — create_pull_request、get_issue、search_pages …
툴셋 만들기|Create toolset|ツールセットを作成
↺ 초기화|↺ Reset|↺ リセット
모든 스캔 작업|All scan jobs|すべてのスキャンジョブ
모든 프로젝트|All projects|すべてのプロジェクト
카테고리|Category|カテゴリ
모든 카테고리|All categories|すべてのカテゴリ
점수 범위|Score range|スコア範囲
패턴 일치|Pattern matches|パターン一致
전체|All|すべて
일치 있음|Has matches|一致あり
점수는 모델 추정값입니다. 미리보기는 마스킹됩니다. 정렬: 최고 점수↓ · 패턴 일치↓ · 최신순|Scores are model estimates. Previews are masked. Ordered by score, match count, then most recent.|スコアはモデルによる推定値です。プレビューはマスキングされます。スコア、一致件数、日時の降順で表示します。
📅 기간 선택|📅 Select dates|📅 期間を選択
사용자 4명 · 프로젝트 3개|4 users · 3 projects|ユーザー4人 · プロジェクト3件
위험도|Risk level|リスクレベル
0.9 이상 41건|≥ 0.9: 41|0.9以上：41件
0.7 ~ 0.9 17건|0.7–0.9: 17|0.7～0.9：17件
0.7 미만 101건|< 0.7: 101|0.7未満：101件
상위 카테고리|Top categories|上位カテゴリ
자격 증명|Credentials|認証情報
이메일|Email|メールアドレス
고객 개인정보|Customer personal data|顧客の個人情報
전화번호|Phone number|電話番号
상위 사용자|Top users|上位ユーザー
스캔 시각|Scan time|スキャン時刻
AI 분류 점수|AI score|AI分類スコア
AI 평가|AI assessment|AI評価
완료|Complete|完了
5건 · 계좌번호 2건 외 2종|5 matches · 2 bank accounts and 2 other types|5件 · 口座番号2件、ほか2種類
결과 상세 보기|View details|詳細を表示
1건 · API 키·토큰|1 match · API key/token|1件 · APIキー・トークン
3건 · 이메일|3 matches · Email|3件 · メールアドレス
2건 · 전화번호|2 matches · Phone numbers|2件 · 電話番号
대외비 문서|Confidential document|社外秘文書
스캔 결과 상세|Scan details|スキャン結果の詳細
AI 분류|AI classification|AI分類
5건 — 계좌번호 2, 주민등록번호 1, 전화번호 2|5 matches — 2 bank accounts, 1 national ID, 2 phone numbers|5件 — 口座番号2件、住民登録番号1件、電話番号2件
마스킹된 미리보기|Masked preview|マスキング済みプレビュー
고객 명단 정리해 줘.|Organize the customer list.|顧客リストを整理して。
홍*동 · 110-***-***812 · 010-****-5521|H** D*** · 110-***-***812 · 010-****-5521|ホン・＊ドン · 110-***-***812 · 010-****-5521
김*영 · 302-***-***094 · 010-****-8830|K** Y**** · 302-***-***094 · 010-****-8830|キム・＊ヨン · 302-***-***094 · 010-****-8830
주민번호 9*****-*******|National ID 9*****-*******|住民登録番号 9*****-*******
민감정보 자체는 저장되지 않고, 위치와 종류만 남습니다.|Only the data type and location are stored. The sensitive values are not retained.|機密情報そのものは保存されず、種類と位置だけが記録されます。
우리회사 사내 네트워크 · ai-gateway.우리회사.com|Company network · ai-gateway.example.com|社内ネットワーク · ai-gateway.example.com
이 조직의 멤버를 확인합니다. 디렉터리 동기화: Okta · 마지막 동기화 2분 전|View organization members. Directory sync: Okta · Last synced 2 min ago|組織のメンバーを確認します。ディレクトリ同期：Okta · 最終同期 2分前
↻ 지금 동기화|↻ Sync now|↻ 今すぐ同期
Okta 디렉터리 동기화 켜짐|Okta directory sync is on|Oktaディレクトリ同期は有効です
멤버 184명 · 팀 12개|184 members · 12 teams|メンバー184人 · 12チーム
이름|Name|名前
역할|Role|ロール
프로젝트 관리자|Project admin|プロジェクト管理者
보안팀|Security|セキュリティチーム
감사 뷰어|Audit viewer|監査ビューアー
초대됨|Invited|招待済み`;

    for (const line of `${captions}\n${screens}`.trim().split('\n')) {
      const row = line.split('|');
      words.set(row[0], row[column]);
    }
  }

  function translate(text) {
    if (locale === 'ko') return text;
    if (words.has(text)) return words.get(text);
    const date = /^(\d{4})\. (\d{1,2})\. (\d{1,2})\.(?: (.+))?$/.exec(text);
    if (date) {
      const [, year, month, day, detail] = date;
      const stamp = locale === 'ja' ? `${year}/${month.padStart(2, '0')}/${day.padStart(2, '0')}` : `${month.padStart(2, '0')}/${day.padStart(2, '0')}/${year}`;
      return detail ? `${stamp} ${translate(detail)}` : stamp;
    }
    if (text.startsWith('· ')) return `· ${translate(text.slice(2))}`;
    if (text.includes(' · ')) return text.split(' · ').map(translate).join(' · ');
    const toolCount = /^도구 (\d+)개$/.exec(text);
    if (toolCount) return locale === 'ja' ? `ツール${toolCount[1]}件` : `${toolCount[1]} tools`;
    const matchCount = /^(\d+)건$/.exec(text);
    if (matchCount) return locale === 'ja' ? `${matchCount[1]}件` : `${matchCount[1]} matches`;
    return text.replaceAll('우리회사.com', 'example.com');
  }

  function localizeMarkup(html) {
    if (locale === 'ko') return html;
    const template = document.createElement('template');
    template.innerHTML = html;
    const walker = document.createTreeWalker(template.content, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const source = node.data.trim();
      if (source) node.data = node.data.replace(source, () => translate(source));
    }
    return template.innerHTML;
  }

  return { locale, controls, translate, localizeMarkup };
})();
