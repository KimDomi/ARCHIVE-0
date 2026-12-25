# SUMMARY — 히든 신격 11편 본체·화신 재정비 및 공개 전환

## 1. 목표
- 히든(`hidden: true`) 신격 중 현상·흔적형으로 작성됐던 11편(`amaterasu`, `ra`, `anubis` + `zeus`, `osiris`, `set`, `hecate`, `kali`, `rahu`, `tezcatlipoca`, `rainbow-serpent`)을 `HANDOFF.md` 현행 규칙에 맞춰 **본체·화신 현현 기준**으로 `red` 서사 전면 재작성 및 정식 공개(`hidden: false`)
- `blue` 표기·원전 고증·1·2차 참고 문헌(`blue.refs`) 보강 및 `anubis.nameOrig` 이집트어 음역(`Jnpw`) 통일
- `sansin`, `manaia` 2편은 사용자 지시에 따라 **미수정·`hidden: true` 유지** (`PROMPTS.md` 및 레드 이미지 교체는 외부 별도 진행)

## 2. 변경 파일 및 주요 내역

### 1차 배치 (3편)
- `data/entries/amaterasu.json` (`hidden: false`): `epi 24 / p 202`, 긴 검은 머리·흰 예복·방사형 광채 여인 본체 + 필름 인화 누락·바위 틈 봉합 / `namu.wiki`·기계번역 관광 링크 제거, `Kojiki`·`Nihongi` 추가
- `data/entries/ra.json` (`hidden: false`): `epi 20 / p 194`, 매 머리 거구·지팡이·붉은 원반·목 넓게 부풀린 독사 본체 + 사막 송전탑 점검반 일지·그림자 부재·시계 정지 / `메세크테트`·`아펩(아포피스)` 통일
- `data/entries/anubis.json` (`hidden: false`, `nameOrig: "Jnpw"`): `epi 45→27 / p 186`, 검은 자칼 머리 거구·무릎 꿇은 계량 본체 + 안치실 인계표 메모·부검 대장 빈칸 / 원전 균형 판정 및 `아미트` 통일, `Papyrus of Ani`·`Budge (1895)` 추가

### 2차 배치 (8편, `sansin`·`manaia` 유지)
- `data/entries/zeus.json` (`hidden: false`): `epi 23 / p 176`, 등반객 진술 녹취 — 벼락 쥔 수염 거구·독수리·녹은 등산 스틱 / `sections[2].title` `"변신과 진신 전승"` → `"전승"` 통일, `namu.wiki` 2개 제거 후 `Wikisource — Hesiod, Theogony` 추가
- `data/entries/osiris.json` (`hidden: false`): `epi 24 / p 198`, 박물관 수장고 야간 순찰 퇴직 사유서 — 녹색 피부·흰 붕대·높은 깃털 왕관·지팡이/도리깨·밀 싹 발자국
- `data/entries/set.json` (`hidden: false`): `epi 27 / p 195`, 사막 도로 사고 조사반 보고서 — 긴 창을 든 두 발 거구·아래로 휜 주둥이/납작한 두 귀·강풍 사고 종결
- `data/entries/hecate.json` (`hidden: false`): `epi 24 / p 208`, 삼거리 금기 규율문 — 한 허리 세 몸·세 머리·횃불·열쇠·들개·달걀
- `data/entries/kali.json` (`hidden: false`): `epi 25 / p 206`, 야간 철거 중단 보고 — 검푸른 피부·해골 목걸이·여러 팔(도끼/잘린 머리)·긴 붉은 혀
- `data/entries/rahu.json` (`hidden: false`): `epi 25 / p 199`, 야간 항공편 조종실 보고 — 달을 문 검붉은 거대한 머리·잘린 목 단면·건조한 착륙 결말
- `data/entries/tezcatlipoca.json` (`hidden: false`): `epi 28 / p 196`, 현장 스케치북 마지막 장 — 검은/노란 얼굴 줄무늬·잘린 오른발의 흑요석 거울·연기
- `data/entries/rainbow-serpent.json` (`hidden: false`): `epi 28 / p 203`, 시추 중단 사진·마지막 기록 — 흙탕물 위로 솟은 오색 거대 뱀 본체·협곡 수몰

