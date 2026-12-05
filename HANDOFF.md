# ARCHIVE 0 — 기획 정리 및 형제 저장소 정렬 인수인계 문서

다른 채팅방이나 로컬 개발 환경에서 바로 작업을 이어갈 수 있도록 확정된 기획, 형제 저장소(`dictionnaire-infernal-app` · `toriyama-sekien-yokai-app`) 기준 코어 구조, 태그 체계, 현재 수록 항목(29편)을 정리했습니다.

> **필수 선행 안내**: 새 항목을 추가하거나 레드 이미지를 생성·재작업할 때는 반드시 **[AGENTS.md](AGENTS.md)**와 **[PROMPTS.md](PROMPTS.md)**의 2단계 프롬프트 레시피를 먼저 읽고 그대로 따릅니다.

---

## 1. 프로젝트 개요

- **프로젝트명**: **ARCHIVE 0** (`font-weight: 900` 헤비 고딕 워드마크)
- **핵심 콘셉트**: 전 세계의 신화·전승·괴이를 두 가지 시선으로 기록·교차 열람하는 모바일·PC 반응형(최대 `960px`) 웹앱
  - **블루 모드 (도감)**: 고전 문헌·민속학·신화학 기반의 객관적 백과사전
  - **레드 모드 (CASE)**: 신화적 실체가 현대에 남긴 흔적·현상·접촉을 기록한 사건 파일
- **핵심 원칙**: 모든 항목을 '살아있는 괴물(크리처)'로 억지 해석하지 않고, 원전 신화의 설정(사망, 봉인, 변이, 자연 현상 등)을 존중한 채 **현대에 관측 가능한 이상 흔적(잔향·현상)**으로 재해석한다.
- **아카이브 관측 유형 (`caseType`, 1차 분류 기준)**:
  1. **`entity` (개체)**: 인간 세상에서 직접 조우하거나 반복 목격되는 괴이·요괴·괴수 → 파운드 푸티지, 목격자 진술, 야간 촬영 필름 중심 (예: 구미호, 어둑시니, 웬디고, 만티코어)
  2. **`phenomenon` (현상)**: 고대인들이 신격·초자연으로 이름 붙인 압도적 자연·기상·천문·집단 이상 → 인격신을 괴물처럼 묘사하지 않고 기상 관측·전파·천문 이상 기록으로 접근 (예: 제우스, 아마테라스, 우로보로스)
  3. **`remnant` (변이·잔해)**: 신화 속 사건(죽음, 저주, 둔갑 등) 이후 남겨진 결과물이나 변이 사례 → 지질·유적 탐사 기록, 의학적·심리적 변이 보고서로 접근 (예: 이미르, 파프니르)
  4. **`artifact` (유물·금기)**: 특정 사물이나 금기 자체가 이상 사건의 매개 또는 원인이 되는 경우 → 발굴·분실 보고서, 개봉 이후 확산된 잔류 현상 추적 기록으로 접근 (예: 판도라의 상자, 현자의 돌, 아누비스)
- **신규 항목 선별 기준**: 새 신화·전승 항목을 추가할 때는 아래 질문 하나를 통과하는지 확인한다.
  > "이 신화 요소가 현대의 필름, 관측 장비, 혹은 목격자의 일지에 우연히 걸렸을 때 기이한 장면이 한 컷 떠오르는가?"
  - **수록**: 신격·괴수·유물·사건의 구분과 무관하게 현대 관측 기록으로 치환했을 때 선명한 장면과 서사가 나오는 항목
  - **보류/제외**: 유명하더라도 단순 영웅담, 가계도, 도덕적 우화에 머물러 현대 미스터리 사건으로 전환하기 어려운 항목
