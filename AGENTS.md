# AGENTS.md — ARCHIVE 0 작업 지침

매 작업마다 모든 문서를 통독하지 않고 **작업 유형에 맞는 정본 절만 선택 참조**하세요.

| 작업 유형 | 필수 참조 위치 |
|---|---|
| UI · 탐색 · 설정 · 백업 · 네이티브 수정 | [HANDOFF.md](docs/HANDOFF.md) 3절(UI/UX·코어 계약) |
| 신규 항목 기획 · 텍스트 · 메타 작성 | [HANDOFF.md](docs/HANDOFF.md) 1절(분류·선별), 2절(레드/블루 편집 원칙), 4절(스키마·태그·관계) + 최근 작성 5~10편 비교 |
| 레드/블루 이미지 수집 · 생성 · 변환 | [PROMPTS.md](docs/PROMPTS.md) (상시 코어·코드북) + [PROMPTS_REF.md](docs/PROMPTS_REF.md) (특수 함정·해부학 사전·비개체 추출·예시) + [HANDOFF.md](docs/HANDOFF.md) 2절(WebP·도판 규격) |
| 프로젝트 개요 · 실행 스크립트 확인 | [README.md](README.md) |

---

## 1. 작업 원칙 및 보존 규칙

- **기존 기능·스키마 임의 변경 금지**: 명시적 지시 없이 UI 구조, 데이터 스키마·필드명, 기존 수록 항목을 임의로 변경·삭제·통합하지 않습니다.
- **독립 저장소 운영**: ARCHIVE 0는 외부 형제 저장소와의 제약 없이 독자적으로 진화하는 독립 저장소입니다. 다만 자체 코어 모듈(`settings.js`·`backup.js`·`native.js`)과 `tests/test*.mjs` 무결성 테스트는 변경 시 함께 정합성을 맞춥니다.
- **원전 본질 우선 판별 · 주류 도상 및 정합성**: `caseType`은 레드 연출의 물리적 매개물이 아니라 **원전 속 존재·현상·사건의 본질**을 기준으로 판별하며, 근거가 불확실한 기원·관계는 확정하지 않고 `certainty`·`confidence` 등급으로 명시합니다. 레드는 도감식 외형 나열 없이 함축적 서사를 우선하되, [HANDOFF.md](docs/HANDOFF.md) 2절 기준에 따라 본문에 포함된 외형·전승·동작·관용구는 주류 도상 및 원전 인과·물리/생물학적 사실과 어긋나지 않게 작성합니다.
- **정본(SSOT) 분리**: 현재 수록 편수, 태그·권역 목록, 출처·분량 집계는 문서에 수기로 적지 않고 **`data/entries/*.json`, `data/schema.mjs` 및 `npm run stats`**로 확인합니다. (`dist/entries.js`와 `dist/data/*`는 `npm run build-data`로 자동 생성되는 배포 산출물입니다.)

---

## 2. 신규 항목 추가 절차