### 빌드 산출물 자동 갱신
- `dist/entries.js`, `dist/data/entries/*.json`(11편), `dist/data/search-body.json`, `dist/app.js`, `dist/index.html` (`v=60db41ea266a`)

## 3. 검증 결과
- `node scripts-build-data.mjs --clean`: 통과 (`v=60db41ea266a`, 343편)
- `node scripts-versions.mjs`: 통과
- 전체 JS 구문 검사(`node --check`): 통과
- `node test.mjs`: `PASS: 269 entries, 28 unified tags, media dims, filters, and settings contract`
- `node test-backup.mjs`: `PASS`
- `node test-native.mjs`: `PASS`
- `node scripts-stats.mjs`:
  - `Visible: 269 / Hidden: 74` (`entity` 공개 `265`, 숨김 `30`)
  - `Community / Auxiliary Refs`: `4 → 2` (`fafnir`, `ymir`만 잔존, 둘 다 hidden)
  - `RED Epigraph > 32 chars`: `pub 0 / hid 10`
  - `RED Paragraphs outside 120-210 chars`: `pub 0 / hid 9`
- 검증 중 포착·수정:
  1. `ra` 초안 `코브라`에 `nameKo`(`라`) 포함 → `목을 넓게 부풀린 독사`로 교체
  2. `amaterasu`(212자), `set`(213자), `tezcatlipoca`(212자) 분량 초과 → 각 `202` / `195` / `196`자로 압축

## 4. 후속 작업
- 외부 작업 완료 후 재작성한 11편의 레드 도판(`dist/media/red/*.webp` 원본 `resources/raw/red/*.png`)을 본체·화신 서사에 맞춰 교체하고 `npm run media && npm run build-data && npm run version-assets && npm run check` 실행
- 보류한 `sansin`(공개 가능 상태)·`manaia`(조형/그림자 경계 및 `272자` 압축 필요) 및 나머지 히든 비신격/비개체 항목 순차 정비 검토

---

# SUMMARY (추가) — `HANDOFF.md` 직접 인용 대사 규칙 신설 및 공개 11편(+`zeus` 따옴표) 개편

## 1. 목표
- `HANDOFF.md` 2절에 **직접 인용 대사 자연화 원칙(`“...”`)**을 정식 규칙으로 추가해 설명충·도감식 대사 재발 방지
- 옵션 A 대상 공개 11편(`mictlantecuhtli`, `melusine`, `ladon`, `koschei`, `baku`, `mahishasura`, `hayagriva`, `pontianak`, `redcap`, `pixiu`, `oni`)의 설명투·동화체 대사를 화자 발화에 맞는 날것 구어로 개편하고 외형·원전 묘사를 대사 밖 객관 서술로 분리
- `zeus`의 ASCII 큰따옴표(`"`)를 곡선 큰따옴표(`“...”`)로 통일

## 2. 변경 파일
- `HANDOFF.md` (2절 `직접 인용 대사 자연화 원칙` 신설)
- `data/entries/{mictlantecuhtli,melusine,ladon,koschei,baku,mahishasura,hayagriva,pontianak,redcap,pixiu,oni,zeus}.json` (12편)
- 빌드 산출물 갱신: `dist/entries.js`, `dist/data/entries/*.json`(12편), `dist/data/search-body.json`, `dist/app.js`, `dist/index.html` (`v=e91c62a7b29d`)

## 3. 검증 결과
- `node scripts-build-data.mjs --clean` (`details written: 12`, `v=e91c62a7b29d`) · `node scripts-versions.mjs` · 전체 `node --check`: 통과
- `node test.mjs`: `PASS: 269 entries, 28 unified tags, media dims, filters, and settings contract`
- `node test-backup.mjs` · `node test-native.mjs`: 통과
- `scripts-stats.mjs`: 공개 에피그래프 32자 초과 `0`, 공개 본문 120~210자 밖 `0`
- 12편 실측: 본문 `150~202자`, `asciiQuote=false` (전원 `“...”` 통일)

