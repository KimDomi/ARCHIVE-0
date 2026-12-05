# AGENTS.md — ARCHIVE 0 작업 지침

이 저장소에서 작업을 시작하기 전에 **아래 두 문서를 먼저 읽고 규칙을 확인하세요.**

1. **[HANDOFF.md](HANDOFF.md)** — 전체 기획(4대 관측 유형, 레드/블루 규칙, UI·형제 저장소 계약, 태그·항목 현황)
2. **[PROMPTS.md](PROMPTS.md)** — 레드 모드 이미지(`resources/raw/red/<id>.png`) 생성 시 **반드시** 따라야 하는 2단계 프롬프트 레시피

---

## 핵심 필수 규칙 요약

- **관측 유형(`caseType`) 우선 판별**: 모든 항목을 살아있는 괴물(`entity`)로 억지 변환하지 않습니다. 원전 설정에 따라 `entity`(개체) · `phenomenon`(현상) · `remnant`(변이·잔해) · `artifact`(유물·금기) 중 하나로 분류합니다.
- **새 항목 추가 순서**:
  1. [HANDOFF.md](HANDOFF.md) 1절의 **신규 항목 선별 질문** 통과 여부 확인
  2. **블루 도판 선행 수집**: 위키미디어 공용(PD·CC)의 대표 고전·역사 삽화를 먼저 확정해 `resources/raw/blue/<id>.(jpg|png)`에 저장(검증된 고전 삽화가 없으면 `blue.image: null` + `blue.missingReason` 기재)
  3. **레드 이미지 생성**: 임의 프롬프트를 쓰지 말고 **[PROMPTS.md](PROMPTS.md)**의 관측 유형별 **1단계 묘사 추출 → 2단계 `[고정 스타일]` + `[매체별 색감·조명 분기]`** 레시피로 `resources/raw/red/<id>.png`(`4:3`, `1200×896`) 생성
  4. **레드 서사 작성**: `epigraph` 1문장(**과거 시제 종결어미 `~였다`/`~었다` 체**, 백과/오역 해설 금지) + `paragraphs` 1문단(약 `160~210자`, 최대 `230자`). 한글 표제어·특정 날짜/연도·특정 지명/국가명·백과/구전 인용문 금지, 이미지와 촬영 매체 일치
  5. **`dist/entries.js` 및 문서 갱신**: `caseType`, `REGIONS`(9종), 26종 통합 태그(3축), 블루 전용 `culture`·`origin`·`relations` 검증 후 [HANDOFF.md](HANDOFF.md) 5절 표 업데이트
- **형제 저장소 계약 유지**: `dictionnaire-infernal-app` · `toriyama-sekien-yokai-app`과 정렬된 셸 DOM, CSS 클래스, `settings.js`·`backup.js`·`native.js` 시그니처, `test*.mjs` 계약을 깨뜨리지 않습니다.
- **검증 절차**: 리소스나 `dist/` 수정 후 항상 아래 명령이 통과하는지 확인합니다.
  ```bash
  npm run media && npm run version-assets && npm run check
  ```