1. **존재 중심 판별 & 관측 유형 결정**: [HANDOFF.md](docs/HANDOFF.md) 1절의 **존재 중심 계통 분류 기준(A. 동일 개체 · B. 문화적 변종 · C. 분화된 개체)**과 신규 항목 선별 질문 통과 여부를 먼저 확인합니다. 동일 존재·문화적 변종이면 별도 항목을 늘리지 않고 기존 대표 항목의 `aliases`·`traditions`로 통합하며(기존 ID를 통합·제거할 때는 `data/schema.mjs`의 `LEGACY_ENTRY_ID_MAP` 매핑 필수), 독자적 분화가 명확할 때만 신규 ID와 `caseType`(`entity` · `phenomenon` · `site` · `artifact` · `remnant`)을 부여합니다.
2. **블루 도판 선행 수집 & 출처 검토**: 위키미디어 공용(PD·CC)의 대표 고전·역사 삽화를 먼저 확정해 `resources/raw/blue/<id>.(png|jpg)`에 저장합니다(당사자 고전 삽화가 없으면 비워 두고 `blue.image: null` + `blue.missingReason` 기재). 참고 문헌은 [HANDOFF.md](docs/HANDOFF.md) 2절의 출처 품질 기준을 따릅니다.
3. **블루·레드 서사 및 메타 작성**: [HANDOFF.md](docs/HANDOFF.md) 2절(레드 함축 서사·원전 고증·주류 도상·정합성 원칙, 블루 4섹션)과 4절(분류 축·`aliases`·`traditions`·`culture`·`origin`·`relations` 원칙) 및 **`data/schema.mjs`에 정의된 태그·권역 상수**에 맞춰 블루·레드 텍스트와 메타를 **레드 이미지보다 먼저** 작성합니다. 도감식 부위 나열은 피하되 본문에 들어간 외형·전승 인과가 `summary`·`blue`·`red` 사이에서 어긋나지 않는지 확인하고, 레드 본문과 에피그래프에는 `nameKo`와 한글 `aliases`를 직접 노출하지 않습니다.
4. **레드 이미지 생성**: 완성된 레드 스토리와 블루 도판·원전 설정을 토대로 [PROMPTS.md](docs/PROMPTS.md)(상시 코어·코드북)와 필요 시 [PROMPTS_REF.md](docs/PROMPTS_REF.md)(특수 함정·해부학 사전·비개체 추출)를 따라 `resources/raw/red/<id>.png`를 생성합니다(이미지에 맞춰 서사를 사후 역산·변명하지 않음).
5. **RED PAGE 비교 검수**: [HANDOFF.md](docs/HANDOFF.md) 2절의 비교 검수·최종 완성도 기준에 따라 최근 작성된 5~10편 및 해당 항목의 `BLUE` 원전·대표 도판과 대조합니다.
6. **연관·유사 전수 스캔 및 대칭 연결** *(스캔 필수 · 억지 연결 금지)*: `data/entries/<id>.json` 등록 직전 기존 항목 전체의 `id`·`nameKo`·`nameEn`·`aliases`·`blue` 본문을 검색해 ① **동일·변종 충돌** 시 `aliases`/`traditions`로 통합하거나(기존 별칭에 하위 고유명사가 들어 있었다면 분리 후 연결 — 예: `oni` ↔ `shuten-doji`), ② 원전 계통·직접 상호작용·뚜렷한 도상 유사 근거가 확인된 쌍만 양쪽 슬롯(`<4`)을 확인해 **`relations`·`relatedIds`를 100% 양방향 대칭**으로 연결합니다. 근거 없는 억지 `similar_to`나 단순 비교 언급 연결은 금지합니다.
7. **데이터 등록 및 검증**: `data/entries/<id>.json`(및 필요 시 `data/schema.mjs`의 `LEGACY_ENTRY_ID_MAP`)을 추가·수정한 뒤 `npm run build-data`로 인덱스·상세 JSON·본문 검색 색인을 생성하고 `npm run check` 및 `npm run stats`(연관·유사 비차단 리포트 포함)로 정합성을 확인합니다.

---

## 3. 작업 유형별 테스트 및 검증 절차

[`package.json`](package.json)의 스크립트 동작에 맞춰 변경 범위에 해당하는 명령만 실행합니다. 수기 현황 표 대조 대신 `npm run check`와 필요 시 `npm run stats` 실시간 집계로 확인합니다.

- **항목 데이터·스키마 수정** (`data/entries/*.json`, `data/schema.mjs`):
  ```bash
  npm run build-data       # dist/entries.js(경량 인덱스) + dist/data/entries/<id>.json + search-body.json 생성
  npm run version-assets   # 배포·캐시 대상 에셋 해시 갱신
  npm run check            # 전체 구문 검사 + test.mjs, test-backup.mjs, test-native.mjs
  npm run stats            # 수록 편수·분류·태그·출처·에피그래프 실시간 집계 (필요 시)
  ```
- **일반 코드 수정** (`dist/*.js`, `dist/*.css`, `dist/index.html` 등):
  ```bash
  npm run version-assets   # 배포·캐시 대상 에셋 변경 시 실행
  npm run check            # 전체 구문 검사 + test.mjs, test-backup.mjs, test-native.mjs
  ```
- **원본 이미지 추가·교체·삭제** (`resources/raw/red/*`, `resources/raw/blue/*`):
  ```bash
  npm run media && npm run build-data && npm run version-assets && npm run check
  ```
  > **주의**: `npm run media`는 `node scripts/scripts-media.mjs --clean`으로 동작하므로 `resources/raw/`에 대응 원본이 없는 `dist/media/`의 WebP 파일을 자동 삭제합니다. 이미지 변경이 없는 일반 코드·데이터·문서 수정 시에는 실행하지 마세요.
- **Markdown 문서만 수정**: 코드·에셋이 바뀌지 않았으면 `npm run media`를 생략하고 문서 간 링크·규칙 정합성을 확인합니다.