## 4. 후속 확인
- 보류 대상: `eoduksini`(숨김), 경계선 4편(`vodyanoy`, `garmr`, `empusa`, `eye-of-horus`) 필요 시 추후 개편

---

# SUMMARY (추가) — `baihu` 도판 교체 전제 재작성 및 공개 전환

## 1. 목표
- 사신(四神) 중 유일하게 숨김 상태였던 `baihu`(백호)의 규칙 미달 항목(`red`↔도판 모순, 2절 조건문 에피그래프, `blue` 섹션 중복·빈약함)을 정비하고 정식 공개(`hidden: false`)

## 2. 변경 파일
- `data/entries/baihu.json` (`hidden: false`)
  - `red.epigraph`: `31자 → 25자` (2절 조건문 및 불일치 소품 `총구` 제거 → 금(金)·서방·쇠 본질)
  - `red.paragraphs`: `203자` (2문단, 강서대묘 백호도 정본 특징 — 기이하게 긴 목/허리·날개형 갈기·두 번 굽은 긴 꼬리 + 서쪽 쇠붙이 쏠림·발자국 단절, 적외선/진행형/방위 모순 제거)
  - `blue.sections`: `개요`–`어원과 유래` 중복 해소(서방칠수 규·루·위·묘·필·자·삼·한대→고구려 계보 분리), `전승`·`현대 미디어에서의 변주`(《진 여신전생》·《페르소나》·《파이널 판타지 XIV》·《디지몬》 등) 보강
- 빌드 산출물 갱신: `dist/entries.js`, `dist/data/entries/baihu.json`, `dist/data/search-body.json`, `dist/app.js`, `dist/index.html` (`v=a954aa36d416`)

## 3. 검증 결과
- `node scripts-build-data.mjs --clean` (`details written: 1`, `v=a954aa36d416`) · `node scripts-versions.mjs` · 전체 `node --check`: 통과
- `node test.mjs`: `PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`
- `node test-backup.mjs` · `node test-native.mjs`: 통과
- `scripts-stats.mjs`: 공개 **`270`** / 숨김 **`73`**, 공개 에피그래프 32자 초과 `0`, 공개 본문 120~210자 밖 `0`

## 4. 후속 확인
- 외부 작업에서 `baihu` 레드 도판을 강서대묘식 긴 목·날개형 갈기·긴 굽은 꼬리 신수 형상으로 교체 후 `npm run media && npm run build-data && npm run version-assets && npm run check` 실행

---

# SUMMARY (추가) — 비공개 항목 1배치 22편 규칙 위반 일괄 정비 (`hidden: true` 유지)

## 1. 목표
- 비공개(`hidden: true`) 항목 중 `scripts-stats.mjs` 및 감사 스크립트에 포착된 명확한 규칙 위반 **22편**을 `hidden: true` 유지 상태로 일괄 정비해 자동 집계 경고 **전 항목 0건** 달성

## 2. 변경 파일 (`data/entries/*.json` 22편, 전원 `hidden: true` 유지)
- **커뮤니티 출처(`namu.wiki`) 제거 + 1차 원전 추가 (2편)**
  - `fafnir`: `Wikisource — The Story of the Volsungs`, `Poetic Edda` 추가
  - `ymir`: `Wikisource — The Prose Edda (Gylfaginning)`, `Poetic Edda` 추가 + `epigraph` `45→22자`
- **`artifact` 드론 언급 제거 · 보존/이관 문서 톤 전환 (2편)**
  - `kusanagi`: 수장고 봉인 상자 인수 인계·중량/환풍기 이상 메모
  - `mjolnir`: 보존실 납 상자 감정 중단·분실/복귀 중량 불일치 보고
