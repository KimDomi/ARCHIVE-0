# ARCHIVE 0 — 기획·스키마·콘텐츠 명세서

ARCHIVE 0의 확정된 핵심 콘셉트, RED / BLUE 듀얼 시점 규칙, UI·형제 저장소 계약, 데이터 스키마 및 용어 정의, 현재 수록 항목(100편)을 관리하는 핵심 명세 문서입니다.

> - 개발 원칙, 신규 항목 추가 절차, 테스트 실행 조건은 **[AGENTS.md](AGENTS.md)**를 따릅니다.
> - 이미지 시각 방향, 해상도·변환 스펙, 2단계 프롬프트 레시피는 **[PROMPTS.md](PROMPTS.md)**를 따릅니다.

---

## 1. 프로젝트 개요 및 관측 유형(`caseType`) 기준

- **프로젝트명**: **ARCHIVE 0** (`font-weight: 900` 헤비 고딕 워드마크)
- **핵심 콘셉트**: 전 세계의 신화·전승·괴이를 수집·기록하고 문화권 간 관계와 계보까지 추적하는 모바일·PC 반응형(최대 `960px`) 통합 아카이브
  - **블루 모드 (도감)**: 고전 문헌·민속학·비교신화학 기반의 객관적 백과사전
  - **레드 모드 (CASE)**: 신화적 실체가 현대에 남긴 흔적·현상·접촉을 서술형으로 기록한 사건 아카이브
- **핵심 원칙**: 모든 항목을 '살아있는 괴물(크리처)'로 억지 해석하지 않고, 원전 신화의 설정(신격, 자연 원리, 사망·변이, 유물 등)을 존중한 채 **현대에 관측 가능한 이상 흔적(잔향·현상)**으로 재해석한다.
- **아카이브 관측 유형 (`caseType`, 원전 본질 우선 판별 기준)**:
  - `caseType`은 레드 모드 연출의 물리적 소품·매개물이 아니라 **원전 신화·전승 속 존재·현상·사건의 본질**을 기준으로 분류한다.
  1. **`entity` (개체)**: 인간 세상에서 직접 조우하거나 반복 목격되는 괴이·요괴·괴수·수호 신수·언데드·정령 → 파운드 푸티지, 목격자 진술, 야간 촬영 필름 중심 (예: 구미호, 어둑시니, 웬디고, 만티코어, 해태, 메두사)
  2. **`phenomenon` (현상)**: 인격 괴물로 축소하기 어려운 **주신격·초자연 질서** 또는 **압도적 자연·기상·천문·순환 원리·도상** → 기상 관측·전파·천문·환경 이상 기록으로 접근 (예: 제우스, 아마테라스, 아누비스, 우로보로스, 플라잉 더치맨)
  3. **`remnant` (변이·잔해)**: 신화 속 사건(죽음, 저주, 둔갑 등) 이후 남겨진 결과물이나 변이 사례 → 지질·유적 탐사 기록, 의학적·심리적 변이 보고서로 접근 (예: 이미르, 파프니르)
  4. **`artifact` (유물·금기)**: 존재의 본질 자체가 물리적 사물·용기·물질인 유물과 그 봉인·금기 → 발굴·분실 보고서, 개봉 이후 확산된 잔류 현상 추적 기록으로 접근 (예: 판도라의 상자, 현자의 돌)
- **관측 유형 경계 기준 및 재검토 반영 기록**:
  - **아누비스 (`anubis`)**: 레드 모드가 석실의 청동 저울을 다루나, 원전 본질이 이집트 장례·내세 심판을 관장하는 **신격**이므로 `artifact`에서 **`phenomenon`**으로 재분류(`zeus`·`amaterasu`와 신격 분류 통일, `'유물'` 태그 제거).
  - **해태 (`haetae`)**: 레드 모드가 광장의 석상 받침을 다루나, 석상은 조형물 표현일 뿐 원전 본질이 선악을 가리고 재앙을 막는 **상상 속 수호 신수**이므로 `artifact`에서 **`entity`**로 재분류(`'유물'` 태그 제거).
  - **메두사 (`medusa`)**: '고르곤'이라는 종족 개념이 있으나, 전승과 대중 인식이 개별 인물 '메두사'에 집중되어 있으므로 현행 **`entity`**를 유지한다. (향후에도 종족 전체가 핵심인 전승은 종족명으로, 대표 고유 인물이 확고한 경우는 고유명사로 수록하되 블루 섹션에서 종족 계보를 함께 다룬다.)
  - **우로보로스 (`ouroboros`)**: 원전상 상징·도상이지만 영원한 순환과 재생 원리가 시공·자연 이상으로 발현되는 구조이므로 현행 **`phenomenon`**을 유지한다.
- **신규 항목 선별 기준**: 새 신화·전승 항목을 추가할 때는 아래 질문 하나를 통과하는지 확인한다.
  > "이 신화 요소가 현대의 필름, 관측 장비, 혹은 목격자의 일지에 우연히 걸렸을 때 기이한 장면이 한 컷 떠오르는가?"
  - **수록**: 신격·괴수·유물·사건의 구분과 무관하게 현대 관측 기록으로 치환했을 때 선명한 장면과 서사가 나오는 항목
  - **보류/제외**: 유명하더라도 단순 영웅담, 가계도, 도덕적·구원 우화, 또는 괴이·금기성이 없는 **단순 종교 성물·유사역사(오파츠) 발굴 미스터리**에 머물러 아카이브의 초자연적 괴이 톤과 어긋나는 항목
