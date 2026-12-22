# 여행여지도 자동 제작 엔진

## 범위와 안전 기본값

- `scripts/auto-production.mjs`는 MASTER SKILL 2.0의 기존 입력 JSON을 읽고, 명소마다 서로 다른 두 프롬프트로 1536×1024 PNG를 저장한 뒤 기존 `render-master-poster.ps1`로 44px Regular 포스터와 360px·390px 미리보기를 만든다.
- 기본 안전 경로는 `--mode mock`이다. 모의 모드에서는 눈에 띄게 `MOCK IMAGE — NOT REAL`로 표시한 합성 도형 이미지를 매번 만들어 파일명, 렌더링, 미리보기, ZIP 흐름만 검증한다. 이 이미지는 명소별 사진이 아니므로 공개할 수 없다. 기존 `.tmp-dimension-check` 파일에 의존하지 않는다.
- 유료 경로는 API 환경 변수와 `--paid-approved yes`, 양수 예산 한도를 모두 요구한다. API 키를 명령 인수나 입력 JSON으로 받지 않는다. 응답 오류 본문은 기록하지 않는다.
- 이미지는 순차 생성한다. 작업 상태는 `run-state.json`에 원자적으로 저장한다. 성공·동일 프롬프트·유효 파일은 건너뛴다. 실행 잠금으로 동시 중복 작업을 막는다. API 타임아웃이나 불확실한 생성/검수 결과는 `unknown_cost`로 보류하고 자동 재요청하지 않는다. 각 각도는 최대 2회 생성한다.
- 시각 검수는 GPT-5.4 mini에 이미지, 이미지 역할, 원고와 공식 출처에서 가져온 텍스트 발췌를 제공해 수행한다. 공식 사이트를 읽을 수 없으면 해당 명소를 API 이미지 생성 전에 보류한다. 검수는 글자·워터마크, 분할/손상, wide/detail 역할, 두 사진의 중복 시점, 제공된 사실과의 모순 및 허구 시설 의심을 판정한다. 반복 실패 명소만 격리하고 다른 명소를 계속한다.
- 구조 검수는 PNG 서명·1536×1024 크기, 원고 280~320자 및 2문단, 문장별 존댓말 종결, 반말·평서형 종결 금지, 동일 종결어미 3회 연속 금지, 1024px 포스터, 모바일 출력과 ZIP 입력을 확인한다. 작성 규칙을 빠르게 확인하려면 `node .agents/skills/yeojido-guide/scripts/auto-production.mjs --self-test-writing-style`을 사용한다. AI 시각 판정은 장소 실재나 지리적 일치를 확정하는 증명은 아니다.
- ZIP에는 통과한 명소만 넣는다. 전부 통과하면 사진 22장, 포스터 11장, 모바일 미리보기 22장(총 55개 PNG)이다.

## 승인 글꼴 공급

최종 조합은 고운바탕 Bold 54px, Georgia Bold 24px, Pretendard Regular 44px이다. Actions는 `prepare-approved-fonts.ps1`로 고운바탕과 Pretendard를 공식 OFL 배포처에서 받고 SHA-256을 확인한다. 글꼴과 OFL 원문은 runner의 임시 경로에만 보관하며 artifact와 Git에 넣지 않는다. `render-master-poster.ps1`은 `YEOJIDO_FONT_DIR`에서 두 파일을 private collection으로 불러온다. 누락·체크섬 불일치·글꼴 가족명 불일치는 대체 폰트 없이 실패 처리한다. Georgia는 Windows 실행기에 있는 시스템 글꼴을 사용한다.

## 로컬 모의 실행

프로젝트 폴더에서 다음 명령을 실행한다.

```powershell
node .agents/skills/yeojido-guide/scripts/auto-production.mjs --self-test-security
node .agents/skills/yeojido-guide/scripts/auto-production.mjs --input .agents/skills/yeojido-guide/production/jeongseon/content-package-11.json --output .agents/skills/yeojido-guide/production/jeongseon/automation-mock-run --mode mock
```

기존 결과 폴더는 덮어쓰지 않는다. 다른 시험은 새 출력 폴더를 지정한다.

## API 실행 경로

`.github/workflows/yeojido-production.yml`은 수동 실행용 workflow를 제공한다. GitHub 저장소의 `yeojido-production` Environment에 `YEOJIDO_OPENAI_API_KEY` 비밀을 등록하고 API mode를 선택한 뒤 예산 한도를 입력한다. 현재 workflow는 사용자의 저장소에 아직 반영되지 않았으며, 이 단계에서는 secret을 등록하거나 workflow를 실행하지 않는다. ChatGPT 화면 또는 Codex 명령에서 API 키를 입력하면 안 된다.