- **`red.epigraph > 32자` 압축 (9편)**: `eoduksini`(대사 자연화 포함), `rusalka`, `nacken`, `mulgwisin`, `babi`, `myling`, `ratatoskr`, `jingwei`, `tower-of-babel`
- **`red.paragraphs > 210자` 압축 (9편)**: `dokkaebi`, `bennu`, `cheonma`, `nemean-lion`, `huginn-muninn`, `audhumla`, `tanngrisnir-tanngnjostr`, `changeling`(원전 유명 대사 유지), `manaia`(반인반조 본체 현현 명확화)
- 빌드 산출물 갱신: `dist/entries.js`, `dist/data/entries/*.json`(22편), `dist/data/search-body.json`, `dist/app.js`, `dist/index.html` (`v=3f6465e72355`)

## 3. 검증 결과
- `node scripts-build-data.mjs --clean` (`details written: 22`, `v=3f6465e72355`) · `node scripts-versions.mjs` · 전체 `node --check`: 통과
- `node test.mjs`: `PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`
- `node test-backup.mjs` · `node test-native.mjs`: 통과
- `node scripts-stats.mjs`:
  - `Total: 343 | Visible: 270 | Hidden: 73`
  - `Community / Auxiliary Refs`: **`0`**
  - `RED Epigraph > 32 chars`: **`pub 0 / hid 0`**
  - `RED Paragraphs outside 120-210 chars`: **`pub 0 / hid 0`**
  - `Artifacts mentioning 드론`: **`0`**

## 4. 후속 작업
- 2배치: 비공개 `entity` 도판 정합성·`WIKI_ONLY` 출처 보강 점검
- 3배치: `phenomenon`(7) · `remnant`(5) · `site`(10, `avalon`/`mictlan` 드론 검토) · `artifact`(22, 보존/이관 톤 일괄 점검) 정비 및 공개 시 `test.mjs` 비개체 숨김 단언 조정

---

# SUMMARY (추가) — 비공개 항목 2배치 `entity` 8편 정비 (`hidden: true` 유지)

## 1. 목표
- 비공개 `entity` 29편 전수 감사 결과 포착된 현상·흔적형 개체 4편을 **본체·화신 기준**으로 재작성하고, `WIKI_ONLY` 4편에 실존 검증된 1·2차 출처 보강 (`hidden: true` 전원 유지)

## 2. 변경 파일 (`data/entries/*.json` 8편, 전원 `hidden: true` 유지)
- **본체·화신 재작성 (4편)**
  - `tzitzimime` (`epi 25 / p 168`): 두개골 머리·붉은 혀·독수리 발톱·잘린 손목/심장 목걸이 해골 악령 본체 (개기일식 천문대 돔)
  - `zhulong` (`epi 27 / p 184`): 중복 에피그래프 교체 + 창백한 사람 얼굴·거대 붉은 뱀 몸통·눈 개폐 명암 전환
  - `surtr` (`epi 24 / p 167`): 검게 그을린 거구·타오르는 긴 검·현무암 용융
  - `audhumla` (`epi 23 / p 175`): 소금 빙벽을 핥는 뿔 없는 거대 암소 본체·네 갈래 우윳빛 액체·얼음 속 인간 두상
- **`WIKI_ONLY` 1·2차 자료 보강 (4편, `search_web` 실존 확인)**
  - `la-llorona`: `Library of Congress (Folklife Today)` 추가
  - `curupira`: `Instituto Butantan (gov.br)` 및 `Wikiquote (PT) — 안시에타 1560 서한` 추가
  - `myling`: `Store norske leksikon — utburd` 추가
  - `cadejo`: `Internet Archive — Miguel Ángel Asturias, Leyendas de Guatemala (1930)` 추가
- 빌드 산출물 갱신: `dist/entries.js`, `dist/data/entries/*.json`(8편), `dist/data/search-body.json`, `dist/app.js`, `dist/index.html` (`v=807feed5d574`)

