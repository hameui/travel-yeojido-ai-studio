# MASTER SKILL 2.0 품질 기록 및 검수 실행

`editorial-v2.md`가 콘텐츠 제작 우선 규칙이다. 기존 `manifest.json`과 작업 재개 도구는 바꾸지 않는다. v2 결과는 같은 작업 폴더의 별도 `editorial-v2.json` sidecar에 기록하여 v1 데이터와 기존 복구 호환성을 보존한다.

## 평가 점수

각 명소에 다음 점수를 주고 근거를 적는다. 점수 항목 최대값은 각각 25, 25, 20, 15, 10, 5점이다. 총점은 실제 항목 합산과 같아야 하고 **90점 이상**이어야 한다.

- `fact_accuracy`: 사실 정확성 (최대 25)
- `visit_appeal`: 방문 유도력 (최대 25)
- `photo_text_fit`: 사진과 원고의 조화 (최대 20)
- `image_distinction`: 사진 두 장의 차별성과 완성도 (최대 15)
- `mobile_readability`: 스마트폰 가독성 (최대 10)
- `design_consistency`: 승인 디자인 일관성 (최대 5)

사실 오류, 장소·번호 불일치, 맞춤법 오류, 글자 잘림, 사진 중복, 원고 분량/문단 기준 위반, 출처 누락, 반말·평서형 종결어미 사용 또는 동일 종결어미 3회 연속 반복은 점수와 무관하게 실패다. 설명문은 따뜻하고 자연스러운 존댓말로 쓰며 여행 가이드가 곁에서 들려주는 느낌, 흥미로운 사실 이야기, 실제 현장 행동 안내, 방문 욕구로 이어지는 마지막 문장을 확인한다. 딱딱한 기관·교과서 말투와 과장 광고를 피하고 중장년층도 편안히 읽을 수 있어야 한다.

## Sidecar 형식

`images` 및 manifest 내부 이미지 경로는 sidecar 파일을 기준으로 한 상대경로로 기록한다. `sources`에는 주장에 대한 근거가 드러나도록 URL, 확인일, 근거 요지를 함께 적는다.

```json
{
  "version": 2,
  "region": "시험 지역",
  "places": [
    {
      "number": 1,
      "name": "명소 한글 이름",
      "english": "English Name",
      "story_type": "A",
      "sources": [
        { "url": "https://official.example/place", "checked_on": "2026-12-16", "evidence": "공식 자료가 확인해 주는 사실" }
      ],
      "text": "첫 문단의 280~320자 원고 전체 중 일부...\n\n두 번째 문단...",
      "photo_orders": {
        "space_discovery": { "subject": "공간 대표 피사체", "viewpoint": "높은 시점", "distance": "원거리", "height": "높은 위치", "purpose": "공간의 규모와 주변 지형을 보여줌", "prompt": "실제 지형에 맞춘 장면 지시" },
        "experience_discovery": { "subject": "장소 고유 디테일", "viewpoint": "눈높이 사선", "distance": "근거리", "height": "눈높이", "purpose": "현장에서 느낄 질감과 체험을 보여줌", "prompt": "첫 이미지와 다른 장면 지시" }
      },
      "images": ["images/01_wide.png", "images/01_detail.png"],
      "scores": {
        "fact_accuracy": 23,
        "visit_appeal": 23,
        "photo_text_fit": 18,
        "image_distinction": 14,
        "mobile_readability": 9,
        "design_consistency": 5,
        "total": 92,
        "reasoning": "각 점수와 총점을 뒷받침하는 편집 근거"
      },
      "mandatory_checks": {
        "facts_verified": true,
        "warm_polite_tone": true,
        "title_exact": true,
        "word_count": true,
        "two_paragraphs": true,
        "spelling": true,
        "angles_distinct": true,
        "place_accuracy": true,
        "mobile_readability": true,
        "design_consistency": true,
        "generated_image_disclosure": true
      },
      "generated_image_disclosure": "외부 배포 화면 또는 동봉 설명에 AI 생성 이미지임을 표시할 위치와 문구",
      "status": "trial"
    }
  ]
}
```

샘플의 URL과 원고는 형식 설명용 가짜 값이며 실제 제작 자료로 쓰지 않는다. 실제 사실 근거와 실제 이미지를 채운다. 최초 품질 시험에서는 `references/quality-trial-targets.json`의 여섯 가지 이야기 유형별 명소를 기록한다. 사진·모바일·디자인의 최종 평가는 실제 생성 이미지와 포스터 시안을 확인한 뒤 한다.

## 검수 실행

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File ".agents\skills\yeojido-guide\scripts\editorial-qa.ps1" -Manifest "경로\editorial-v2.json"
```

통과하면 90점 이상, 필수 체크 완료, 원고 형식, 두 사진의 별도 오더와 이미지 파일 존재 여부를 확인한 것이다. 이 도구는 사실을 직접 조사하거나 맞춤법·이미지 품질을 스스로 판단하지 않는다. 사람이 출처와 이미지, 원고, 점수 근거를 검토해야 한다. 여섯 명소 품질 시험은 이 보고와 실제 포스터를 사용자가 확인해 최종 기준을 승인한 뒤에만 나머지 제작으로 이어간다.