- **형제 저장소 정렬**: [지옥사전](https://dictionnaire-infernal-app.pages.dev/)·[요괴 도감](https://toriyama-sekien-yokai-app.pages.dev/)과 일괄 패치 가능하도록 코어 계약 정렬 완료
  - 셸 DOM: `.app`, `<header>`, `<main id="main">`, `<nav aria-label="주 메뉴">`, `<dialog id="modal">`, `#backupfile`, `#toast`, FOUC 방지 인라인 스크립트
  - CSS·모듈 시그니처: `.panel`, `.setting-row`, `.segmented`, `.setting-switch`, `.setting-action-btn`, `settings.js`, `backup.js`, `native.js`
  - 인터랙션·테스트: `[data-action]` 단일 이벤트 위임, IME 안전 부분 검색, `test.mjs` · `test-backup.mjs` · `test-native.mjs`

---

## 2. 확정된 듀얼 시점 기획 (Red / Blue)

### 레드 모드 (`data-pill="red"`, 몰입 / CASE 아카이브)
- **이미지 생성 작업 순서 (필수)**: 레드 이미지를 만들 때는 임의 프롬프트를 쓰지 않고 **[PROMPTS.md](PROMPTS.md)**의 `caseType`별 2단계 레시피로 `resources/raw/red/<id>.png`(`4:3`, `1200×896`)를 생성한다.
- **블루 도판·원전 설정 정렬**:
  - **블루 모드 고전 삽화를 먼저 수집**한 뒤 해당 도상의 핵심 특징·구도 또는 원전 설정을 토대로 레드 현장 사진을 생성한다(대중적 인식과 지나치게 어긋나면 블루 도판 자체를 대표 계보 도판으로 재선정; `blue.image: null` 예외 항목만 원전 문헌 직접 참조).
  - **현상(`phenomenon`)·변이·잔해(`remnant`)·유물·금기(`artifact`) 항목은 인격체·괴물 형상 없이** 기상·지질·유물·의료 이상 흔적만으로도 레드 사진과 서사를 구성한다.
  - 선명한 중앙 크리처 포즈·CGI·판타지 느낌을 배제하고 **원근 척도(안개·능선·전경 수풀 등)와 각 관측 매체 특유의 노이즈·노출 편차·흔들림 블러·부분 훼손**으로 현장 채록 톤을 유지한다.
- **비주얼·레이어 순서**:
  - 딥 블랙(`#050607`), `4:3` 비율(`1200×896` 생성 → WebP `960×717` / 썸네일 `480×358`)
  - 상세 히어로(`.red-hero-wrap`) 적층: **이미지(`.red-hero-btn`, `z:1`) → 폰트(`.red-hero-meta`, `z:2`) → 스캔라인(`.vhs-scanlines`, `z:3`) → 하단 비네트(`.red-hero-fade`, `z:4`)** (최하단만 `0.26~0.56`으로 옅게 눌러줌)
- **라벨·타이포그래피**:
  - 넘버링 없이 단일 슬래시 **`CASE / 영문 표제어 / REGION`** 형식(단일 국가 `KOREA`·`JAPAN`·`INDIA`·`EGYPT`, 다지역 `EAST ASIA`·`NORTH AMERICA`·`MIDDLE EAST`·`NORDIC` 등; 갤러리·페이저는 `CASE / 영문 표제어`)
  - 사진 라벨(`.tape-code`): 오프라인 내장 폰트 **`Saira Condensed`**(`--font-camera`, `weight: 400`, `dist/fonts/`), 색상 **`#b8c0b9`**(`text-shadow` 포함)
- **전환 노이즈·그레인**: `#vhs-overlay`는 GPU 합성(`transform: translate3d`, `opacity`) 기반 **`280ms`** 정적 스노우·트래킹 바로 구현(레드 모드 전환/열기/닫기/탭/히스토리 이동 `render()` 직후 발동). `.grain-overlay`는 아주 옅은 도트 그레인(`opacity: 0.45`)만 유지.
- **삽화 도감 성능**: `1:1` 폴라로이드 인화지(`.is-polaroid`)는 SVG `feTurbulence`·대형 다중 `box-shadow`를 배제하고 경량 그라데이션·단순 그림자만 사용. 호버는 `@media (hover: hover) and (pointer: fine)` 한정, 터치 환경에선 스크롤 중 고정 바 `backdrop-filter`와 썸네일 CSS `filter` 체인 생략.
- **서사 규칙 (`epigraph` + 1문단 `160~210자` 내외, 한글 항목명 비노출)**:
  - `red.epigraph`: 원전 신화·민속 전승 핵심을 **과거 시제 종결어미(과거형 해라체 · `~였다`/`~었다`/`~았다` 등)** 1문장으로 요약(`~인다`/`~는다` 현재형·백과/오역 해설 금지)
  - `red.paragraphs`: 원전 모티프를 현장 증언·물증·물리 이상 그 자체로 녹이며 **`"~라는 옛 구전처럼"`, `"~박물지 기록대로"`, `"~오역 탓에"` 같은 백과 인용 문구 금지**. 실제 이미지·도판 디테일과 모순되는 과장 수식어 회피
  - **촬영·관측 매체 다양화**: 블랙박스, 방범·선교 CCTV, 적외선 트레일캠, 바디캠, 드론 열화상/항공샷, 레이더·소나, 기상 감시탑, 원격 내시경, 타임랩스 등 환경에 맞는 매체를 적극 활용하되 **이미지에 없는 장비 묘사 금지**
  - **연구자 아카이브 시점 & 도입 다양화**: 인간의 인지·척도·시간과 기억이 어긋나는 **코스믹 호러** 톤 유지. `~의 기록엔`·`~회수한 필름에는` 같은 천편일률적 첫 문장 반복 피하기
  - **금지 항목 & 분량**: 한글 표제어 직접 노출 금지(익명 지칭 사용), **특정 연도·날짜 및 특정 지명·장소명(국가·지역 고유명사) 본문/이미지 타임스탬프 언급 금지**, **1문단 고정(`paragraphs.length === 1`)**, **공백 포함 `160~210자` 내외(최대 `230자` 이내)**

### 블루 모드 (`data-pill="blue"`, 객관 아카이브 도감)
- **선행 수집 & 대중성 우선**: 위키미디어 공용(PD·CC)의 검증된 **고전·역사 판화·유물 도판**을 **레드 이미지보다 먼저 수집**해 원본 비율 그대로 수록(`dist/entries.js` 내 출처 URL 주석 표기). 마이너한 도판보다 가장 대표적이고 상징적인 고전 삽화 선정.
- **테마 & 예외 규칙**: 설정에서 **페이퍼 라이트 / 미드나잇 다크(`#0d1321`) / 시스템** 전환 지원. 검증된 당사자 고전 삽화가 없으면 임의 대체하지 않고 **`blue.image: null` + `blue.missingReason` 명시**(`.blue-no-plate` 카드 및 도감 `.is-empty` 프레임 처리).
- **구성**: 한글/원어 표제어 + 통합 태그 → 도판 → **개요 / 어원과 유래 / 전승 / 현대 미디어에서의 변주** 4섹션 → **기원 및 전승 맥락(`origin`·`culture`)** → **연관 항목(`relations`: 유형·확실성·근거 1줄)** → 검증된 외부 참고 문헌 링크

---

## 3. 확정된 UI/UX 및 코어 규칙

- **상단 바 (`50px`)**: `ARCHIVE 0` 워드마크(상세에서만 `<` 뒤로 가기 화살표 표시), 레드/블루 원형 도트 스위치, 상세 전용 자동 열람 체크 & 책갈피 아이콘, **무작위 열람 전용 필터 아이콘(`#btn-random-filter`)**
- **3개 하단 탭**: `사전 탐색`(목록/도감 전환 · 즐겨찾기 퀵 전환 · 검색창 옆 필터 모달로 상태/권역/관측 유형/태그 관리 · 수록 번호/가나다 정렬, 레거시 `#gallery`·`#library` 호환), `무작위 열람`(첫 진입 기본 화면 · 열람 상태/지역/관측 유형 필터 모달 · 하단/스와이프 히스토리 이동), `설정` *(기존 `나의 서재` 탭은 `사전 탐색` 즐겨찾기 필터로 통합)*
- **상세 라우팅·조작**: `activeTab` + `activeEntryId` 분리(탭·스크롤 복원), 일반 이동 시 URL 해시 없이 `history.state`만 기록(새로고침 시 기본 화면 복귀; 초기 `#entry/<id>`/`#<tab>`/`#entry=<id>` 진입만 허용 후 주소 정리), 키보드 `←`/`→`·`Esc`, 모바일 스와이프, PC 드래그, 우측 하단 3버튼 스택(`목록으로` 상시 표시 + `wheel` 반응)
- **공통 모듈 규칙**: `applySettingsToDocument()`는 유효 테마 문자열 반환, `normalizeSettings`는 `normal | large`, `backup.js`는 `legacyMap`·빈 백업 검증 지원, `native.js`는 `Archive0Native`·`archive0-back`·`archive0-app-resume` 사용, `syncWakeLock()`은 상세·모달·무작위 화면에서만 활성

---

## 4. 확정된 태그·권역·관측 유형·관계 체계 (`dist/entries.js`)

- **3축 단일 단어 통합 태그 (26종)**:
  - **문화권 (`CULTURE_TAGS`, 10종)**: `한국`, `일본`, `중국`, `인도`, `이집트`, `그리스`, `북유럽`, `유럽`, `중동`, `아메리카`
  - **유형 (`TYPE_TAGS`, 12종)**: `신격`, `악마`, `괴수`, `드래곤`, `거인`, `키메라`, `괴조`, `수생`, `요정`, `언데드`, `유령`, `유물` (`인물`·`장소` 삭제됨)
  - **성질 (`TRAIT_TAGS`, 4종)**: `자연`, `변신`, `금기`, `괴담`
- **권역 필터 (`REGIONS`, 9종)**: `all`(전체) · `east-asia`(동아시아) · `south-asia`(인도) · `egypt`(이집트) · `greco-roman`(그리스) · `nordic`(북유럽) · `europe`(유럽) · `middle-east`(중동) · `americas-other`(아메리카)
- **관측 유형 (`CASE_TYPES` / `caseType`, 4종)**: `entity`(개체) · `phenomenon`(현상) · `remnant`(변이·잔해) · `artifact`(유물·금기) — 제작 기준 메타 및 `사전 탐색`·`무작위 열람 필터` UI 연동(기존 26종 태그 및 형제 저장소 코어 계약 유지)
- **비교민속학 메타 (블루 모드 전용, `culture` · `origin` · `relations`)**:
  - `culture`: 실제 전승 문화권 배열(권역 `region`과 분리 관리, 유사 문화권 항목은 합치지 않고 독립 보존)
  - `origin`: `{ firstRecorded, culture, spread, certainty }` (`confirmed` · `probable` · `uncertain` · `unknown`)
  - `relations`: `[{ targetId, type, confidence, note }]` (`origin` · `derived_from` · `influenced_by` · `variant_of` · `similar_to` · `syncretized_with`), `relatedIds`는 하위 호환을 위해 `relations`와 동기화 유지

---

## 5. 현재 수록된 항목 (29편)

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
| `manticore` | 만티코어 | `entity` (개체) | `CASE / MANTICORE / MIDDLE EAST` | `중동`, `키메라`, `괴수` | `dist/entries.js` 내 검증 출처 수록 |
| `thunderbird` | 선더버드 | `entity` (개체) | `CASE / THUNDERBIRD / NORTH AMERICA` | `아메리카`, `괴조`, `자연` | `dist/entries.js` 내 검증 출처 수록 |
| `kraken` | 크라켄 | `entity` (개체) | `CASE / KRAKEN / NORDIC` | `북유럽`, `수생`, `괴수`, `자연` | `dist/entries.js` 내 검증 출처 수록 |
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
| `anubis` | 아누비스 | `artifact` (유물·금기) | `CASE / ANUBIS / EGYPT` | `이집트`, `신격`, `유물`, `금기` | [위키백과](https://ko.wikipedia.org/wiki/%EC%95%84%EB%88%84%EB%B9%84%EC%8A%A4), [영문 위키백과](https://en.wikipedia.org/wiki/Anubis) |
| `ouroboros` | 우로보로스 | `phenomenon` (현상) | `CASE / OUROBOROS / GREECE` | `그리스`, `드래곤`, `변신` | [위키백과](https://ko.wikipedia.org/wiki/%EC%9A%B0%EB%A1%9C%EB%B3%B4%EB%A1%9C%EC%8A%A4), [영문 위키백과](https://en.wikipedia.org/wiki/Ouroboros) |
| `baba-yaga` | 바바 야가 | `entity` (개체) | `CASE / BABA YAGA / EASTERN EUROPE` | `유럽`, `괴수`, `금기`, `괴담` | [위키백과](https://ko.wikipedia.org/wiki/%EB%B0%94%EB%B0%94_%EC%95%BC%EA%B0%80), [영문 위키백과](https://en.wikipedia.org/wiki/Baba_Yaga) |
| `naga` | 나가 | `entity` (개체) | `CASE / NAGA / INDIA` | `인도`, `수생`, `괴수`, `자연` | [위키백과](https://ko.wikipedia.org/wiki/%EB%82%98%EA%B0%80), [영문 위키백과](https://en.wikipedia.org/wiki/N%C4%81ga) |
| `sphinx` | 스핑크스 | `entity` (개체) | `CASE / SPHINX / GREECE` | `그리스`, `키메라`, `괴수`, `금기` | [위키백과](https://ko.wikipedia.org/wiki/%EC%8A%A4%ED%95%91%ED%81%AC%EC%8A%A4), [영문 위키백과](https://en.wikipedia.org/wiki/Sphinx) |
| `kappa` | 갓파 | `entity` (개체) | `CASE / KAPPA / JAPAN` | `일본`, `수생`, `괴수`, `괴담` | [위키백과](https://ko.wikipedia.org/wiki/%EA%B0%93%ED%8C%8C), [영문 위키백과](https://en.wikipedia.org/wiki/Kappa_(folklore)) |
| `haetae` | 해태 | `artifact` (유물·금기) | `CASE / HAETAE / KOREA` | `한국`, `괴수`, `유물`, `금기` | [위키백과](https://ko.wikipedia.org/wiki/%ED%95%B4%ED%83%9C), [영문 위키백과](https://en.wikipedia.org/wiki/Haetae) |

> **수록 현황**: 총 29편 모두 **26종 통합 태그 전량 사용 완료**, 29편 전량 `caseType` · `culture` · `origin` · `relations` 분류, 관측 유형별 Red 도판 및 검증된 Blue 도판(또는 미수록 사유) 정비 완료.

---

## 6. 로컬 검증 및 배포 명령어

```bash
npm run dev             # 로컬 개발 서버
npm run media           # resources/raw -> dist/media WebP + 썸네일 + plate-dims.js
npm run version-assets  # dist/ 에셋 SHA-256 캐시 버스팅
npm run check           # 전체 구문 검사 + test.mjs + test-backup.mjs + test-native.mjs
npm run deploy          # Cloudflare 배포
```