## 3. 검증 결과
- `node scripts-build-data.mjs --clean` (`details written: 8`, `v=807feed5d574`) · `node scripts-versions.mjs` · 전체 `node --check`: 통과
- `node test.mjs`: `PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`
- `node test-backup.mjs` · `node test-native.mjs`: 통과
- `node scripts-stats.mjs`: `Community / Auxiliary Refs: 0`, `RED Epigraph > 32: 0/0`, `RED Paragraphs outside 120-210: 0/0`, `Artifacts mentioning 드론: 0`

## 4. 후속 작업
- 외부 작업에서 `tzitzimime`, `zhulong`, `surtr`, `audhumla` 레드 도판 교체
- 3배치: `phenomenon`(7) · `remnant`(5) · `site`(10, `avalon`/`mictlan` 드론 검토) · `artifact`(22, 보존/이관 톤 일괄 점검) 정비

---

# SUMMARY (추가) — 비공개 항목 3배치 비개체 10편 정비 (`hidden: true` 유지)

## 1. 목표
- 비공개 비개체 44편 감사 결과 포착된 `site` 드론 2편, `artifact` 규칙 위반 7편, `WIKI_ONLY` 출처 4편(직통 URL 실존 확인분)을 `hidden: true` 유지 상태로 정비 (`nishir-dak`는 직통 1·2차 URL 미확정으로 추측 삽입 없이 보류)

## 2. 변경 파일 (`data/entries/*.json` 10편, 전원 `hidden: true` 유지)
- **`site` 드론 제거 (2편)**: `avalon`(보트 측량+필름, `p 154`), `mictlan`(하강 탐사대 캠코더 정지 컷, `p 173`)
- **`artifact` 소유·이관·보존 문서 톤 전환 (7편, 자발 움직임·점프스케어·추상 감정 제거)**
  - `book-of-thoth` (`p 178`): 열람 중단 메모 + 선반 저온 이상
  - `solomons-ring` (`p 205`): 경매 위탁 취소서 + 보관 이력·재고 누락
  - `hand-of-glory` (`p 194`): 압수품 보관고 점검 일지 + 그을음·인계 거부
  - `tyrfing` (`p 177`): 기증 철회 문서 + 소유자 사고·실종 이력
  - `gu-poison` (`p 189`): 폐기 보류 기록서 + 감식반 중독·빈 번데기 (`Wikisource — 《搜神記》`, `《隋書》` 추가)
  - `pandoras-box` (`p 187`): 감정 중단 메모 + 휴직·밀봉 (`Wikisource — Works and Days` 추가)
  - `philosophers-stone` (`p 188`): 유품 실험 노트·성분/질량 불일치 (`Britannica` 추가)
- **`WIKI_ONLY` 출처 보강 (1편)**: `niflheim` (`Wikisource — Prose Edda (Gylfaginning)`, `Poetic Edda` 추가)
- 빌드 산출물 갱신: `dist/entries.js`, `dist/data/entries/*.json`(10편), `dist/data/search-body.json`, `dist/app.js`, `dist/index.html` (`v=40c656500f64`)

## 3. 검증 결과
- `node scripts-build-data.mjs --clean` (`details written: 10`, `v=40c656500f64`) · `node scripts-versions.mjs` · 전체 `node --check`: 통과
- `node test.mjs`: `PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`
- `node test-backup.mjs` · `node test-native.mjs`: 통과
- `node scripts-stats.mjs`: `Community / Auxiliary Refs: 0`, `RED Epigraph > 32: 0/0`, `RED Paragraphs outside 120-210: 0/0`, `Artifacts mentioning 드론: 0`

## 4. 후속 확인
- `nishir-dak`: 직통 1·2차 자료 URL 확보 시 추후 보강
- 외부 레드 도판 교체 완료 항목(`amaterasu`, `ra`, `anubis`, `zeus`, `osiris`, `set`, `hecate`, `kali`, `rahu`, `tezcatlipoca`, `rainbow-serpent`, `baihu`, `tzitzimime`, `zhulong`, `surtr`, `audhumla`, `kusanagi`, `mjolnir` 및 3배치 `artifact` 7편 등) 이미지 교체 후 `npm run media && npm run build-data && npm run version-assets && npm run check` 실행