- **형제 저장소 정렬**: [지옥사전](https://dictionnaire-infernal-app.pages.dev/)·[요괴 도감](https://toriyama-sekien-yokai-app.pages.dev/)과 일괄 패치 가능하도록 코어 계약 정렬 완료
  - 셸 DOM: `.app`, `<header>`, `<main id="main">`, `<nav aria-label="주 메뉴">`, `<dialog id="modal">`, `#backupfile`, `#toast`, FOUC 방지 인라인 스크립트
  - CSS·모듈 시그니처: `.panel`, `.setting-row`, `.segmented`, `.setting-switch`, `.setting-action-btn`, `settings.js`, `backup.js`, `native.js`
  - 인터랙션·테스트: `[data-action]` 단일 이벤트 위임, IME 안전 부분 검색, `test.mjs` · `test-backup.mjs` · `test-native.mjs`

---

## 2. 확정된 듀얼 시점 기획 (Red / Blue)

### 레드 모드 (`data-pill="red"`, 몰입 / CASE 아카이브)
- **비주얼·도판 정합성**: 세부 프롬프트 레시피 및 해상도 규격(`4:3` · `1200×896` 기준 → WebP `960×717` / 썸네일 `480×358`)은 **[PROMPTS.md](PROMPTS.md)**를 따른다.
  - 블루 모드 고전 삽화(또는 `blue.image: null` 시 원전 문헌)를 바탕으로 현장 스냅샷을 구성하되, 비개체(`phenomenon`·`remnant`·`artifact`) 항목은 인격체·괴물 형상 없이 기상·지질·유물·의료 이상 흔적으로 구성한다.
- **레이어·라벨·성능**:
  - 딥 블랙(`#050607`), 상세 히어로(`.red-hero-wrap`) 적층: **이미지(`.red-hero-btn`, `z:1`) → 폰트(`.red-hero-meta`, `z:2`) → 스캔라인(`.vhs-scanlines`, `z:3`) → 하단 비네트(`.red-hero-fade`, `z:4`)** (최하단만 `0.26~0.56`으로 옅게 눌러줌)
  - 코드 라벨: 넘버링 없이 단일 슬래시 **`CASE / 영문 표제어 / REGION`** 형식(단일 국가 `KOREA`·`JAPAN`·`INDIA`·`EGYPT`, 다지역 `EAST ASIA`·`NORTH AMERICA`·`MIDDLE EAST`·`NORDIC` 등; 갤러리·페이저는 `CASE / 영문 표제어`)
  - 사진 라벨(`.tape-code`): 오프라인 내장 폰트 **`Saira Condensed`**(`--font-camera`, `weight: 400`, `dist/fonts/`), 색상 **`#b8c0b9`**(`text-shadow` 포함)
  - 전환 노이즈·그레인: `#vhs-overlay`는 GPU 합성(`transform: translate3d`, `opacity`) 기반 **`280ms`** 정적 스노우·트래킹 바로 구현(레드 모드 전환/열기/닫기/탭/히스토리 이동 `render()` 직후 발동). `.grain-overlay`는 아주 옅은 도트 그레인(`opacity: 0.45`)만 유지.
  - 삽화 도감 성능: `1:1` 폴라로이드 인화지(`.is-polaroid`)는 SVG `feTurbulence`·대형 다중 `box-shadow`를 배제하고 경량 그라데이션·단순 그림자만 사용. 호버는 `@media (hover: hover) and (pointer: fine)` 한정, 터치 환경에선 스크롤 중 고정 바 `backdrop-filter`와 썸네일 CSS `filter` 체인 생략.
- **서사 규칙 (`red.epigraph` + 1문단 `160~210자` 내외, 정본)**:
  - `red.epigraph`: 본문 진입 전 분위기·긴장감을 여는 **과거 시제 종결어미(과거형 해라체 · `~였다`/`~었다`/`~았다` 등)** 1문장. 백과사전식 정체 규정·설명투(`~의 정령`, `~라는 물질`, `~였다` 식 오역 해설 등)나 현재형(`~인다`/`~는다`)을 피하고 핵심 전승의 여운·징조만 간결히 띄운다.
  - `red.paragraphs`: 원전 모티프를 현장 증언·물증·물리 이상 그 자체로 녹이며 **`"~라는 옛 구전처럼"`, `"~박물지 기록대로"`, `"~오역 탓에"` 같은 백과 인용 문구 금지**. 실제 이미지·도판 디테일과 모순되는 과장 수식어 회피
  - **촬영·관측 매체 다양화**: 블랙박스, 방범·선교 CCTV, 적외선 트레일캠, 바디캠, 드론 열화상/항공샷, 레이더·소나, 기상 감시탑, 원격 내시경, 타임랩스 등 환경에 맞는 매체를 적극 활용하되 **이미지에 없는 장비 묘사 금지**
  - **연구자 아카이브 시점 & 도입 다양화**: 인간의 인지·척도·시간과 기억이 어긋나는 **코스믹 호러** 톤 유지. `~의 기록엔`·`~회수한 필름에는` 같은 천편일률적 첫 문장 반복 피하기
  - **금지 항목 & 분량**: 한글 표제어 직접 노출 금지(익명 지칭 사용), **특정 연도·날짜 및 특정 지명·장소명(국가·지역 고유명사) 본문/이미지 타임스탬프 언급 금지**, **1문단 고정(`paragraphs.length === 1`)**, **공백 포함 `160~210자` 내외(최대 `230자` 이내)**

### 블루 모드 (`data-pill="blue"`, 객관 아카이브 도감)
- **도판 수집 규칙**: 위키미디어 공용(PD·CC)의 검증된 **고전·역사 판화·유물 도판**을 레드 이미지보다 먼저 수집해 원본 비율 그대로 수록(`dist/entries.js` 내 출처 URL 주석 표기). 당사자 고전 삽화가 없으면 임의 대체하지 않고 **`blue.image: null` + `blue.missingReason` 명시**(`.blue-no-plate` 카드 및 도감 `.is-empty` 프레임 처리).
- **테마 및 화면 구성**: 설정에서 **페이퍼 라이트 / 미드나잇 다크(`#0d1321`) / 시스템** 전환 지원. 한글/원어 표제어 + 통합 태그 → 도판 → **개요 / 어원과 유래 / 전승 / 현대 미디어에서의 변주** 4섹션 → **기원 및 전승 맥락(`culture`·`origin`)** → **연관 항목(`relations`: 유형·신뢰도·근거 1줄)** → 검증된 외부 참고 문헌(`refs`) 링크.
- **참고 문헌 및 출처 품질 기준 (`blue.refs`)**:
  - **1차 자료**: 고전 문헌, 원전, 사서·고고학·민속 채록 원기록
  - **2차 자료**: 학술 논문, 박물관·연구기관 아카이브, 전문 백과사전(예: 한국민속대백과사전)
  - **보조 자료**: 일반 백과사전(위키백과 등) 및 기타 웹 자료
  - 신규·개정 항목은 가능한 한 1·2차 자료를 우선 연결하고 커뮤니티·단일 비검증 웹 의존을 지양한다. 출처가 부족하거나 다설이 존재하는 경우 임의로 단정하지 않고 `origin.certainty` 및 `relations[].confidence`로 불확실성을 명시한다. (기존 29편 내 보조·커뮤니티 출처의 1·2차 자료 보강은 점진적으로 진행한다.)

---

## 3. 확정된 UI/UX 및 코어 규칙

- **상단 바 (`50px`)**: `ARCHIVE 0` 워드마크(상세에서만 `<` 뒤로 가기 화살표 표시), 레드/블루 원형 도트 스위치, 상세 전용 자동 열람 체크 & 책갈피 아이콘, **무작위 열람 전용 필터 아이콘(`#btn-random-filter`)**
- **3개 하단 탭**: `사전 탐색`(보기 방식 팝오버로 상세 목록 · 도감 기본[모바일 2열/PC 3열] · 도감 모아보기[모바일 3열/PC 4열] 전환 · 즐겨찾기 퀵 전환 · 검색창 옆 `#btn-index-filter` 필터 모달 · 수록 번호/가나다 정렬, 레거시 `#gallery`·`#library` 호환), `무작위 열람`(첫 진입 기본 화면 · 필터 모달 · 하단/스와이프 히스토리 이동), `설정` *(기존 `나의 서재` 탭은 `사전 탐색` 즐겨찾기 필터로 통합)*
- **필터 모달 레이아웃 (`.modal-inner.filter-modal`)**: 대제목(`<h2>`) 없이 우측 상단 닫기 버튼(`×`)만 배치하고, 하단에 `초기화` + `열람 (N편)` / `보기 (N편)` 컴팩트 2버튼을 가로 배치한다.
- **상세 라우팅·조작**: `activeTab` + `activeEntryId` 분리(탭·스크롤 복원), 일반 이동 시 URL 해시 없이 `history.state`만 기록(새로고침 시 기본 화면 복귀; 초기 `#entry/<id>`/`#<tab>`/`#entry=<id>` 진입만 허용 후 주소 정리), 키보드 `←`/`→`·`Esc`, 모바일 스와이프, PC 드래그, 우측 하단 3버튼 스택(`목록으로` 상시 표시 + `wheel` 반응)
- **공통 모듈 규칙**: `applySettingsToDocument()`는 유효 테마 문자열 반환, `normalizeSettings`는 `normal | large`, `backup.js`는 `legacyMap`·빈 백업 검증 지원, `native.js`는 `Archive0Native`·`archive0-back`·`archive0-app-resume` 사용, `syncWakeLock()`은 상세·모달·무작위 화면에서만 활성

---

## 4. 확정된 태그·권역·관측 유형·기원·관계 체계 (`dist/entries.js`)

- **3축 단일 단어 통합 태그 (26종)**:
  - **문화권 (`CULTURE_TAGS`, 10종)**: `한국`, `일본`, `중국`, `인도`, `이집트`, `그리스`, `북유럽`, `유럽`, `중동`, `아메리카`
  - **유형 (`TYPE_TAGS`, 12종)**: `신격`, `악마`, `괴수`, `드래곤`, `거인`, `키메라`, `괴조`, `수생`, `요정`, `언데드`, `유령`, `유물` (`인물`·`장소` 삭제됨)
  - **성질 (`TRAIT_TAGS`, 4종)**: `자연`, `변신`, `금기`, `괴담`
- **권역 필터 (`REGIONS`, 9종)**: `all`(전체) · `east-asia`(동아시아) · `south-asia`(인도) · `egypt`(이집트) · `greco-roman`(그리스) · `nordic`(북유럽) · `europe`(유럽) · `middle-east`(중동) · `americas-other`(아메리카)
- **관측 유형 (`CASE_TYPES` / `caseType`, 4종)**: `entity`(개체) · `phenomenon`(현상) · `remnant`(변이·잔해) · `artifact`(유물·금기) — 원전 본질 기준 분류 및 `사전 탐색`·`무작위 열람 필터` UI 연동(기존 26종 태그 및 형제 저장소 코어 계약 유지)
- **비교민속학 메타 (`culture` · `origin` · `relations`, 블루 모드 전용)**:
  - `culture`: 실제 전승 문화권 배열(지리 권역 `region`과 분리 관리, 유사 문화권 항목은 합치지 않고 독립 보존)
  - `origin`: **항목 자체의 기원 정보 객체** `{ firstRecorded, culture, spread, certainty }`
    - `firstRecorded`: 최초 문헌·유물 기록
    - `culture`: 기원으로 추정되는 문화권
    - `spread`: 전승이 확산된 지역
    - `certainty`: **항목 자체의 기원 고증에 대한 확실성** (`CERTAINTY_LEVELS`: `confirmed` 근거 명확 · `probable` 유력 추정 · `uncertain` 다설/불확실 · `unknown` 기원 미상)
  - `relations`: `[{ targetId, type, confidence, note }]` (`relatedIds`는 하위 호환을 위해 `relations`와 동기화 유지)
    - **50편 기준 강화 규칙 (`test.mjs` 자동 검증)**: 항목당 **최대 4개**(`0~4개`, 독립 전승은 억지로 채우지 않고 `[]` 허용), 중복·자기참조 금지, **`note` 15자 이상 구체 근거 기재**, **100% 양방향 대칭**(`A→B` 시 `B→A` 필수 및 동일 `confidence`·유효 역관계 일치), `similar_to` 비율 `15%` 이하·`uncertain` 비율 `0%` 유지
    - `RELATION_TYPES` (6종):
      - `origin`: **현재 항목(`entry`)이 대상(`targetId`)의 기원·선행 원형(`A is origin of B`, `origin_of` 방향)**임 (역관계: `derived_from` 또는 `influenced_by`)
      - `derived_from`: 현재 항목이 대상(`targetId`)에서 직접 파생됨 (역관계: `origin`)
      - `influenced_by`: 동일 문헌·문화권 내 직접 상호 작용 또는 대상(`targetId`)의 문화적·문헌적 영향을 받음 (역관계: `origin` 또는 `influenced_by`)
      - `variant_of`: 동일 존재의 지역적 변형 (양방향 대칭)
      - `similar_to`: 추상적 테마·서식지·유형 비교는 금지하며, **선더버드↔로크(초거대 괴조)처럼 두 항목을 실제 독자가 서로 혼동할 수 있을 정도로 외형·도상·현상 자체가 직접 겹치는 경우**에만 한정 (양방향 대칭)
      - `syncretized_with`: 서로 다른 전승이 역사적으로 결합·융합된 경우 (양방향 대칭)
    - `confidence`: **두 항목 간 연결 관계 자체의 근거 신뢰도**(항목 기원 고증인 `origin.certainty`와 대상이 구분되며, 코드상 4단계 상수 `CERTAINTY_LEVELS`를 공용함)

---

## 5. 현재 수록된 항목 (100편)

| ID | 표제어 | 관측 유형 (`caseType`) | 레드 코드 (`CASE`) | 태그 | 주요 참고 출처 |
|---|---|---|---|---|---|
| `zeus` | 제우스 | `phenomenon` (현상) | `CASE / ZEUS / GREECE` | `그리스`, `신격`, `변신`, `자연` | [위키백과](https://ko.wikipedia.org/wiki/%EC%A0%9C%EC%9A%B0%EC%8A%A4), [나무위키](https://namu.wiki/w/%EC%A0%9C%EC%9A%B0%EC%8A%A4) |
| `gumiho` | 구미호 | `entity` (개체) | `CASE / GUMIHO / KOREA` | `한국`, `괴수`, `변신` | [한국민속대백과사전](https://folkency.nfm.go.kr/topic/detail/5909), [위키백과](https://ko.wikipedia.org/wiki/%EA%B5%AC%EB%AF%B8%ED%98%B8) |
| `eoduksini` | 어둑시니 | `entity` (개체) | `CASE / EODUKSINI / KOREA` | `한국`, `괴수`, `금기` | [나무위키](https://namu.wiki/w/%EC%96%B4%EB%91%91%EC%8B%9C%EB%8B%88), [Folklore Bestiary](https://folklore-bestiary.vercel.app/ko/creatures/kr-eoduksini) |
| `amaterasu` | 아마테라스 | `phenomenon` (현상) | `CASE / AMATERASU / JAPAN` | `일본`, `신격`, `자연` | [위키백과](https://ko.wikipedia.org/wiki/%EC%95%84%EB%A7%88%ED%85%8C%EB%9D%BC%EC%8A%A4_%EC%98%A4%EB%AF%B4%EC%B9%B4%EB%AF%B8), [아마노이와토 신사](https://ko-62123.site-translation.com/sightseeing/6/) |
| `wendigo` | 웬디고 | `entity` (개체) | `CASE / WENDIGO / NORTH AMERICA` | `아메리카`, `괴수`, `금기`, `괴담` | [위키백과](https://ko.wikipedia.org/wiki/%EC%9B%AC%EB%94%94%EA%B3%A0), [나무위키](https://namu.wiki/w/%EC%9B%AC%EB%94%94%EA%B3%A0) |
| `pazuzu` | 파주주 | `entity` (개체) | `CASE / PAZUZU / MIDDLE EAST` | `중동`, `악마`, `자연` | [나무위키](https://namu.wiki/w/%ED%8C%8C%EC%A3%BC%EC%A3%BC), [Fairytalez](https://fairytalez.com/ko/%EC%8B%A0%ED%99%94%ED%95%99/pazuzu/) |
| `fafnir` | 파프니르 | `remnant` (변이·잔해) | `CASE / FAFNIR / NORDIC` | `북유럽`, `드래곤`, `변신`, `금기` | [나무위키](https://namu.wiki/w/%ED%8C%8C%ED%94%84%EB%8B%88%EB%A5%B4), [볼숭 일족의 사가](https://ko.wikipedia.org/wiki/%EB%B3%BC%EC%88%AD_%EC%9D%BC%EC%A1%B1%EC%9D%98_%EC%82%AC%EA%B0%80) |
| `ymir` | 이미르 | `remnant` (변이·잔해) | `CASE / YMIR / NORDIC` | `북유럽`, `거인`, `자연` | [위키백과](https://ko.wikipedia.org/wiki/%EC%9C%84%EB%AF%B8%EB%A5%B4), [나무위키](https://namu.wiki/w/%EC%9C%84%EB%AF%B8%EB%A5%B4) |
| `manticore` | 만티코어 | `entity` (개체) | `CASE / MANTICORE / MIDDLE EAST` | `중동`, `키메라`, `괴수` | `dist/entries.js` 내 수록 |
| `thunderbird` | 선더버드 | `entity` (개체) | `CASE / THUNDERBIRD / NORTH AMERICA` | `아메리카`, `괴조`, `자연` | `dist/entries.js` 내 수록 |
| `kraken` | 크라켄 | `entity` (개체) | `CASE / KRAKEN / NORDIC` | `북유럽`, `수생`, `괴수`, `자연` | `dist/entries.js` 내 수록 |
| `banshee` | 밴시 | `entity` (개체) | `CASE / BANSHEE / IRELAND` | `유럽`, `요정`, `괴담` | [위키백과](https://ko.wikipedia.org/wiki/%EB%B0%98%EC%8B%9C_(%EC%9A%94%EC%A0%95)), [나무위키](https://namu.wiki/w/%EB%B0%B4%EC%8B%9C) |
| `jiangshi` | 강시 | `entity` (개체) | `CASE / JIANGSHI / CHINA` | `중국`, `언데드`, `금기`, `괴담` | [위키백과](https://ko.wikipedia.org/wiki/%EA%B0%95%EC%8B%9C), [나무위키](https://namu.wiki/w/%EA%B0%95%EC%8B%9C) |
| `bloody-mary` | 블러디 메리 | `entity` (개체) | `CASE / BLOODY MARY / WEST` | `아메리카`, `유럽`, `유령`, `금기`, `괴담` | [위키백과](https://ko.wikipedia.org/wiki/%EB%B8%94%EB%9F%AC%EB%94%94_%EB%A9%94%EB%A6%AC_(%EC%A0%84%EC%84%A4)), [영문 위키백과](https://en.wikipedia.org/wiki/Bloody_Mary_(folklore)) |
| `pandoras-box` | 판도라의 상자 | `artifact` (유물·금기) | `CASE / PANDORA'S BOX / GREECE` | `그리스`, `유물`, `금기` | [위키백과](https://ko.wikipedia.org/wiki/%ED%8C%90%EB%8F%84%EB%9D%BC%EC%9D%98_%EC%83%81%EC%9E%90), [영문 위키백과](https://en.wikipedia.org/wiki/Pandora%27s_box) |
| `gashadokuro` | 가샤도쿠로 | `entity` (개체) | `CASE / GASHADOKURO / JAPAN` | `일본`, `거인`, `언데드`, `괴담` | [위키백과](https://ko.wikipedia.org/wiki/%EA%B0%80%EC%83%A4%EB%8F%84%EC%BF%A0%EB%A1%9C), [영문 위키백과](https://en.wikipedia.org/wiki/Gashadokuro) |
| `flying-dutchman` | 플라잉 더치맨 | `phenomenon` (현상) | `CASE / FLYING DUTCHMAN / EUROPE` | `유럽`, `유령`, `금기`, `괴담` | [위키백과](https://ko.wikipedia.org/wiki/%EB%B0%A9%ED%99%A9%ED%95%98%EB%8A%94_%EB%84%A4%EB%8D%9C%EB%9E%80%EB%93%9C%EC%9D%B8), [영문 위키백과](https://en.wikipedia.org/wiki/Flying_Dutchman) |
| `kelpie` | 켈피 | `entity` (개체) | `CASE / KELPIE / SCOTLAND` | `유럽`, `수생`, `변신`, `괴수` | [위키백과](https://ko.wikipedia.org/wiki/%EC%BC%88%ED%94%BC), [영문 위키백과](https://en.wikipedia.org/wiki/Kelpie) |
| `medusa` | 메두사 | `entity` (개체) | `CASE / MEDUSA / GREECE` | `그리스`, `키메라`, `괴수`, `금기` | [위키백과](https://ko.wikipedia.org/wiki/%EB%A9%94%EB%91%90%EC%82%AC), [영문 위키백과](https://en.wikipedia.org/wiki/Medusa) |
| `basilisk` | 바실리스크 | `entity` (개체) | `CASE / BASILISK / EUROPE` | `유럽`, `드래곤`, `키메라`, `괴수` | [위키백과](https://ko.wikipedia.org/wiki/%EB%B0%94%EC%8B%A4%EB%A6%AC%EC%8A%A4%ED%81%AC), [영문 위키백과](https://en.wikipedia.org/wiki/Basilisk) |
| `philosophers-stone` | 현자의 돌 | `artifact` (유물·금기) | `CASE / PHILOSOPHER'S STONE / EUROPE` | `유럽`, `유물`, `금기` | [위키백과](https://ko.wikipedia.org/wiki/%ED%98%84%EC%9E%90%EC%9D%98_%EB%8F%8C), [영문 위키백과](https://en.wikipedia.org/wiki/Philosopher%27s_stone) |
| `leviathan` | 리바이어던 | `entity` (개체) | `CASE / LEVIATHAN / MIDDLE EAST` | `중동`, `수생`, `괴수`, `자연` | [위키백과](https://ko.wikipedia.org/wiki/%EB%A6%AC%EC%9B%8C%EC%95%BC%EB%8B%A8), [영문 위키백과](https://en.wikipedia.org/wiki/Leviathan) |
| `anubis` | 아누비스 | `phenomenon` (현상) | `CASE / ANUBIS / EGYPT` | `이집트`, `신격`, `금기` | [위키백과](https://ko.wikipedia.org/wiki/%EC%95%84%EB%88%84%EB%B9%84%EC%8A%A4), [영문 위키백과](https://en.wikipedia.org/wiki/Anubis) |
| `ouroboros` | 우로보로스 | `phenomenon` (현상) | `CASE / OUROBOROS / EGYPT · GREECE` | `그리스`, `드래곤`, `변신` | [위키백과](https://ko.wikipedia.org/wiki/%EC%9A%B0%EB%A1%9C%EB%B3%B4%EB%A1%9C%EC%8A%A4), [영문 위키백과](https://en.wikipedia.org/wiki/Ouroboros) |
| `baba-yaga` | 바바 야가 | `entity` (개체) | `CASE / BABA YAGA / EASTERN EUROPE` | `유럽`, `괴수`, `금기`, `괴담` | [위키백과](https://ko.wikipedia.org/wiki/%EB%B0%94%EB%B0%94_%EC%95%BC%EA%B0%80), [영문 위키백과](https://en.wikipedia.org/wiki/Baba_Yaga) |
| `naga` | 나가 | `entity` (개체) | `CASE / NAGA / INDIA` | `인도`, `수생`, `괴수`, `자연` | [위키백과](https://ko.wikipedia.org/wiki/%EB%82%98%EA%B0%80), [영문 위키백과](https://en.wikipedia.org/wiki/N%C4%81ga) |
| `sphinx` | 스핑크스 | `entity` (개체) | `CASE / SPHINX / GREECE` | `그리스`, `키메라`, `괴수`, `금기` | [위키백과](https://ko.wikipedia.org/wiki/%EC%8A%A4%ED%95%91%ED%81%AC%EC%8A%A4), [영문 위키백과](https://en.wikipedia.org/wiki/Sphinx) |
| `kappa` | 갓파 | `entity` (개체) | `CASE / KAPPA / JAPAN` | `일본`, `수생`, `괴수`, `괴담` | [위키백과](https://ko.wikipedia.org/wiki/%EA%B0%93%ED%8C%8C), [영문 위키백과](https://en.wikipedia.org/wiki/Kappa_(folklore)) |
| `haetae` | 해태 | `entity` (개체) | `CASE / HAETAE / KOREA` | `한국`, `괴수`, `금기` | [위키백과](https://ko.wikipedia.org/wiki/%ED%95%B4%ED%83%9C), [영문 위키백과](https://en.wikipedia.org/wiki/Haetae) |
| `roc` | 로크 | `entity` (개체) | `CASE / ROC / MIDDLE EAST` | `중동`, `괴조`, `괴수` | [위키백과](https://ko.wikipedia.org/wiki/%EB%A1%9C%ED%81%AC_(%EC%8B%A0%ED%99%94)), [영문 위키백과](https://en.wikipedia.org/wiki/Roc_(mythology)) |
| `ra` | 라 | `phenomenon` (현상) | `CASE / RA / EGYPT` | `이집트`, `신격`, `자연` | [Budge, The Gods of the Egyptians (1904)](https://archive.org/details/cu31924092320518), [Mercer, The Pyramid Texts](https://sacred-texts.com/egy/pyt/index.htm), [위키백과](https://ko.wikipedia.org/wiki/%EB%9D%BC_(%EC%9D%B4%EC%A7%91%ED%8A%B8_%EC%8B%A0%ED%99%94)) |
| `taotie` | 도철 | `entity` (개체) | `CASE / TAOTIE / CHINA` | `중국`, `괴수`, `금기` | [中國哲學書電子化計劃 《산해경》](https://ctext.org/shan-hai-jing/bei-shan-jing/zh), [Britannica](https://www.britannica.com/art/taotie), [영문 위키백과](https://en.wikipedia.org/wiki/Taotie) |
| `garuda` | 가루다 | `entity` (개체) | `CASE / GARUDA / INDIA` | `인도`, `괴조`, `자연` | [V&A Museum](https://collections.vam.ac.uk/item/O68216/painting-garuda-returning-with-the-vase/), [Britannica](https://www.britannica.com/topic/Garuda), [영문 위키백과](https://en.wikipedia.org/wiki/Garuda) |
| `golem` | 골렘 | `entity` (개체) | `CASE / GOLEM / EUROPE` | `유럽`, `거인`, `금기` | [Jewish Encyclopedia](https://jewishencyclopedia.com/articles/6777-golem), [Britannica](https://www.britannica.com/topic/golem-Jewish-folklore), [영문 위키백과](https://en.wikipedia.org/wiki/Golem) |
| `ahuizotl` | 아후이조틀 | `entity` (개체) | `CASE / AHUIZOTL / MESOAMERICA` | `아메리카`, `수생`, `괴수`, `금기` | [Digital Florentine Codex (Getty)](https://florentinecodex.getty.edu/en/book/11/folio/72v), [Commons 부조](https://commons.wikimedia.org/wiki/File:AhuitzotlGlyphHarvard.jpg), [영문 위키백과](https://en.wikipedia.org/wiki/Ahuizotl_(mythology)) |
| `fenrir` | 펜리르 | `entity` (개체) | `CASE / FENRIR / NORDIC` | `북유럽`, `괴수`, `금기` | [Wikisource 《산문 에다》](https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Gylfaginning), [MyNDIR (SÁM 66)](https://myndir.uvic.ca/SAM66-078v.html), [한국어 위키백과](https://ko.wikipedia.org/wiki/%ED%8E%9C%EB%A6%AC%EB%A5%B4), [영문 위키백과](https://en.wikipedia.org/wiki/Fenrir) |
| `ammit` | 아미트 | `entity` (개체) | `CASE / AMMIT / EGYPT` | `이집트`, `괴수`, `키메라`, `금기` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Early_Ammit.jpg), [Budge 《사자의 서》](https://archive.org/stream/TheBookOfTheDead-Budge-1895/TheBookOfTheDead-Budge-1895_djvu.txt), [영문 위키백과](https://en.wikipedia.org/wiki/Ammit) |
| `vetala` | 베탈라 | `entity` (개체) | `CASE / VETALA / INDIA` | `인도`, `언데드`, `유령`, `괴담` | [Gutenberg 《비크람과 뱀파이어》](https://www.gutenberg.org/files/2400/2400-h/2400-h.htm), [영문 위키백과](https://en.wikipedia.org/wiki/Vetala), [베탈라판차빈샤티](https://en.wikipedia.org/wiki/Vetala_Panchavimshati) |
| `lamashtu` | 라마슈투 | `entity` (개체) | `CASE / LAMASHTU / MESOPOTAMIA` | `중동`, `악마`, `키메라`, `금기` | [루브르 박물관 AO 22205](https://collections.louvre.fr/ark:/53355/cl010120479), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Plaque_de_protection_contre_Lamashtu.jpg), [영문 위키백과](https://en.wikipedia.org/wiki/Lamashtu) |
| `leshy` | 레시 | `entity` (개체) | `CASE / LESHY / SLAVIC` | `유럽`, `요정`, `자연`, `변신` | [Wikimedia Commons (빌리빈 1906)](https://commons.wikimedia.org/wiki/File:Leshy_(1906).jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EB%A0%88%EC%8B%9C), [영문 위키백과](https://en.wikipedia.org/wiki/Leshy) |
| `jormungandr` | 요르문간드 | `entity` (개체) | `CASE / JORMUNGANDR / NORDIC` | `북유럽`, `드래곤`, `수생` | [Wikisource 《산문 에다》](https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Gylfaginning), [MyNDIR (SÁM 66)](https://myndir.uvic.ca/SAM66-079v.html), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%9A%94%EB%A5%B4%EB%AC%B8%EA%B0%84%EB%93%9C) |
| `siren` | 세이렌 | `entity` (개체) | `CASE / SIREN / GREECE` | `그리스`, `괴조`, `유령`, `금기` | [Wikisource 《오디세이아》 12권](https://en.wikisource.org/wiki/The_Odyssey_of_Homer,_with_the_Hymns,_Epigrams,_and_Battle_of_the_Frogs_and_Mice/The_Odyssey/Book_12), [대영박물관 E440](https://commons.wikimedia.org/wiki/File:Odysseus_Sirens_BM_E440_n2.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%84%B8%EC%9D%B4%EB%A0%8C) |
| `excalibur` | 엑스칼리버 | `artifact` (유물·금기) | `CASE / EXCALIBUR / EUROPE` | `유럽`, `유물`, `금기` | [Wikisource 《아서왕의 죽음》](https://en.wikisource.org/wiki/Le_Morte_d%27Arthur), [Wikimedia Commons (Pyle 1902)](https://commons.wikimedia.org/wiki/File:Excalibur_the_Sword,_Howard_Pyle_1902.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%97%91%EC%8A%A4%EC%B9%BC%EB%A6%AC%EB%B2%84) |
| `kusanagi` | 쿠사나기노쓰루기 | `artifact` (유물·금기) | `CASE / KUSANAGI / JAPAN` | `일본`, `유물`, `드래곤` | [Wikisource 《일본서기》](https://en.wikisource.org/wiki/Nihongi/Book_I), [Wikisource 《고사기》](https://en.wikisource.org/wiki/Shinto:_The_Way_of_the_Gods/Chapter_6), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%BF%A0%EC%82%AC%EB%82%98%EA%B8%B0%EB%85%B8%EC%93%B0%EB%A3%A8%EA%B8%B0) |
| `tower-of-babel` | 바벨탑 | `remnant` (잔해·흔적) | `CASE / TOWER OF BABEL / MIDDLE EAST` | `중동`, `거인`, `금기` | [Wikisource 《창세기》 11장](https://en.wikisource.org/wiki/Bible_(King_James)/Genesis#Chapter_11), [Wikimedia Commons (브뢰겔 1563)](https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_The_Tower_of_Babel_(Vienna)_-_Google_Art_Project_-_edited.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EB%B0%94%EB%B2%A8%ED%83%91) |
| `wings-of-icarus` | 이카루스의 날개 | `remnant` (잔해·흔적) | `CASE / WINGS OF ICARUS / GREECE` | `그리스`, `유물`, `금기` | [Wikisource 《변신 이야기》](https://en.wikisource.org/wiki/Translation:Metamorphoses/Daedalus_and_Icarus), [Wikimedia Commons (브뢰겔)](https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_Landscape_with_the_Fall_of_Icarus_-_Brussels,_Royal_Museums_of_Fine_Arts_of_Belgium_-_Google_Arts_%26_Culture.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%9D%B4%EC%B9%B4%EB%A3%A8%EC%8A%A4) |
| `hyakki-yagyo` | 백귀야행 | `phenomenon` (현상) | `CASE / HYAKKI YAGYO / JAPAN` | `일본`, `유령`, `괴담`, `금기` | [Wikimedia Commons (진주안 에마키)](https://commons.wikimedia.org/wiki/File:Hyakki-Yagyo-Emaki_Tsukumogami_1.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EB%B0%B1%EA%B7%80%EC%95%BC%ED%96%89), [영문 위키백과](https://en.wikipedia.org/wiki/Hyakki_Yagy%C5%8D) |
| `wild-hunt` | 와일드 헌트 | `phenomenon` (현상) | `CASE / WILD HUNT / NORDIC` | `북유럽`, `유령`, `자연`, `괴담` | [노르웨이 국립미술관 (Arbo 1872)](https://www.nasjonalmuseet.no/en/collection/object/NG.M.00258), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%99%80%EC%9D%BC%EB%93%9C_%ED%97%8C%ED%8A%B8), [영문 위키백과](https://en.wikipedia.org/wiki/Wild_Hunt) |
| `xingtian` | 형천 | `entity` (개체) | `CASE / XINGTIAN / CHINA` | `중국`, `거인`, `괴수` | [中國哲學書電子化計劃 《산해경》](https://ctext.org/shan-hai-jing/hai-wai-xi-jing/zh), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Jiang_Yinghao_-_Xingtian.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%ED%98%95%EC%B2%9C) |
| `apep` | 아펩 | `entity` (개체) | `CASE / APEP / EGYPT` | `이집트`, `드래곤`, `자연`, `금기` | [Wikimedia Commons (MET TT359)](https://commons.wikimedia.org/wiki/File:Cat_Killing_a_Serpent_MET_eg30.4.1.jpg), [Budge (1904)](https://archive.org/details/cu31924092320518), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%95%84%ED%8E%A9) |
| `yamata-no-orochi` | 야마타노오로치 | `entity` (개체) | `CASE / YAMATA NO OROCHI / JAPAN` | `일본`, `드래곤`, `괴수`, `금기` | [Wikisource 《일본서기》](https://en.wikisource.org/wiki/Nihongi/Book_I), [Wikimedia Commons (지카노부)](https://commons.wikimedia.org/wiki/File:YamataNoOrochi.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%95%BC%EB%A7%88%ED%83%80%EB%85%B8%EC%98%A4%EB%A1%9C%EC%B9%98) |
| `quetzalcoatl` | 케찰코아틀 | `entity` (개체) | `CASE / QUETZALCOATL / MESOAMERICA` | `아메리카`, `신격`, `드래곤`, `자연` | [Digital Florentine Codex (Getty)](https://florentinecodex.getty.edu/en/book/1/folio/3r), [Wikimedia Commons (코덱스 라우드)](https://commons.wikimedia.org/wiki/File:Quetzalc%C3%B3atl_como_la_serpiente_emplumada_y_el_dios_del_viento_Eh%C3%A9catl,_en_el_folio_19.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%BC%80%EC%B0%B0%EC%BD%94%EC%95%84%ED%8B%80) |
| `cerberus` | 케르베로스 | `entity` (개체) | `CASE / CERBERUS / GREECE` | `그리스`, `괴수`, `키메라`, `금기` | [Wikisource 《신통기》](https://en.wikisource.org/wiki/Theogony), [루브르 박물관 A481](https://commons.wikimedia.org/wiki/File:Herakles_Kerberos_Louvre_A481.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%BC%80%EB%A5%B4%EB%B2%A0%EB%A1%9C%EC%8A%A4) |
| `rakshasa` | 라크샤사 | `entity` (개체) | `CASE / RAKSHASA / INDIA` | `인도`, `악마`, `변신`, `괴담` | [Wikisource 《라마야나》](https://en.wikisource.org/wiki/The_Ramayana), [보스턴 미술관 (MFA)](https://commons.wikimedia.org/wiki/File:Army_of_ravana.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EB%9D%BC%ED%81%AC%EC%83%A4%EC%82%AC) |
| `rahu` | 라후 | `phenomenon` (현상) | `CASE / RAHU / INDIA` | `인도`, `신격`, `자연`, `금기` | [Wikisource 《마하바라타》 아디파르바](https://en.wikisource.org/wiki/The_Mahabharata/Book_1:_Adi_Parva/Section_XIX), [대영박물관 1951.7-20.2](https://commons.wikimedia.org/wiki/File:Rahu,_one_of_the_heavenly_bodies_of_the_astrology_of_India.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EB%9D%BC%ED%9B%84) |
| `will-o-the-wisp` | 윌 오 더 위습 | `phenomenon` (현상) | `CASE / WILL-O'-THE-WISP / EUROPE` | `유럽`, `유령`, `자연`, `괴담` | [Wikimedia Commons (뵈클린)](https://commons.wikimedia.org/wiki/File:Arnold_B%C3%B6cklin_-_Das_Irrlicht_-1882.jpeg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EB%8F%84%EA%B9%A8%EB%B9%84%EB%B6%88), [영문 위키백과](https://en.wikipedia.org/wiki/Will-o%27-the-wisp) |
| `labyrinth` | 크노소스 미궁 | `remnant` (변이·잔해) | `CASE / LABYRINTH / GREECE` | `그리스`, `유물`, `금기` | [Wikisource 《변신 이야기》](https://en.wikisource.org/wiki/Translation:Metamorphoses/Daedalus_and_Icarus), [베를린 화폐박물관 스타테르](https://commons.wikimedia.org/wiki/File:Knosos_-_330-300_BC_-_silver_stater_-_head_of_Ariadne_-_labyrinth_-_Berlin_MK_AM.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EB%9D%BC%EB%B9%84%EB%A6%B0%ED%86%A0%EC%8A%A4) |
| `atlantis` | 아틀란티스 | `remnant` (변이·잔해) | `CASE / ATLANTIS / GREECE` | `그리스`, `유물`, `금기` | [Wikisource 《티마이오스》](https://en.wikisource.org/wiki/Timaeus_(Jowett)), [Wikisource 《크리티아스》](https://en.wikisource.org/wiki/Critias_(Jowett)), [Wikimedia Commons (키르허 1678)](https://commons.wikimedia.org/wiki/File:Atlantis_Kircher_Mundus_subterraneus_1678.jpg) |
| `eye-of-horus` | 호루스의 눈 | `artifact` (유물·금기) | `CASE / EYE OF HORUS / EGYPT` | `이집트`, `유물`, `신격`, `금기` | [Wikimedia Commons (MET 26.7.1032)](https://commons.wikimedia.org/wiki/File:Wedjat_Eye_Amulet_MET_26.7.1032_EGDP011735.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%ED%98%B8%EB%A3%A8%EC%8A%A4%EC%9D%98_%EB%88%88), [영문 위키백과](https://en.wikipedia.org/wiki/Eye_of_Horus) |
| `mjolnir` | 묠니르 | `artifact` (유물·금기) | `CASE / MJOLNIR / NORDIC` | `북유럽`, `유물`, `자연`, `금기` | [Wikisource 《산문 에다》](https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Sk%C3%A1ldskaparm%C3%A1l), [스웨덴 역사박물관 SHM 9822:810](https://commons.wikimedia.org/wiki/File:Torshammare_fr_Sk%C3%A5ne_(KVHoA_Akademiens_M%C3%A5nadsblad_1895_s102_fig82)_vit_bakgr.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EB%AC%A0%EB%8B%88%EB%A5%B4) |
| `dokkaebi` | 도깨비 | `entity` (개체) | `CASE / DOKKAEBI / KOREA` | `한국`, `요정`, `변신`, `괴담` | [국립중앙박물관 백제 산수귀문전](https://commons.wikimedia.org/wiki/File:%EC%82%B0%EC%88%98%EA%B7%80%EB%AC%B8%EC%A0%84.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EB%8F%84%EA%B9%A8%EB%B9%84), [영문 위키백과](https://en.wikipedia.org/wiki/Dokkaebi) |
| `xiezhi` | 해치 | `entity` (개체) | `CASE / XIEZHI / CHINA` | `중국`, `괴수`, `금기` | [維基文庫 《山海經》](https://zh.wikisource.org/wiki/%E5%B1%B1%E6%B5%B7%E7%B6%93), [금몽도회 계통 목판(1875)](https://commons.wikimedia.org/wiki/File:Kaichi_encyclop%C3%A9die_japonaise_(1875),_illustration_from_kinm%C5%8D_zui.jpg), [영문 위키백과](https://en.wikipedia.org/wiki/Xiezhi) |
| `kitsune` | 키츠네 | `entity` (개체) | `CASE / KITSUNE / JAPAN` | `일본`, `요정`, `변신`, `괴담` | [요슈 치카노부 〈타마모노마에〉(1886)](https://commons.wikimedia.org/wiki/File:Tamamonomae.jpg), [영문 위키백과](https://en.wikipedia.org/wiki/Kitsune), [한국어 위키백과](https://ko.wikipedia.org/wiki/%ED%82%A4%EC%B8%A0%EB%84%A4) |
| `yaksha` | 야크샤 | `entity` (개체) | `CASE / YAKSHA / INDIA` | `인도`, `요정`, `자연`, `금기` | [마투라 파르캄 야크샤 마니바드라](https://commons.wikimedia.org/wiki/File:Yaksha_Manibhadra_-_Parkham_Mathura_circa_150_BCE.jpg), [영문 위키백과](https://en.wikipedia.org/wiki/Yaksha), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%95%BC%ED%81%AC%EC%83%A4) |
| `djinn` | 진 | `entity` (개체) | `CASE / DJINN / MIDDLE EAST` | `중동`, `악마`, `변신`, `금기` | [윌리엄 하비 〈어부와 마신〉(1838)](https://commons.wikimedia.org/wiki/File:Harvey_W,_1001_nights_(3).jpg), [영문 위키백과](https://en.wikipedia.org/wiki/Jinn), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%A7%84_(%EC%8B%A0%ED%99%94)) |
| `tiamat` | 티아마트 | `entity` (개체) | `CASE / TIAMAT / MESOPOTAMIA` | `중동`, `드래곤`, `수생`, `신격` | [레야드 《니네베와 바빌론》 도판(1853)](https://commons.wikimedia.org/wiki/File:Chaos_Monster_and_Sun_God.png), [영문 위키백과 (Enūma Eliš)](https://en.wikipedia.org/wiki/En%C5%ABma_Eli%C5%A1), [영문 위키백과 (Tiamat)](https://en.wikipedia.org/wiki/Tiamat) |
| `la-llorona` | 라 요로나 | `entity` (개체) | `CASE / LA LLORONA / LATIN AMERICA` | `아메리카`, `유령`, `수생`, `괴담` | [영문 위키백과](https://en.wikipedia.org/wiki/La_Llorona), [스페인어 위키백과](https://es.wikipedia.org/wiki/La_Llorona) (구전 민담으로 원전 도판 부재) |
| `camazotz` | 카마소츠 | `entity` (개체) | `CASE / CAMAZOTZ / MESOAMERICA` | `아메리카`, `악마`, `괴수`, `금기` | [젤러 《중앙아메리카 고대 유물》(1904)](https://commons.wikimedia.org/wiki/File:Mexican_and_Central_American_antiquities,_calendar_systems,_and_history;_(1904)_(14594695129).jpg), [영문 위키백과 (Popol Vuh)](https://en.wikipedia.org/wiki/Popol_Vuh), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%B9%B4%EB%A7%88%EC%86%8C%EC%B8%A0) |
| `doppelganger` | 도플갱어 | `phenomenon` (현상·사건) | `CASE / DOPPELGANGER / EUROPE` | `유럽`, `유령`, `변신`, `괴담` | [로세티 〈그들이 스스로를 마주했을 때〉(1864)](https://commons.wikimedia.org/wiki/File:Dante_Gabriel_Rossetti_-_How_They_Met_Themselves_(1864).jpg), [영문 위키백과](https://en.wikipedia.org/wiki/Doppelg%C3%A4nger), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EB%8F%84%ED%94%8C%EA%B0%B1%EC%96%B4) |
| `fata-morgana` | 파타 모르가나 | `phenomenon` (현상·사건) | `CASE / FATA MORGANA / EUROPE` | `유럽`, `요정`, `자연`, `괴담` | [메시나 해협 파타 모르가나 목판화](https://commons.wikimedia.org/wiki/File:The_Fata_Morgana,_As_Observed_In_The_Harbour_Of_Messina.png), [영문 위키백과](https://en.wikipedia.org/wiki/Fata_Morgana_(mirage)), [한국어 위키백과](https://ko.wikipedia.org/wiki/%ED%8C%8C%ED%83%80_%EB%AA%A8%EB%A5%B4%EA%B0%80%EB%82%98) |
| `bifrost` | 비프로스트 | `phenomenon` (현상·사건) | `CASE / BIFROST / NORDIC` | `북유럽`, `신격`, `자연`, `금기` | [Wikisource 《산문 에다》](https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Gylfaginning), [에밀 되플러 〈하늘다리의 헤임달〉](https://commons.wikimedia.org/wiki/File:Heimdall_an_der_Himmelsbr%C3%BCcke_by_E._Doepler.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EB%B9%84%ED%94%84%EB%A1%9C%EC%8A%A4%ED%8A%B8) |
| `tzitzimime` | 치치미메 | `phenomenon` (현상·사건) | `CASE / TZITZIMIME / MESOAMERICA` | `아메리카`, `악마`, `언데드`, `자연` | [《코덱스 마글리아베키아노》 제76엽](https://commons.wikimedia.org/wiki/File:Tzitzimitl.jpg), [영문 위키백과 (Tzitzimitl)](https://en.wikipedia.org/wiki/Tzitzimitl), [영문 위키백과 (Florentine Codex)](https://en.wikipedia.org/wiki/Florentine_Codex) |
| `sessho-seki` | 살생석 | `remnant` (변이·잔해) | `CASE / SESSHO-SEKI / JAPAN` | `일본`, `유물`, `금기`, `괴담` | [요시토시 〈나스노하라 살생석지도〉(1891)](https://commons.wikimedia.org/wiki/File:Tamamo-no-mae-woodblock.jpg), [영문 위키백과](https://en.wikipedia.org/wiki/Sessho-seki), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%82%B4%EC%83%9D%EC%84%9D) |
| `avalon` | 아발론 | `remnant` (변이·잔해) | `CASE / AVALON / EUROPE` | `유럽`, `요정`, `유물`, `금기` | [Wikisource 《브리타니아 열왕사》](https://en.wikisource.org/wiki/Historia_Regum_Britanniae), [번존스 〈아발론의 아서〉](https://commons.wikimedia.org/wiki/File:Burne-Jones_Last_Sleep_of_Arthur_in_Avalon_v2.jpg), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%95%84%EB%B0%9C%EB%A1%A0) |
| `naglfar` | 나글파르 | `remnant` (변이·잔해) | `CASE / NAGLFAR / NORDIC` | `북유럽`, `언데드`, `수생`, `금기` | [Wikisource 《산문 에다》](https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Gylfaginning), [Wikisource 《고 에다》](https://en.wikisource.org/wiki/Poetic_Edda), [툴스토르프 룬스톤(DR 271)](https://commons.wikimedia.org/wiki/File:Tullstorpstenen,_DR_271,Tullstorp_1-1,_Runristning_(Nagelfar).jpg) |
| `el-dorado` | 엘도라도 | `remnant` (변이·잔해) | `CASE / EL DORADO / SOUTH AMERICA` | `아메리카`, `유물`, `수생`, `금기` | [테오도르 드 브리 〈황금 인간〉(1599)](https://commons.wikimedia.org/wiki/File:Theodor_de_Bry%27s_Golden_Man.png), [영문 위키백과](https://en.wikipedia.org/wiki/El_Dorado), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%97%98%EB%8F%84%EB%9D%BC%EB%8F%84) |
| `book-of-thoth` | 토트의 서 | `artifact` (유물·금기) | `CASE / BOOK OF THOTH / EGYPT` | `이집트`, `유물`, `금기`, `괴담` | [Wikisource 《아니의 파피루스》](https://en.wikisource.org/wiki/The_Papyrus_of_Ani), [이메넴사우프 파피루스](https://commons.wikimedia.org/wiki/File:Thoth_and_Khepri_from_the_Papyrus_of_Imenemsauf.jpg), [영문 위키백과](https://en.wikipedia.org/wiki/Book_of_Thoth) |
| `canopic-jars` | 카노푸스 단지 | `artifact` (유물·금기) | `CASE / CANOPIC JARS / EGYPT` | `이집트`, `유물`, `언데드`, `금기` | [대영박물관 카노푸스 단지 4구](https://commons.wikimedia.org/wiki/File:Canopic_jars_BM_4SoH.jpg), [영문 위키백과](https://en.wikipedia.org/wiki/Canopic_jar), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%B9%B4%EB%85%B8%ED%91%B8%EC%8A%A4_%EB%8B%A8%EC%A7%80) |
| `andvaranaut` | 안드바라나우트 | `artifact` (유물·금기) | `CASE / ANDVARANAUT / NORDIC` | `북유럽`, `유물`, `금기` | [Wikisource 《볼숭그 사가》](https://en.wikisource.org/wiki/The_Story_of_the_Volsungs), [드레블레 룬스톤(U 1163)](https://commons.wikimedia.org/wiki/File:U1163_Dr%C3%A4vle_-_KMB_-_16000300012808.jpg), [영문 위키백과](https://en.wikipedia.org/wiki/Andvaranaut) |
| `solomons-ring` | 솔로몬의 반지 | `artifact` (유물·금기) | `CASE / SOLOMON'S RING / MIDDLE EAST` | `중동`, `유물`, `악마`, `금기` | [대영도서관 《솔로몬의 열쇠》 BL Or. 14759](https://commons.wikimedia.org/wiki/File:Clavicula_Salomonis_BL_Oriental_14759_35a.jpg), [영문 위키백과 (Testament of Solomon)](https://en.wikipedia.org/wiki/Testament_of_Solomon), [한국어 위키백과](https://ko.wikipedia.org/wiki/%EC%86%94%EB%A1%9C%EB%AA%AC) |
| `bulgasari` | 불가사리 | `entity` (개체) | `CASE / BULGASARI / KOREA` | `한국`, `괴수`, `키메라`, `금기` | [위키백과 — 불가사리 (신화)](https://ko.wikipedia.org/wiki/%EB%B6%88%EA%B0%80%EC%82%AC%EB%A6%AC), [Wikipedia — Bulgasari](https://en.wikipedia.org/wiki/Bulgasari) *(검증된 근대 이전 원전 도판 부재)* |
| `nue` | 누에 | `entity` (개체) | `CASE / NUE / JAPAN` | `일본`, `키메라`, `괴수`, `괴담` | [Wikipedia — Nue](https://en.wikipedia.org/wiki/Nue), [위키백과 — 누에 (요괴)](https://ko.wikipedia.org/wiki/%EB%88%84%EC%97%90), [Wikimedia Commons — 요시토시 〈이노 하야타와 누에〉(1890)](https://commons.wikimedia.org/wiki/File:Ii_No_Hayata_Kills_the_Nue_at_the_Imperial_Palace_LACMA_M.84.31.229.jpg) |
| `asura` | 아수라 | `entity` (개체) | `CASE / ASURA / INDIA` | `인도`, `악마`, `신격`, `금기` | [Wikipedia — Asura](https://en.wikipedia.org/wiki/Asura), [위키백과 — 아수라](https://ko.wikipedia.org/wiki/%EC%95%84%EC%88%98%EB%9D%BC), [Wikimedia Commons — 고후쿠지 아수라 상(1930s)](https://commons.wikimedia.org/wiki/File:ASURA_Kohfukuji.jpg) |
| `sekhmet` | 세크메트 | `entity` (개체) | `CASE / SEKHMET / EGYPT` | `이집트`, `신격`, `괴수`, `금기` | [Wikipedia — Sekhmet](https://en.wikipedia.org/wiki/Sekhmet), [위키백과 — 세크메트](https://ko.wikipedia.org/wiki/%EC%84%B8%ED%81%AC%EB%A9%94%ED%8A%B8), [Wikimedia Commons — 루브르 박물관 세크메트 석상(CC0)](https://commons.wikimedia.org/wiki/File:D%C3%A9esse_Sekhmet_-_18%C3%A8_dynastie.jpg) |
| `anzu` | 안주 | `entity` (개체) | `CASE / ANZU / MESOPOTAMIA` | `중동`, `괴조`, `키메라`, `금기` | [Wikipedia — Anzû](https://en.wikipedia.org/wiki/Anz%C3%BB), [Wikimedia Commons — 텔 알우바이드 임두구드(안주) 구리 부조](https://commons.wikimedia.org/wiki/File:Frieze_of_Imdugud_(Anzu)_grasping_a_pair_of_deer,_from_Tell_Al-Ubaid..JPG) |
| `typhon` | 티폰 | `entity` (개체) | `CASE / TYPHON / GREECE` | `그리스`, `거인`, `괴수`, `자연` | [Wikisource — Theogony (Hesiod)](https://en.wikisource.org/wiki/Theogony), [Wikipedia — Typhon](https://en.wikipedia.org/wiki/Typhon), [위키백과 — 티폰](https://ko.wikipedia.org/wiki/%ED%8B%B0%ED%8F%B0), [Wikimedia Commons — 뮌헨 고대 도기 티폰 도판](https://commons.wikimedia.org/wiki/File:Typhon_Staatliche_Antikensammlungen_596.jpg) |
| `balor` | 발로르 | `entity` (개체) | `CASE / BALOR / IRELAND` | `유럽`, `거인`, `악마`, `금기` | [Wikipedia — Balor](https://en.wikipedia.org/wiki/Balor), [위키백과 — 발로르](https://ko.wikipedia.org/wiki/%EB%B0%9C%EB%A1%9C%EB%A5%B4) *(독립 고전 도판 부재)* |
| `cipactli` | 시파크틀리 | `entity` (개체) | `CASE / CIPACTLI / MESOAMERICA` | `아메리카`, `괴수`, `수생`, `신격` | [Wikipedia — Cipactli](https://en.wikipedia.org/wiki/Cipactli), [Wikimedia Commons — 《코덱스 보르기아》 시파크틀리 도상](https://commons.wikimedia.org/wiki/File:Cipactli_2.jpg) |
| `fimbulwinter` | 핌불베트르 | `phenomenon` (현상·사건) | `CASE / FIMBULWINTER / NORDIC` | `북유럽`, `자연`, `금기` | [Wikisource — The Prose Edda (Gylfaginning)](https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Gylfaginning), [Wikipedia — Fimbulwinter](https://en.wikipedia.org/wiki/Fimbulwinter), [위키백과 — 핌불베트르](https://ko.wikipedia.org/wiki/%ED%95%8C%EB%B6%88%EB%B2%A0%ED%8A%B8%EB%A5%B4) *(비형상 기후 현상으로 원전 도판 부재)* |
| `charybdis` | 카리브디스 | `phenomenon` (현상·사건) | `CASE / CHARYBDIS / GREECE` | `그리스`, `수생`, `자연`, `금기` | [Wikisource — The Odyssey (Book XII)](https://en.wikisource.org/wiki/The_Odyssey_(Butler)/Book_XII), [Wikipedia — Charybdis](https://en.wikipedia.org/wiki/Charybdis), [위키백과 — 카리브디스](https://ko.wikipedia.org/wiki/%EC%B9%B4%EB%A6%AC%EB%B8%8C%EB%94%94%EC%8A%A4), [Wikimedia Commons — 윌리엄 브롬리 〈스킬라와 카리브디스〉(1806)](https://commons.wikimedia.org/wiki/File:William_Bromley_-_Odysseus_Between_Scylla_and_Charybdis,_1806.jpg) |
| `walpurgisnacht` | 발푸르기스의 밤 | `phenomenon` (현상·사건) | `CASE / WALPURGISNACHT / EUROPE` | `유럽`, `악마`, `자연`, `괴담` | [Wikipedia — Walpurgis Night](https://en.wikipedia.org/wiki/Walpurgis_Night), [위키백과 — 발푸르기스의 밤](https://ko.wikipedia.org/wiki/%EB%B0%9C%ED%91%B8%EB%A5%B4%EA%B8%B0%EC%8A%A4%EC%9D%98_%EB%B0%A4), [Wikimedia Commons — 프라이토리우스 〈브로켄 산의 행위〉(1668)](https://commons.wikimedia.org/wiki/File:Praetorius_Blocksberg.jpg) |
| `nishir-dak` | 니시르 다크 | `phenomenon` (현상·사건) | `CASE / NISHIR DAK / INDIA` | `인도`, `악마`, `괴담`, `금기` | [Wikipedia — Nishir Daak](https://en.wikipedia.org/wiki/Nishir_Daak), [Wikipedia — Bengali folklore](https://en.wikipedia.org/wiki/Bengali_folklore) *(비가시 음성 전승으로 원전 도판 부재)* |
| `shambhala` | 샴발라 | `remnant` (변이·잔해) | `CASE / SHAMBHALA / INDIA` | `인도`, `유물`, `자연`, `금기` | [Wikipedia — Shambhala](https://en.wikipedia.org/wiki/Shambhala), [위키백과 — 샴발라](https://ko.wikipedia.org/wiki/%EC%83%B4%EB%B0%9C%EB%9D%BC), [Wikimedia Commons — 루빈 미술관 샴발라 만다라 탕카](https://commons.wikimedia.org/wiki/File:Mandala_of_Shambhala_(Buddhist_Pureland)_-_Rubin_Museum_of_Art_-_F1997.38.2.jpg) |
| `duat` | 두아트 | `remnant` (변이·잔해) | `CASE / DUAT / EGYPT` | `이집트`, `언데드`, `신격`, `금기` | [Wikipedia — Duat](https://en.wikipedia.org/wiki/Duat), [위키백과 — 두아트](https://ko.wikipedia.org/wiki/%EB%91%90%EC%95%84%ED%8A%B8), [Wikimedia Commons — 《관문의 서》 람세스 1세 무덤 벽화](https://commons.wikimedia.org/wiki/File:Book_of_Gates_Barque_of_Ra.jpg) |
| `niflheim` | 니플헤임 | `remnant` (변이·잔해) | `CASE / NIFLHEIM / NORDIC` | `북유럽`, `자연`, `언데드`, `금기` | [Wikipedia — Niflheim](https://en.wikipedia.org/wiki/Niflheim), [위키백과 — 니플헤임](https://ko.wikipedia.org/wiki/%EB%8B%88%ED%94%8C%ED%97%A4%EC%9E%84) *(독립 고전 도판 부재)* |
| `mictlan` | 믹틀란 | `remnant` (변이·잔해) | `CASE / MICTLAN / MESOAMERICA` | `아메리카`, `언데드`, `악마`, `금기` | [Wikipedia — Mictlān](https://en.wikipedia.org/wiki/Mictl%C4%81n), [위키백과 — 믹틀란](https://ko.wikipedia.org/wiki/%EB%AF%B9%ED%8B%80%EB%9E%80), [Wikimedia Commons — 《코덱스 보르기아》 제56엽 믹틀란테쿠틀리](https://commons.wikimedia.org/wiki/File:Codex_Borgia_page_56.jpg) |
| `nine-cauldrons` | 구정 | `artifact` (유물·금기) | `CASE / NINE CAULDRONS / CHINA` | `중국`, `유물`, `신격`, `금기` | [Wikipedia — Nine Tripod Cauldrons](https://en.wikipedia.org/wiki/Nine_Tripod_Cauldrons), [維基文庫 — 史記](https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98), [Wikimedia Commons — 천수 〈주 성왕 복년정정(九鼎)〉](https://commons.wikimedia.org/wiki/File:%E9%99%88%E4%B9%A6%E7%94%BB%E5%8E%86%E4%BB%A3%E5%B8%9D%E7%8E%8B%E9%81%93%E7%BB%9F%E5%9B%BE%E9%92%B1%E9%99%88%E7%BE%A4%E4%B9%A6%E8%B5%9E%E5%90%88%E5%86%8C11.png) |
| `heart-scarab` | 심장 스카라베 | `artifact` (유물·금기) | `CASE / HEART SCARAB / EGYPT` | `이집트`, `유물`, `언데드`, `금기` | [Wikisource — The Papyrus of Ani](https://en.wikisource.org/wiki/The_Papyrus_of_Ani), [Wikipedia — Heart scarab](https://en.wikipedia.org/wiki/Heart_scarab), [Wikimedia Commons — 메트로폴리탄 미술관 심장 스카라베(26.7.730)](https://commons.wikimedia.org/wiki/File:Heart_Scarab_MET_26.7.730_EGDP012364.jpg) |
| `smoking-mirror` | 연기의 거울 | `artifact` (유물·금기) | `CASE / SMOKING MIRROR / MESOAMERICA` | `아메리카`, `유물`, `신격`, `금기` | [Wikipedia — Mirrors in Mesoamerican culture](https://en.wikipedia.org/wiki/Mirrors_in_Mesoamerican_culture), [Wikipedia — Tezcatlipoca](https://en.wikipedia.org/wiki/Tezcatlipoca), [Wikimedia Commons — 《코덱스 보르기아》 검은 테스카틀리포카](https://commons.wikimedia.org/wiki/File:Black_Tezcatlipoca.jpg) |
| `tablets-of-destiny` | 운명의 서판 | `artifact` (유물·금기) | `CASE / TABLETS OF DESTINY / MESOPOTAMIA` | `중동`, `유물`, `신격`, `금기` | [Wikipedia — Tablet of Destinies](https://en.wikipedia.org/wiki/Tablet_of_Destinies), [Wikipedia — Enūma Eliš](https://en.wikipedia.org/wiki/En%C5%ABma_Eli%C5%A1), [Wikimedia Commons — 대영박물관 《에누마 엘리시》 K.3473 서판](https://commons.wikimedia.org/wiki/File:Enuma_Elish_K.3473.jpg) |

> **수록 현황**: 총 **100편** (`entity` 54편 · `phenomenon` 18편 · `remnant` 14편 · `artifact` 14편; `#48~#111` 64편은 교체용 레드 더미 도판 연결 상태) 모두 **26종 통합 태그 전량 사용 완료**, 전량 `caseType` · `culture` · `origin` · `relations` 분류 및 Red·Blue 도판 정비 완료. 실행 및 검증 명령은 [AGENTS.md](AGENTS.md)를 참조합니다.