GitHub Actions workflow는 Codex의 대화형 `SKILL.md` 실행이나 기존 앱을 호출하지 않는다. workflow가 직접 사용하는 런타임 의존성은 workflow 파일, `auto-production.mjs`, `create-mock-image.ps1`, `render-master-poster.ps1`, `assets/master-template.json`, 정선군 `content-package-11.json`이다. 회귀시험에는 `test-auto-production.mjs`와 정선아리랑박물관 원고 JSON이 필요하고, 운영 규칙은 MASTER SKILL 및 editorial 문서에 기록한다. 로컬의 승인 견본 PNG, 입력 예시 이미지, 백업 폴더, `.tmp-dimension-check`, 모의 결과 이미지는 workflow가 읽지 않으며 GitHub 시험 패키지에서 제외한다.

준비 후 운영자는 GitHub 저장소 **Settings → Environments → New environment**에서 `yeojido-production`을 만들고, 허용 브랜치를 작업 브랜치로 제한한다. 유료 시험 승인 시에만 해당 Environment의 secrets에 이름 `YEOJIDO_OPENAI_API_KEY`를 입력한다. 실행은 **Actions → Travel Yeojido content production → Run workflow**에서 수행하고, 먼저 `mock`을 선택한다. API 실행은 명시적으로 별도 승인된 뒤 `api`를 선택하고 양수 예산 상한을 입력한다. 중단 작업 재개는 이전 Actions 실행 번호를 `resume_run_id`로 입력한다.

현재 workflow는 정선군 11곳 패키지 경로만 등록했다. 전국 2,000개 명소를 받으려면 다른 지역 패키지 규격·목록·작업 단위에 맞춰 workflow 입력과 처리 수량을 일반화해야 한다.

작업이 실패하거나 정상 종료되면 `if: always()` 단계에서 현재 작업 폴더를 14일 동안 artifact로 올리도록 설정했다. 재개할 때는 이전 실행 ID를 `resume_run_id`에 입력해 artifact를 먼저 복원한다. 이 로컬 시뮬레이션은 파일 복사·복원까지 검증했지만, workflow가 GitHub에 push되지 않았으므로 실제 Actions artifact 서비스와 취소 동작은 아직 검증되지 않았다. Actions VM이 artifact 업로드 단계 전에 강제로 사라지면 원격 보존을 보장할 수 없다.

| 방식 | 이 작업에 대한 판단 |
|---|---|
| 프로세스 임시 환경 변수 | 로컬 한 번 실행에는 단순하지만 컴퓨터/프로세스가 끝나면 사라져, 재시작 후 무인 재개에는 부적합 |
| GitHub Repository Secret | Actions에서 편리하지만 해당 저장소 workflow 범위로 공유되므로 구체적인 제작 job에 묶는 통제가 약함 |
| GitHub Actions Environment Secret | 선택한 `yeojido-production` Environment에 한정할 수 있고, 필요하면 브랜치 규칙과 승인자를 설정할 수 있어 이번 단일 저장소 제작에 적합 |
| 외부 클라우드 secret manager | 여러 서버·팀·서비스 계정으로 커질 때 좋지만 연결 권한과 설정 운영이 더 복잡함 |

따라서 GitHub Actions Environment secret을 우선 선택했다. 다만 저장소에 push하지 않고는 cloud job을 실행할 수 없다. secret 등록 및 유료 workflow 실행은 별도 절차다.

## 모델과 비용 전제

- API 설정 상수: `gpt-image-2.6-flare`, `high`, `1536x1024`; 공식 모델 문서에서 지원한다.
- GPT-Image-2.6 이미지 출력 토큰 요금은 100만 토큰당 $30이다. 공식 계산기 예시의 출력 토큰 비용은 이미지당 $0.02472이며, 입력 비용은 별도다. 이는 본 프로젝트의 exact prompt 및 quality에서 확정된 견적이 아니다.
- 시각 검수는 이미지 입력을 지원하는 GPT-5.4 mini를 사용한다. 이 모델의 현재 텍스트 토큰 요금은 입력 100만 토큰당 $0.75, 출력 100만 토큰당 $4.50이다. 이미지 토큰을 포함한 실제 reviewer 사용량도 상태 기록에서 합산한다.
- 로컬 보호 장치는 이미지 요청 전 $0.10, 시각 검수 전 $0.02 reserve, generation과 reviewer의 실제 사용량을 합산한 run cap을 사용한다. OpenAI 프로젝트/조직에도 별도 hard spend limit을 설정해야 한다. 제공자 쪽 한도가 즉시 반영되지 않을 수 있어 완전한 회계상 상한 보장은 아니다.
- API 가격표는 GPT-Image-2.6 Flare에 Batch 가격도 표시하지만, Batch 가이드의 이미지 모델 가용성 문장은 2.5를 명시한다. 실제 계정에서 2.6 지원을 확인하기 전까지 v1은 동기 API다.

## 미해결 품질 요구

무인 생성과 파일 조립은 구현했다. 시각 검수는 이미지 인식 모델의 보수적 플래그로 잘못된 시설·허구 건축물·문자·워터마크·분할 및 중복 구도를 재시도/격리한다. 다만 공식 기준 사진과의 매칭이나 실제 지리적 위치는 AI 검수가 증명하지 못한다. 현재 mock 완료 표시는 오직 오류 시나리오 처리 흐름의 검증이며 실제 시각 모델의 정확도는 유료 호출 전까지 미검증이다.