---

# SUMMARY (추가) — `PROMPTS.md` / `PROMPTS_REF.md` 단일 정본 통합 및 미디어 규격 분리 (`v57.0`)

## 1. 목표
- `D:\Archive-0\file\`의 현지 프롬프트 2파일(`prompts_core_v56_25.md`, `prompts_ref_v55_10.md`)과 저장소 `PROMPTS.md`의 철학 충돌·구 코드북 혼용·중복 서술·버전 꼬임(`v56.3`/`v55.9`)을 해소
- 순수 프롬프트 생성 전용 2파일(`PROMPTS.md` 상시 코어 + `PROMPTS_REF.md` 온디맨드 레퍼런스)로 단일 정본화하고, WebP/썸네일/도판 규격은 `HANDOFF.md` 2절로 분리

## 2. 변경 파일
- `PROMPTS.md` (`v57.0`, 상시 로드 코어): **`44,684 B → 22,274 B` (`-50.2%`, 기존 `PROMPTS.md` `60,167 B` 대비 `-63.0%`)** — 5대 헌법, 2턴 프로토콜, 역할 분리 5원칙, 압축 Pre-flight, 신 직교 코드북(`M/A/L/W | C/D/O/P/E/S`), Step 4
- `PROMPTS_REF.md` (`v57.0`, 온디맨드 레퍼런스): **`32,989 B → 29,803 B` (`-9.7%`)** — 5대 실패 함정, `PROMPTS.md`에서 분리한 개체 전용 규칙, 특수 해부학 사전(영문 잠금 무손실), 비개체 3종 1단계 추출 템플릿, 배치 분산 기준, 정본 예시 5종 (전부 신 직교 코드북으로 통일)
- `HANDOFF.md`: 2절에 원본 `4:3` · WebP · 썸네일 해상도 규격(`scripts-media.mjs`) 이관 및 `PROMPTS_REF.md` 링크 연결
- `AGENTS.md` · `README.md`: `PROMPTS.md` + `PROMPTS_REF.md` 안내 링크 갱신
- 원본 보존: `D:\Archive-0\file\prompts_core_v56_25.md`, `prompts_ref_v55_10.md` 무수정 보존

## 3. 검증 결과
- 구 코드북·구 버전·LaTeX 찌꺼기 스캔(`v56.3`, `v55.9`, `v55.4`, `prompts_core_`, `prompts_ref_`, `M1a~d`, `M4a~b`, `M6b`, `C4-mega`, `C6`, `O7`, `$$`): `PROMPTS.md` **0건**, `PROMPTS_REF.md` **0건**
- Markdown 문서 변경 전용으로 코드·이미지 빌드(`npm run media`) 생략

---

# SUMMARY (추가) — `PROMPTS_REF.md` 정리 및 1차 파일럿 4편 레드 PNG 교체 저장

## 1. 변경 내용
- `PROMPTS_REF.md`:
  - 구판 정본 예시 5종(6장) 삭제 (`PROMPTS.md` 내 언급도 제거)
  - `zhulong` 1차 실패(`nearly bare scalp` → 현대 중년 탈모 증명사진 회귀, `hill ridge` → 언덕 축소) 근본 원인 교정 규칙 1줄 추가
- `resources/raw/red/*.png` 4장 변환 저장 (`1152×864`, 4:3 PNG):
  - `tzitzimime.png` (`1,318,648 B`, `M5` CCTV 옥상 돔 해골)
  - `zhulong.png` (`1,337,740 B`, `M1` 스마트폰 설원·붉은 뱀 몸통·동아시아 인면)
  - `surtr.png` (`1,516,292 B`, `M5` CCTV 진눈깨비 도로·안개 거인·용암 불꽃)
  - `audhumla.png` (`1,585,797 B`, `M2 28mm + L4` 플래시 빙하 동굴·뿔 없는 암소·젖 네 줄기·빙벽 속 두상)

## 2. 검증 및 후속 작업
- `PIL` 포맷·해상도 확인 완료 (`PNG`, `1152×864`, 4/4)
- 사용자 지시에 따라 `npm run media && npm run build-data && npm run version-assets && npm run check`는 미실행 (사용자 직접 실행 예정)

---

# SUMMARY (추가) — 1순위 1묶음 3장 PNG 저장 완료 (`baihu` 쿼터 소진 보류)

## 1. 저장 완료 (`resources/raw/red/*.png`, `1152×864` 4:3 PNG)
- `anubis.png` (`1,230,365 B`, `M1+A4+L6` 현대 병원 안치실 문틈·자칼 머리·접시 저울·흰 깃털)
- `amaterasu.png` (`1,720,334 B`, `M2 35mm+L5` 삼나무 계곡 바위 틈·흰 예복·과노출 공백 얼굴·방사형 빛살)
- `ra.png` (`1,609,766 B`, `M1+L2+W2` 송전탑·건조 사막·매 머리·붉은 원반·우라에우스·그림자 부재)

## 2. 보류 및 후속 작업
- `baihu`: `image-generator` 쿼터 소진(`HTTP 429 RESOURCE_EXHAUSTED`, 약 `4h25m` 후 리셋) — 교정 프롬프트(호랑이 해부학 긍정 잠금 + 개/그레이하운드 차단) 확정 완료, 쿼터 회복 후 또는 외부 채팅방 생성 예정
- 남은 1순위 공개 불일치 8편: `zeus`, `osiris`, `set`, `hecate`, `kali`, `rahu`, `tezcatlipoca`, `rainbow-serpent`
- 참고: `npm run media && npm run build-data && npm run version-assets && npm run check`는 사용자 직접 실행 예정

---

# SUMMARY (추가) — 이미지·썸네일 파일별 해시 캐시 버스팅(`PLATE_VERSIONS`) 적용

## 1. 목적 및 원인
- `dist/_headers`의 `/media/*`가 `Cache-Control: public, max-age=604800, stale-while-revalidate=86400`(7일)로 설정되어 있으나, 이미지 URL(`media/thumbs/*`, `media/red/*`, `media/blue/*`)에 `?v=` 쿼리가 없어 교체된 도판·썸네일이 기존 브라우저 캐시에 가려 갱신되지 않던 문제 해결

## 2. 변경 파일
- `scripts-media.mjs`:
  - `resolve_existing_hash()` 추가: 기존 `.media-cache.json`(`version: 1`)의 `mtime_ns`가 일치하고 8자 해시가 있으면 재사용, 없거나 파일이 바뀌면 실제 `.webp`의 `sha256[:8]` 계산 (기존 656장 재변환 없이 해시만 추출)
  - `new_entry`에 `main_hash`, `thumb_hash` 기록
  - `dist/plate-dims.js`에 `PLATE_DIMS`와 동일 키로 `PLATE_VERSIONS` export 추가
- `dist/plate-dims.js`: `node scripts-media.mjs`로 재생성 (`converted 0, skipped 656`, 1,310 entries, `63,006 B`)
- `dist/app.js`:
  - `PLATE_VERSIONS` import 및 `getMediaUrl(src)` 헬퍼 추가
  - 실제 로드 경로(`<img src>` 6곳, `preloadImage`, `preloadImageAsync`, `handleImageError` 재시도)에만 `?v=<hash>` 적용
  - `PLATE_DIMS`, `loadedImageSrcs`, `preloadedImages`, `data-track-src`, `data-src`, `lightboxState.src`는 기존 무쿼리 상대 경로 키 유지
- `dist/index.html`: `node scripts-versions.mjs`로 `app.js?v=...` 해시 갱신
- `test.mjs`: 필수 미디어 파일의 `PLATE_VERSIONS` 존재·형식(8자 hex) 및 디스크 실제 SHA-256 앞 8자리 일치 검증 추가
- `dist/_headers`: 7일 캐시 유지(파일별 `?v=`로 변경된 이미지만 즉시 무효화)

## 3. 검증 결과
- `node scripts-media.mjs`: `converted 0, skipped 656 unchanged raw image(s), wrote 1310 entries to dist/plate-dims.js`
- `node scripts-versions.mjs`: 완료
- `node --check` 대상 9개 JS/MJS 파일 통과
- `node test.mjs`: `PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`
- `node test-backup.mjs`: `PASS`
- `node test-native.mjs`: `PASS`
- 샘플 확인: `PLATE_VERSIONS` 키 수 `1310` (`PLATE_DIMS`와 일치), 교체 7편 해시 정상 생성 확인

## 4. 후속 작업
- 변경 사항 커밋/푸시 및 Cloudflare 배포(`npm run deploy` 또는 Git 자동 배포) 후 실사이트 반영 확인
- `dist/plate-dims.js` 갱신 흐름: 향후 `npm run media` 실행 시 `PLATE_VERSIONS` 자동 갱신 → `npm run version-assets`로 `app.js`/`index.html` 해시 전파

---

# SUMMARY (추가) — PC 와이드 레이아웃 개편 (옵션 A: 순수 CSS, 1열 읽기 유지)

## 1. 목적
- 모바일 중심 `960px` 고정폭·상한 3/4열 도감 구조를 `1080px+` PC 화면에 맞게 확장하되, 가독성을 위해 상세·목록은 **1열 중앙 정렬**로 유지(2단 분리 시안은 사용자 피드백으로 철회). 모바일·태블릿(`<1080px`) 및 Android Capacitor 레이아웃·`app.js`/`index.html` DOM 계약은 무변경 보존

## 2. 변경 파일
- `dist/app.js`:
  - `getDetailPagerTargets()` 분리로 하단·좌우 이동 대상 로직 통합
  - `renderDetailSideNavHtml()` 추가 후 레드/블루 상세 `<section class="entry-detail-page">` 하위에 배치 (`title`/`aria-label`로 이전·다음 항목명 표시, 기존 `nav-entry`/`random-prev`/`random-next` 재사용)
- `dist/style.css` (`@media (min-width: 1080px)` 블록 추가, `.detail-side-nav` 모바일 숨김 포함):
  - **셸 확장 및 좌표 동기화**: `.app`·`nav[aria-label="주 메뉴"]` `max-width: 1320px`, `header`/`page-pad` 좌우 여백 `32px`, 설정 패널(`.page-pad:has(> .panel)`) `max-width: 780px` 중앙 정렬, `.detail-fab-stack`·`.entry-ghost-stamp`·`.page-gesture-guide` 우측 기준점을 `1320px` 셸에 맞춰 재계산
  - **도감 그리드 확장**: `GALLERY_PAGE_SIZE = 72`의 약수에 맞춰 기본 **4열**(18행), 모아보기 **6열**(12행)으로 확장
  - **상세 목록(`hairline-list`)**: 1열 유지
  - **레드/블루 상세**: 1열 중앙 유지하되 PC 화면 여유 폭만 소폭 상향(레드 도판·본문 `680px`, 블루 본문 `760px`, 블루 도판 `600px`)
  - **상세 좌우 이동 버튼(`.detail-side-nav`)**: `<1080px` 숨김, `>=1080px`에서 좌우 여백 중앙 `fixed` 정사각형(`48×48px`, `z-index: 32`, 호버 시 테두리·아이콘 넛지 강조), 첫 방문 `.page-gesture-guide`는 겹침 방지를 위해 `top: calc(50% + 56px)`로 하향 이동
- `dist/index.html`: `node scripts-versions.mjs`로 `app.js?v=...`·`style.css?v=...` 해시 갱신

## 3. 검증 결과
- `node scripts-versions.mjs`: `Updated asset version hashes in dist/.`
- `dist/style.css` 중괄호 짝 검사: `brace depth: 0`
- `node test.mjs` / `node test-backup.mjs` / `node test-native.mjs`: 전부 `PASS`

## 4. 후속 작업
- 필요 시 `hairline-list` 2열 복귀 또는 도판/본문 최대 폭 미세 조정 후 커밋/푸시·배포


