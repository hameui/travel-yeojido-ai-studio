# 여행여지도 민둥산 유료 시험 보안 설정

이 절차는 시험 브랜치에 있는 유료 workflow를 사용자가 최종 승인한 뒤에만 실행합니다. 현재는 키를 등록하지 않았고, workflow도 실행하지 않았습니다.

## GitHub 환경 준비 순서

1. 저장소 **Settings → Environments**에서 `yeojido-paid-pilot`을 만듭니다.
2. Deployment branches and tags를 **Selected branches**로 두고 `feature/yeojido-automation-pilot`만 허용합니다.
3. Required reviewers에 저장소 소유자 `hameui`를 추가합니다. workflow 실행자의 체크박스 승인은 이 환경 승인과 별도 단계입니다.
4. 해당 Environment의 Variables에 `YEOJIDO_PAID_PILOT_ENABLED=YES`를 저장합니다. 이 변수는 유료 시험 준비를 마친 뒤 별도 승인받아야 켭니다.
5. 별도 승인 후에만 같은 Environment의 Secrets에 `OPENAI_API_KEY`를 등록합니다. repository-level secret이나 `.env`에는 넣지 않습니다.
6. workflow는 Actions의 `workflow_dispatch`에서 `feature/yeojido-automation-pilot`을 선택하고 `confirm_paid_run`을 체크해야 합니다. 이 workflow는 `push`, pull request, fork 이벤트에서 실행되지 않습니다.

GitHub는 `workflow_dispatch` workflow 파일이 기본 브랜치에도 존재해야 수동 실행 대상으로 표시합니다. 현재 변경은 시험 브랜치에만 있으므로, 별도 승인과 main 변경 전까지 원격 수동 유료 실행은 불가능합니다.

## 실행 경계

- 입력 파일은 기존 `content-package-11.json`으로 고정하고, 코드는 `01-mindungsan` 한 건만 선택합니다.
- 실행 명령은 명소 필터, 요청 수 `2`, `--no-auto-retry`, `--paid-approved yes`, 예산 `$1`을 모두 요구합니다.
- `gpt-image-2.6-flare` 두 장 생성 뒤 `gpt-5.4-mini` 시각 검수, 승인 템플릿 합성, 모바일 미리보기와 ZIP 저장을 연결합니다.
- 청구 사용량이나 응답 형식이 불확실하면 체크포인트를 `unknown_cost`로 남기고 추가 요청을 중단합니다. 재실행은 대시보드에서 비용을 확인한 뒤 별도로 판단합니다.
- workflow concurrency와 앱 내부 출력 폴더 잠금이 동시 실행을 막습니다.
- 새 workflow 실행은 이전 `workflow_dispatch` 실행의 상태 artifact를 먼저 찾습니다. 완료 이미지가 있으면 건너뛰고, 청구 결과가 불명확하면 중단합니다. 이전 유료 실행은 있었는데 상태 artifact가 만료되었거나 누락된 경우에도 새 이미지를 생성하지 않습니다.
- 무료 mock workflow에는 `OPENAI_API_KEY`를 연결하지 않습니다.

## 공개 저장소의 한계

GitHub 문서상 environment secret은 해당 environment를 참조하는 job에만 주입되고, required reviewer 승인이 끝나기 전에는 접근할 수 없습니다. GitHub Free에서는 public 저장소에서 environment 보호 기능을 쓸 수 있습니다. 그러나 환경의 reviewer 및 허용 브랜치 설정은 YAML 파일만으로 만들거나 검증할 수 없습니다. 위 설정을 GitHub 저장소 설정 화면에서 확인하기 전까지 실제 키를 등록하지 않습니다.

공개 저장소에서 secret을 사용하는 것은 보호 설정과 해당 브랜치에 코드를 넣을 수 있는 사람을 함께 신뢰해야 합니다. 저장소 쓰기 권한을 가진 사용자 범위가 확실하지 않거나 브랜치 보호를 운영할 수 없다면, private 전용 저장소로 제작 workflow를 분리합니다. GitHub Free private 저장소는 environment secrets와 보호 규칙 이용에 제한이 있어 플랜 확인이 필요합니다.

GitHub 공식 설명: [Environment secrets와 승인 규칙](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments), [Secrets](https://docs.github.com/en/actions/concepts/security/secrets), [Fork workflow 보안](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows).
