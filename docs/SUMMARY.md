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
- 추가 보완 (보기 방식 팝오버 라벨 동기화): `dist/app.js`에 `view-label-wide`(`도감 · 4열` / `도감 · 6열`) 추가, `dist/style.css`에 `<540px`(2/3열)·`540–1079px`(3/4열)·`>=1080px`(4/6열) 분기 및 `HANDOFF.md` §3 문구 갱신

## 3. 검증 결과
- `node scripts-versions.mjs`: `Updated asset version hashes in dist/.`
- `dist/style.css` 중괄호 짝 검사: `brace depth: 0`
- `node test.mjs` / `node test-backup.mjs` / `node test-native.mjs`: 전부 `PASS`

## 4. 후속 작업
- 필요 시 `hairline-list` 2열 복귀 또는 도판/본문 최대 폭 미세 조정 후 커밋/푸시·배포

---

# SUMMARY (추가) — 비인간형 올스타 30편 계획 확정 및 1배치 6편 선등록 (`hidden: true`)

## 1. 변경 내용
- **신규 항목 JSON 6편 추가** (`data/entries/*.json`, `no: 356~361`, 모두 `ready: true, hidden: true`):
  - `horus` (356, 호루스), `thoth` (357, 토트), `bastet` (358, 바스테트), `hathor` (359, 하토르), `asmodeus` (360, 아스모데우스), `hraesvelgr` (361, 흐레스벨그)
- **기존 항목 양방향 `relations` / `relatedIds` 동기화 (4편)**:
  - `set` (+`horus`), `book-of-thoth` (+`thoth`), `sekhmet` (+`bastet`, `hathor`), `solomons-ring` (+`asmodeus`)
- **블루 도판 수집 (`resources/raw/blue/*`, 5장 확보 / 1장 미수록 사유 기재)**:
  - `horus.jpg` (Abydos Seti I 신전 부조, CC BY 2.0, `951×1400`)
  - `thoth.jpg` (Abydos Seti I 신전 부조, CC BY 3.0, `1400×1048`)
  - `bastet.jpg` (대영박물관 Gayer-Anderson 고양이 청동상, CC BY-SA 2.0, `902×1400`)
  - `hathor.jpg` (아니의 사자의 서 서쪽의 여인 삽화, Public Domain, `818×1400`)
  - `asmodeus.png` (《지옥사전》 1863 루이 르 브르통 목판화, Public Domain, `1144×1321`)
  - `hraesvelgr`: 위키미디어 공용 단독 고전 PD 삽화 부재 확인 → `blue.image: null` + `blue.missingReason` 기재
- **레드 도판 (`resources/raw/red/*.png`, `1152×864` 4:3 PNG)**:
  - 실생성 완료 (2장): `hathor.png` (`1,545,414 B`), `thoth.png` (`1,189,968 B`)
  - 쿼터 초과(`HTTP 429 RESOURCE_EXHAUSTED`, 약 3h10m 후 리셋) 임시 더미 플레이스홀더 (4장, `4,842 B`): `horus.png`, `bastet.png`, `asmodeus.png`, `hraesvelgr.png`
- **빌드 산출물 갱신**: `scripts-media.mjs`(11장 변환, 1,332 entries), `scripts-build-data.mjs --clean`(349 entries, `v=295f46b7002a`), `scripts-versions.mjs`

## 2. 검증 결과
- `node --check` 9개 JS/MJS 통과 (오타 수정: `asmodeus.json` `blue.image` `.png` → `.webp`)
- `node test.mjs` / `node test-backup.mjs` / `node test-native.mjs`: 전부 `PASS`
- `node scripts-stats.mjs`: `Total 349 | Visible 270 | Hidden 79 | ready=false: 0`, 커뮤니티 출처 `0`, RED 에피그래프 초과 `0`, RED 본문 범위 이탈 `0`, 드론 언급 `0`

## 3. 후속 작업
- 쿼터 리셋 후(또는 외부 채팅방) 4장(`horus`, `bastet`, `asmodeus`, `hraesvelgr`) 실제 레드 도판 생성·교체 → `npm run media && npm run build-data && npm run version-assets && npm run check`
- 6편 검수 완료 후 공개 전환(`hidden: false`) 여부 결정
- 이어서 2배치(`pan`, `hippogriff`, `catoblepas`, `amphisbaena`, `cetus`, `ophanim`) 진행

---

# SUMMARY (추가) — 2배치 6편 선등록 (`hidden: true`, 레드 이미지 생성 생략)

## 1. 변경 내용
- **신규 항목 JSON 6편 추가** (`data/entries/*.json`, `no: 362~367`, 모두 `ready: true, hidden: true`):
  - `pan` (362, 판), `hippogriff` (363, 히포그리프), `catoblepas` (364, 카토블레파스), `amphisbaena` (365, 암피스바에나), `cetus` (366, 케투스), `ophanim` (367, 오파님)
- **기존 항목 양방향 `relations` / `relatedIds` 동기화 (2편)**:
  - `satyr` (+`pan`), `griffin` (+`hippogriff`)
- **블루 도판 수집 (`resources/raw/blue/*`, 6/6 확보)**:
  - `pan.jpg` (로마 대리석 〈판과 다프니스〉, PD, `388×769`)
  - `hippogriff.jpg` (귀스타브 도레 《광란의 오를란도》 삽화, PD, `1127×1400`)
  - `catoblepas.jpg` (얀 욘스톤 1657 동판화, PD, `1400×815`)
  - `amphisbaena.png` (12세기 《애버딘 동물지》 세밀화, PD, `1140×998`)
  - `cetus.jpg` (코린토스 흑회식 도기화, CC BY-SA 3.0, `1400×1050`)
  - `ophanim.jpg` (마테우스 메리안 1630 에스겔 환상 동판화, PD, `1045×778`)
- **레드 도판 (`resources/raw/red/*.png`)**: 사용자 지시에 따라 생성 생략, 빌드·테스트용 임시 다크 플레이스홀더 PNG 6장(`1152×864`, `4,842 B`) 배치
- **빌드 산출물 갱신**: `scripts-media.mjs`(12장 변환, 1,356 entries), `scripts-build-data.mjs --clean`(355 entries, `v=3a3c577bbf96`), `scripts-versions.mjs`

## 2. 검증 결과
- `node test.mjs` / `node test-backup.mjs` / `node test-native.mjs`: 전부 `PASS` *(수정: 6편 `blue.image` 확장자 `.jpg`/`.png` → `.webp`)*
- `node scripts-stats.mjs`: `Total 355 | Visible 270 | Hidden 85 | ready=false: 0`, 커뮤니티 출처 `0`, RED 에피그래프 초과 `0`, RED 본문 범위 이탈 `0`, 드론 언급 `0`

## 3. 후속 작업
- 외부 채팅방/추후 생성으로 Batch 1 잔여 4장(`horus`, `bastet`, `asmodeus`, `hraesvelgr`) 및 Batch 2 6장 레드 도판 교체
- 이어서 3배치(`ganesha`, `hanuman`, `narasimha`, `ravana`, `seraphim`, `beelzebub`) 진행

---

# SUMMARY (추가) — 3배치 6편 선등록 (`hidden: true`, `1200×900` 플레이스홀더 적용)

## 1. 변경 내용
- **규격 문서 정리 (`HANDOFF.md` §2)**: 레드 원본 규격 `1200×900` PNG 통일 및 구 `1200×896` 폐기 표기(기존 파일·호환 유지)
- **신규 항목 JSON 6편 추가** (`data/entries/*.json`, `no: 368~373`, 모두 `ready: true, hidden: true`):
  - `ganesha` (368, 가네샤), `hanuman` (369, 하누만), `narasimha` (370, 나라심하), `ravana` (371, 라바나), `seraphim` (372, 세라핌), `beelzebub` (373, 베엘제붑)
- **기존 항목 양방향 `relations` / `relatedIds` 동기화 (4편)**:
  - `rakshasa` (+`ravana`), `kumbhakarna` (+`ravana`), `ophanim` (+`seraphim`), `asmodeus` (+`beelzebub`)
- **블루 도판 수집 (`resources/raw/blue/*`, 6/6 확보)**:
  - `ganesha.jpg` (1730년경 바솔리 화파 세밀화, PD, `1026×1400`)
  - `hanuman.jpg` (오디샤 야자엽 필사본, PD, `718×758`)
  - `narasimha.jpg` (LACMA 《바가바타 푸라나》 M.82.42.8, PD, `1400×875`)
  - `ravana.jpg` (대영박물관 상아 조각상, CC BY-SA 2.0, `1050×1400`)
  - `seraphim.jpg` (14세기 《장 드 베리의 작은 기도서》 BnF, PD, `382×450`)
  - `beelzebub.png` (《지옥사전》 1863 루이 르 브르통 삽화, PD, `701×800`)
- **레드 도판 (`resources/raw/red/*.png`)**: 생성 생략, **`1200×900`** 임시 다크 플레이스홀더 PNG 6장(`5,151 B`) 배치
- **빌드 산출물 갱신**: `scripts-media.mjs`(12장 변환, 1,380 entries), `scripts-build-data.mjs --clean`(361 entries, `v=4fbec48a82fc`), `scripts-versions.mjs`

## 2. 검증 결과
- `node test.mjs` / `node test-backup.mjs` / `node test-native.mjs`: 전부 `PASS` (단번 통과)
- `node scripts-stats.mjs`: `Total 361 | Visible 270 | Hidden 91 | ready=false: 0`, 커뮤니티 출처 `0`, RED 에피그래프 초과 `0`, RED 본문 범위 이탈 `0`, 드론 언급 `0`

## 3. 후속 작업
- 이어서 4배치(`moloch`, `yule-cat`, `mari-lwyd`, `jack-o-lantern`, `shuten-doji`, `karakasa`) 진행

---

# SUMMARY (추가) — 4배치 6편 선등록 (`hidden: true`, `1200×900` 플레이스홀더 적용)

## 1. 변경 내용
- **신규 항목 JSON 6편 추가** (`data/entries/*.json`, `no: 374~379`, 모두 `ready: true, hidden: true`):
  - `moloch` (374, 몰록), `yule-cat` (375, 율 캣), `mari-lwyd` (376, 마리 루이드), `jack-o-lantern` (377, 잭 오 랜턴), `shuten-doji` (378, 슈텐도지), `karakasa` (379, 카라카사 오바케)
- **기존 항목 계통 분리 및 양방향 `relations` 동기화 (2편)**:
  - `oni`: `aliases`에서 `"슈텐도지"`/`"Shuten-dōji"` 제거 후 `origin → shuten-doji` 양방향 연결 (C. 분화된 개체 정리)
  - `will-o-the-wisp`: `origin → jack-o-lantern` 양방향 연결
- **블루 도판 수집 (`resources/raw/blue/*`, 5장 확보 / 1장 미수록 사유 기재)**:
  - `moloch.jpg` (1897 《포스터 성서 삽화집》 동판화, PD, `1251×1400`)
  - `mari-lwyd.jpg` (웨일스 국립도서관 초기 기록 사진, PD, `947×1311`)
  - `jack-o-lantern.jpg` (아일랜드 전통 순무 등불 재현 유물, CC BY-SA 3.0, `1000×1287`)
  - `shuten-doji.jpg` (도리야마 세키엔 《금석백귀습유》 목판화, PD, `400×529`)
  - `karakasa.jpg` (에도 시대 엔신 회화, PD, `300×434`)
  - `yule-cat`: 위키미디어 공용 `Yule_Cat_illustration.jpg` 육안 검수 결과 현대 디지털 팬아트 확인 → 삭제 후 `blue.image: null` + `blue.missingReason` 기재
- **레드 도판 (`resources/raw/red/*.png`)**: 생성 생략, `1200×900` 다크 플레이스홀더 PNG 6장(`5,151 B`) 배치
- **빌드 산출물 갱신**: `scripts-media.mjs`(11장 변환, 1,402 entries), `scripts-build-data.mjs --clean`(367 entries, `v=e90dfcc3cf1b`), `scripts-versions.mjs`

## 2. 검증 결과
- `node test.mjs` / `node test-backup.mjs` / `node test-native.mjs`: 전부 `PASS` (단번 통과)
- `node scripts-stats.mjs`: `Total 367 | Visible 270 | Hidden 97 | ready=false: 0`, 커뮤니티 출처 `0`, RED 에피그래프 초과 `0`, RED 본문 범위 이탈 `0`, 드론 언급 `0`

## 3. 후속 작업
- 마지막 **5배치**(`noppera-bo`, `bul-gae`, `mothman`, `bigfoot`, `nessie`, `yeti`) 진행 — *`noppera-bo` ↔ 한국 `달걀귀신` 통합(`traditions`) 여부 결정 권장*
- 누적 미생성 레드 더미 22장(1~4배치)은 추후 일괄 외부 생성·교체

---

# SUMMARY (추가) — 5배치 6편 선등록 및 비인간형 올스타 30편 등록 완료 (`Total 343 → 373`)

## 1. 5배치 변경 내용
- **신규 항목 JSON 6편 추가** (`data/entries/*.json`, `no: 380~385`, 모두 `ready: true, hidden: true`):
  - `noppera-bo` (380, **놋페라보·달걀귀신** — `일본`·`한국` `traditions` 2종 및 `aliases` 통합, 다중 문화권 태그)
  - `bul-gae` (381, 불개)
  - `mothman` (382, 모스맨)
  - `bigfoot` (383, 빅풋 — `사스콰치` alias 통합)
  - `nessie` (384, 네스호 괴물)
  - `yeti` (385, 예티)
- **블루 도판 수집 (`resources/raw/blue/*`, 5장 확보 / 1장 미수록 사유 기재)**:
  - `noppera-bo.jpg` (다케하라 슌센 판화, PD, `420×376`)
  - `mothman.jpg` (1966 최초 목격자 로저 스카베리 원본 스케치, PD, `787×1400` — 현대 CGI 렌더 `Mothman_Artist's_Impression.png` 삭제 교체)
  - `bigfoot.png` (1967 패터슨-김린 필름 제352번 프레임, PD, `1400×988`)
  - `nessie.jpg` (1934 〈외과의사 사진〉, PD, `1400×1240`)
  - `yeti.png` (1937 히말라야 발자국 기록 사진, PD, `893×448`)
  - `bul-gae`: 위키미디어 공용 단독 고전 PD 삽화 부재 확인 → `blue.image: null` + `blue.missingReason` 기재
- **레드 도판 (`resources/raw/red/*.png`)**: 생성 생략, `1200×900` 다크 플레이스홀더 PNG 6장(`5,151 B`) 배치
- **빌드 산출물 갱신**: `scripts-media.mjs`(11장 변환, 1,424 entries), `scripts-build-data.mjs --clean`(373 entries, `v=de57b219d2b4`), `scripts-versions.mjs`

## 2. 30편 전체 누적 현황 및 검증 결과
- **편수**: `Total 343 → 373` (**+30편** 모두 `ready: true, hidden: true`, 공개 270 / 숨김 103 / `ready=false: 0`)
- **블루 도판**: **27/30** 실물 역사·박물관 PD/CC 도판 확보 / **3/30** 정직한 미수록(`hraesvelgr`, `yule-cat`, `bul-gae`)
- **레드 도판**: 실생성 **2장**(`thoth`, `hathor`) / 임시 더미 **28장**(`1152×864` 10장, `1200×900` 18장)
- **검증**: `node test.mjs` / `node test-backup.mjs` / `node test-native.mjs` 전부 `PASS`
- **집계 (`node scripts-stats.mjs`)**: 커뮤니티 출처 `0` / RED 에피그래프 초과 `0` / RED 본문 이탈 `0` / 드론 언급 `0`

## 3. 후속 작업
- 외부 채팅방/추후 생성으로 임시 더미 레드 도판 **28장** 순차 생성·교체 (`resources/raw/red/*.png`, **`1200×900` 4:3 PNG**)
- 레드 도판이 채워진 항목부터 검수 후 `hidden: false` 공개 전환
- 미커밋 변경 사항 검토 후 커밋·푸시 및 배포


- 추후 외부 생성으로 Batch 1~3 미생성 레드 도판(16장) 순차 교체 (참고: `pan.jpg`, `seraphim.jpg` 저해상도 교체 여부 선택 가능)






---

# SUMMARY (추가) — PC 와이드 상세 페이지 왼쪽 태그 레일(`.detail-tag-rail`) 추가

## 1. 목표
- PC 와이드 화면(`min-width: 1280px`) 상세 페이지 좌측 빈 공간에 태그 목록 레일을 추가해 레드·블루 양쪽에서 즉시 태그별 `사전 탐색` 필터 이동이 가능하도록 개선

## 2. 변경 파일
- `dist/app.js`: `renderDetailTagRailHtml(entry)` 추가 (`유형` 13개 + `성질` 2개, 편수 표시, 0건 `disabled`, 클릭 시 기존 `filter-by-tag` 재사용; **블루 모드에서만** `.is-current` / `aria-current="true"` 강조, **레드 모드는 스포일러 방지 강조 OFF**, `devMode && entry.hidden` 시 숨김 목록 집계 연동)
- `dist/style.css`: `.detail-tag-rail` 기본 `display: none`, `@media (min-width: 1280px)`에서 좌측 고정(`width: 164px`, `left: max(16px, calc(50% - 636px))`, 세로 중앙, `max-height: calc(100dvh - 148px)` 내부 스크롤) 및 `.detail-side-nav` `42×42` 대칭 재배치(`calc(50% - 440px)`), `.page-gesture-guide` 우측 위치 조정(`calc(50% - 466px)`)
- `dist/index.html` 및 배포 에셋 해시: `npm run version-assets`로 갱신
- `docs/HANDOFF.md`: 3절 PC 와이드 왼쪽 태그 레일 규칙 반영

## 3. 검증 결과
- `npm run version-assets` 및 `npm run check`: 통과 (`PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`, backup/native 테스트 전부 통과)
- 브라우저 실측 (`http://localhost:8089/#entry/zeus`, 콘솔 에러 `0`):
  - `1440×900` 레드 모드: `.detail-tag-rail` 노출(`164×505`), 2개 그룹·15개 항목(공개 270편 기준 `유물 0` 비활성), `.is-current` `0`개, 간격 `레일→이전 32px` / `이전→본문 58px` / `본문→다음 58px`
  - `1440×900` 블루 모드: `신격 56`·`변신 30`만 `.is-current` 강조(`.blue-tag-chip` 일치), 간격 `레일→이전 32px` / `이전→본문 18px` / `본문→다음 18px`, 내부 세로 스크롤 불필요(`overflow` 없음)
  - `1280×800` 블루 모드: 겹침 없음(`레일→이전 14.8px` / `이전→본문 18px` / `본문→다음 18px`)
  - `1080×800`: `.detail-tag-rail` 숨김(`display: none`) 확인
  - 클릭 검증: `드래곤 28` 클릭 시 `사전 탐색` 이동 및 `일치 28 / 270편` 필터 적용 확인

## 4. 후속 조정 후보
- 공개 항목 기준 `유물 0`(비활성) 숨김 여부, `문화권` 13개 태그 추가(총 28개) 여부, 클릭 시 다중 선택(AND) 확장 여부 등 사용자 확인 후 미세 조정

---

# SUMMARY (수정) — 상세 페이지 레일 원복 및 `사전 탐색` 외곽 필터 레일(`#index-filter-rail`) 적용

## 1. 목표
- 사용자 정정에 따라 앞서 상세 페이지에 추가했던 `.detail-tag-rail` 및 `.detail-side-nav` 재배치를 원복
- `사전 탐색` 페이지의 **`.app`(`1320px`) 왼쪽 바깥 여백**(`min-width: 1760px`)에 필터 4그룹 상시 레일(`#index-filter-rail`)을 추가해 모달을 열지 않고도 즉시 필터링 가능하게 개선(기존 `#btn-index-filter`·`#index-filter-bar` 유지)

## 2. 변경 파일
- `dist/app.js`:
  - `renderDetailTagRailHtml` 및 상세 뷰 호출 2곳 제거(원복)
  - `renderIndexFilterRailInnerHtml(precomputedList)` 추가 (`필터` 헤더 + `초기화`, 열람·즐겨찾기 2열, 지역 2열, 관측 유형 2열, 유형·성질 태그 다중 선택 AND 리스트 + 실시간 교집합 건수)
  - `renderIndexView`에 `<aside id="index-filter-rail">` 삽입
  - `updateDictionaryResults`에서 `#index-filter-rail` 실시간 재렌더링 및 내부 `scrollTop` 보존
  - `toggleCardBookmark`에서 `#index-filter-rail`의 `즐겨찾기 (N)` 카운트 동기화 추가
- `dist/style.css`:
  - `.detail-tag-rail` 및 `@media (min-width: 1280px)` 화살표/가이드 재배치 블록 제거(원복)
  - `.index-filter-rail` 기본 `display: none`, `@media (min-width: 1760px)`에서 `.app` 왼쪽 border `20px` 바깥 고정(`right: calc(50% + 680px)`, `width: clamp(180px, calc(50vw - 696px), 224px)`, `top: 74px`, `max-height: calc(100dvh - 98px)`)
- `dist/index.html` 및 배포 에셋 해시: `npm run version-assets` 갱신
- `docs/HANDOFF.md`: 3절 PC 와이드 `사전 탐색` 외곽 필터 레일 규칙으로 정정

## 3. 검증 결과
- `npm run version-assets` 및 `npm run check`: 통과 (`PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`, backup/native 통과)
- 브라우저 실측 (`http://localhost:8089/`, 콘솔 에러 `0`):
  - `1920×1080` 레드·블루 `사전 탐색`: `#index-filter-rail`(`224px`)이 `.app`(`1320px`) 왼쪽 바깥 `20.0px` 간격에 표시, `1080p` 한 화면에 4그룹 전체 노출, `#btn-index-filter` 유지 확인
  - 다중 필터 검증: `동아시아`(`58/270`) → `괴수`(`25/270`) → `신격`(`2/270`) 시 0건 태그 12개 자동 `is-dim`/`disabled`, `초기화` 클릭 시 `270/270` 복구 확인
  - `1760×900`: 레일 폭 `184px`, `left: 10.8px`(클리핑 없음), `.app`과 `20.0px` 간격 확인
  - `1440×900`: `#index-filter-rail` 숨김(`display: none`) 확인
  - 상세 페이지 원복(`#entry/zeus`, `1440×900`): `.detail-tag-rail` `0개`, `.detail-side-nav` `48×48` 원래 위치 복귀 확인

---

# SUMMARY (추가) — 필터 3곳 `전체` 버튼 제거 + 재클릭 토글 해제 + 그룹별 `해제` 통일 (옵션 1)

## 1. 목표
- `#index-filter-rail`, `사전 탐색` 필터 모달, `무작위 열람` 필터 모달 3곳의 4그룹마다 중복 노출되던 `전체` 버튼을 제거하고, 재클릭 토글 해제 + 활성 그룹 우측 `해제` 링크로 UX 통일

## 2. 변경 파일
- `dist/app.js`:
  - `renderSharedFilterModalContent`, `renderIndexFilterRailInnerHtml`: 4그룹 `전체` 버튼 제거, 활성 시 `.filter-group-clear`(`해제`) 버튼 표시, `aria-pressed` 일관 적용
  - `set-index-status`/`region`/`case-type` 및 `set-random-status`/`region`/`case-type`: 동일 값 재클릭 시 `'all'` 토글 해제 (`data-*="all"`은 무조건 해제)
- `dist/style.css`:
  - `.modal-filter-head` 및 `.filter-group-clear` 스타일 추가
  - **버그 수정**: 기존 `.modal-filter-group:first-of-type` 선택자가 `.modal-top` `div` 때문에 첫 필터 그룹에 매칭되지 않아 `해제` 버튼이 닫기(`X`) 버튼과 겹치던 문제 발견 → `.modal-top + .modal-filter-group` 인접 형제 선택자(`padding-right: 40px`)로 수정
- `dist/index.html` 및 배포 에셋 해시: `npm run version-assets` 갱신
- `docs/HANDOFF.md`: 3절 필터 모달 및 외곽 레일 규칙 갱신

## 3. 검증 결과
- `npm run version-assets` 및 `npm run check`: 통과 (`PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`, backup/native 통과)
- 브라우저 실측 (`http://localhost:8089/`, `1920×1080`, 콘솔 에러 `0`):
  - `#index-filter-rail`, `사전 탐색` 모달, `무작위 열람` 모달 3곳 모두 `"전체"` 버튼 `0개` 확인
  - 레일: `동아시아` 1차 클릭(`58/270` + `해제` 표시) → 2차 클릭(`270/270` + `해제` 소멸), `미열람`+`이집트`+`신격`(`19/270`, `해제` 3개) → 태그 그룹 `해제` 시 태그만 해제 확인
  - 두 모달 버그 수정 후 재검증: 첫 그룹(`열람 · 즐겨찾기 상태`) `해제`와 닫기(`X`) 간격 **`12.00px`**, 겹침 `false`, 클릭 해제 정상 작동 확인

---

# SUMMARY (추가) — 필터 모달 스크롤바 점프(`+5.2px`) 및 4그룹 `해제` 열 정렬 수정

## 1. 원인
- `사전 탐색` 필터에서 소수/0건(`즐겨찾기 (0)` 등) 선택 시 문서 높이가 `6218.80px → 1080.00px`로 줄어 세로 스크롤바(`10.40px`)가 사라지면서 `html`/`body` 폭이 `1909.60px → 1920.00px`로 바뀌고, 중앙 정렬된 모달·`.app`·`#index-filter-rail` 전체가 오른쪽으로 `+5.20px` 이동함
- 첫 필터 그룹(`.modal-top + .modal-filter-group`)에만 `padding-right: 40px`가 걸려 있어 나머지 3그룹 `해제` 버튼과 오른쪽 열 위치가 `40.00px` 어긋남

## 2. 변경 파일
- `dist/style.css`:
  - `html { scrollbar-gutter: stable; }` 추가 (세로 스크롤바 폭 상시 예약)
  - `.modal-inner.filter-modal .modal-filter-head` 전체에 `padding-right: 40px` 통일 (4그룹 `해제` 버튼 세로 열을 맨 위 그룹·닫기 `×` 기준으로 정렬)
- `dist/index.html` 및 배포 에셋 해시: `npm run version-assets` 갱신

## 3. 검증 결과
- `npm run version-assets` 및 `npm run check`: 통과 (`PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`, backup/native 통과)
- 브라우저 실측 (`http://localhost:8089/`, `1920×1080`, 콘솔 에러 `0`):
  - `'즐겨찾기 (0)'` 클릭 전후: `dialog#modal`, `#index-filter-rail`, `.app`, `html` 모두 **`dx: 0.00px`**, **`dw: 0.00px`**
  - 4그룹 동시 활성 시 `해제` 좌표: 4개 모두 **`x: 1082.85, right: 1106.00`** 완전 일치 (닫기 `×` 버튼 `left: 1118.00`과 `12.00px` 간격)

---

# SUMMARY (추가) — `REGIONS` 6개 지리 권역 개편 + 373편 정본 마이그레이션 + `권역 → 문화권` 2단계 필터

## 1. 목표
- `REGIONS`(기존 11개: `동아시아`만 묶이고 나머지 10개는 `CULTURE_TAGS`와 1:1 중복)를 지리 대륙·권역 기준 **6개 권역(`asia`, `europe`, `middle-east`, `africa`, `americas`, `oceania`)**으로 정본 통일
- `권역` 선택 시 하위 `CULTURE_TAGS`가 2개 이상인 권역만 `문화권` 하위 단일 선택 칩이 펼쳐지도록 2단계 UI 적용 (UI 라벨 `지역` → `권역`, 표시 중복 해소를 위해 `유럽` → `기타 유럽`, `아프리카` → `사하라 이남`)

## 2. 변경 파일
- `data/schema.mjs`: `REGIONS` 6개 권역(+`all`)으로 재편, `REGION_CULTURES`, `CULTURE_DISPLAY_LABELS`, `LEGACY_REGION_MAP` 추가
- `data/entries/*.json` (373편 중 `239편` 치환): `region` 필드만 정본 6개 ID로 안전 마이그레이션 (`europe: 135`, `asia: 118`, `africa: 44`, `middle-east: 36`, `americas: 32`, `oceania: 8`)
- `scripts/scripts-build-data.mjs`: `REGION_CULTURES`, `CULTURE_DISPLAY_LABELS`, `LEGACY_REGION_MAP` export 및 `filterEntries({ region, culture, ... })` 확장 (`REGION_CULTURES` 태그 매칭 포함으로 교차 전승 누락 방지)
- `dist/app.js`:
  - `app.culture` / `randomFilter.culture` 추가 및 `LEGACY_REGION_MAP` 구 `localStorage` 값 자동 호환
  - 3곳(`#index-filter-rail`, `사전 탐색` 모달, `무작위 열람` 모달) `지역` → `권역` + `문화권` 2단계 펼침(단일 선택 + 재클릭 해제 + 개별 `해제`) 통일
  - `filter-by-tag`에서 문화권 태그 클릭 시 `app.region` + `app.culture`로 연동, `#index-filter-bar`에 `아시아 · 한국 ✕` 표시, `REGION_ISO_MAP`에 `asia: 'AS'` 폴백 추가
- `dist/style.css`: `.modal-subfilter`, `.ifr-subfilter`, `.is-sub-chip` 스타일 추가
- `tests/test.mjs`: 6개 `REGIONS`·`REGION_CULTURES` 완결성·교차 전승(`griffin`·`selkie`·`haetae`) 단언으로 갱신
- 빌드 산출물: `dist/entries.js` (`v=accaa4e9b1fa`), `dist/index.html` 등 에셋 해시 갱신
- `docs/HANDOFF.md`: 3절·4절 권역/문화권 정본 규칙 갱신

## 3. 검증 결과
- `npm run build-data` (`373 entries`, `v=accaa4e9b1fa`), `npm run version-assets`, `npm run check`: 전부 통과 (`PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`, backup/native 통과)
- `npm run stats`: `asia(pub 91/hid 27)`, `europe(88/47)`, `middle-east(28/8)`, `africa(33/11)`, `americas(23/9)`, `oceania(7/1)` 확인
- 브라우저 실측 (`http://localhost:8089/`, `1920×1080`, 콘솔 에러 `0`):
  - `#index-filter-rail`: `아시아`(`91/270`)→`한국`(`13/270`, `아시아 · 한국 ✕`)→재클릭(`91/270`), `유럽`(`89/270`, `그리스`·`북유럽`·`기타 유럽`), `아프리카`(`33/270`, `이집트`·`사하라 이남`), `중동`(`29/270`, 하위 펼침 없음, `GRIFFIN` 노출 확인), `아메리카`(`23/270`), `오세아니아`(`7/270`), `초기화`(`270/270`) 확인
  - 필터 모달(`사전 탐색`·`무작위 열람`): `아시아 → 일본`(`31편`) 및 모든 `해제` 링크 세로 열 일치(`x: 1082.85, right: 1106.00`) 확인
  - 블루 상세 `#entry/haetae` → `한국` 칩 클릭 시 `사전 탐색` 이동 + `권역=아시아`·`문화권=한국` + `아시아 · 한국 ✕` 연동 확인

---

# SUMMARY (추가) — 필터 모달 아카이브 패널 리뉴얼 + `문화권` 아코디언 애니메이션

## 1. 목표
- 필터 모달(`사전 탐색`·`무작위 열람` 공용)의 시각적 완성도 개선(헤더 바 분리, 1px 헤어라인, 균일 그리드, 배경 대비 강화)
- `권역` 선택 시 `문화권` 하위 행이 갑자기 커지는 점프감을 `grid-template-rows` 부드러운 아코디언(`200ms`) + 제자리 DOM 패치(`updateFilterModalInPlace`)로 해소

## 2. 변경 파일
- `dist/app.js`:
  - `buildFilterModalSlots(mode)` + `updateFilterModalInPlace(mode)` 추가 (열려 있는 모달을 통째 교체하지 않고 슬롯별 제자리 업데이트 → 아코디언 transition 보장, 닫힐 때 내부 마크업을 유지한 채 `.is-open` 해제)
  - `renderSharedFilterModalContent(mode)`: `필터` 헤더 바 + `×` 분리, `문화권` 상시 아코디언 래퍼(`.modal-subfilter-acc`) 적용, 균일 그리드 클래스(`.modal-filter-grid`) 적용
  - `set-index-*` / `set-random-*` / `clear-filters` / `reset-random-filter` 12곳을 `updateFilterModalInPlace()`로 연결
- `dist/style.css`:
  - `dialog#modal:has(.filter-modal)` `max-width: min(92vw, 468px)`
  - 레드 `#0b0d10` / 블루 `#202733` 표면·보더 대비 강화, 헤더 바·그룹별 1px 구분선, `padding-right: 40px` 제거로 `해제` 링크 오른쪽 끝 정렬
  - 균일 그리드: 상태/관측유형/문화권 `auto-fit`, 권역 `6열`(모바일 `3열`), 태그 `5열`(모바일 `4열`)
  - `.modal-subfilter-acc` (`grid-template-rows: 0fr → 1fr`, `200ms cubic-bezier(0.22, 1, 0.36, 1)`, `opacity`, `visibility` 지연) 및 하단 `1fr : 1.6fr` 액션 바
- `dist/index.html` 및 배포 에셋 해시: `npm run version-assets` 갱신
- `docs/HANDOFF.md`: 3절 필터 모달 규격 갱신

## 3. 검증 결과
- `npm run version-assets` 및 `npm run check`: 통과 (`PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`, backup/native 통과)
- 브라우저 실측 (`http://localhost:8089/`, 콘솔 에러 `0`):
  - `1920×1080` 레드: 폭 `468px`, `필터`+`×` 헤더 바 정상, 초기 `문화권` 닫힘(`aria-hidden="true"`), `아시아` 클릭 시 `.is-open` 확장(`78.15px` 균등 5칩), 5개 `해제` 링크 모두 오른쪽 끝 **`1168.00px`** 칼일직선, `중동` 클릭 시 부드럽게 닫힘, `즐겨찾기 (0)` 클릭 `dx: 0.00px`
  - `1920×1080` 블루: `#202733` 표면 대비 및 `유럽` → `그리스`·`북유럽`·`기타 유럽` 균등 3칩(`보기 (89편)`) 확인
  - `390×844` 모바일: 가로 넘침 없음(`html 380px`, 모달 `359.16px`), `아시아` 5칩 1줄 내 클리핑 `0건` 확인

---

# SUMMARY (추가) — 필터 모달 B안(`flex-wrap` + `32px` 통일) + 하단 버튼 컴팩트·저자극 톤 적용

## 1. 목표
- 그룹별로 박스 너비·높이·들여쓰기가 제각각이던 그리드 설정을 B안(모든 칩 높이 `32px`·좌우 패딩 `12px` 통일 `flex-wrap`, `문화권` 들여쓰기 제거·점선 구분)으로 정리
- 하단 `초기화` / `보기 (N편)` 버튼 크기 축소 및 눈부신 순백 배경(`var(--ink)`)을 저자극 반투명 틴트 톤으로 교체

## 2. 변경 파일
- `dist/style.css`:
  - `.modal-filter-grid`: `grid` → `display: flex; flex-wrap: wrap; gap: 6px;`
  - `.modal-inner.filter-modal .chip-btn` / `.is-sub-chip`: `height: 32px; padding: 0 12px; font-size: 11.5px; line-height: 1;` 전면 통일
  - `.modal-subfilter`: 왼쪽 `border-left`·들여쓰기 제거 → 상단 `border-top: 1px dashed var(--border)`로 전환 (`권역` 첫 칩과 좌측 x좌표 일치)
  - `.filter-modal-actions`: `1fr 1.6fr` 풀폭 → 중앙 정렬 `96×34`(`초기화` 아웃라인) + `118×34`(`보기/열람` 반투명 틴트: 레드 `rgba(232,236,230,0.13)`, 블루 `rgba(143,179,217,0.18)`)
- `dist/index.html` 및 배포 에셋 해시: `npm run version-assets` 갱신
- `docs/HANDOFF.md`: 3절 필터 모달 규칙 갱신

## 3. 검증 결과
- `npm run version-assets` 및 `npm run check`: 통과 (`PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`, backup/native 통과)
- 브라우저 실측 (`http://localhost:8089/`, 콘솔 에러 `0`):
  - `1920×1080` 레드: `.chip-btn` 30개 전부 높이 **`32px`**(편차 `0`), `권역`·`문화권` 첫 칩 `x: 741.60px`(**`dx: 0.00px`**), 하단 버튼 **`96×34` / `118×34`** 중앙 정렬, `중동` 클릭 시 아코디언 닫힘 확인
  - `1920×1080` 블루: 저자극 청회색 틴트 `보기 (89편)` 및 `유럽` 3칩(`32px`, `x: 741.60px`) 확인
  - `390×844` 모바일: 가로 넘침 없음, `아시아` 5칩 1줄 내 클리핑 `0건` 확인

---

# SUMMARY (추가) — 외곽 필터 레일(`#index-filter-rail`) 좌측 여백 중앙 대칭 정렬

## 1. 목표
- `.app` 왼쪽 선에 `20px`로 고정 붙어 있던 `#index-filter-rail`을 좌측 여백 정중앙 기준으로 재배치(초광폭 화면 `.app` 간격 최대 `64px` 상한)

## 2. 변경 파일
- `dist/style.css`:
  - `--ifr-w: clamp(180px, calc(50% - 700px), 224px);`
  - `right: calc(50% + 660px + clamp(20px, calc((50% - 660px - var(--ifr-w)) / 2), 64px));` (`50%` 기준으로 `scrollbar-gutter: stable`과 오차 없이 일치)
  - `padding: 4px 4px 12px 2px;` 좌우 균형 미세 조정
- `dist/index.html` 및 배포 에셋 해시: `npm run version-assets` 갱신
- `docs/HANDOFF.md`: 3절 외곽 레일 배치 식 갱신

## 3. 검증 결과
- `npm run version-assets` 및 `npm run check`: 통과 (`PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`, backup/native 통과)
- 브라우저 실측 (`http://localhost:8089/`, 콘솔 에러 `0`):
  - `1760×900`: 폭 `180px`, 왼쪽 `14.80px` / `.app` 간격 `20.00px` (클리핑 없음)
  - `1920×1080`: 폭 `224px`, 왼쪽 **`35.40px`** / `.app` 간격 **`35.40px`** (완벽 대칭)
  - `2560×1080`: 폭 `224px`, `.app` 간격 **`64.00px`** (상한 고정, 왼쪽 `326.80px`)

---

# SUMMARY (추가) — 도감 보기 `.plate-tile.is-chamfer` 모서리 라운드 클리핑 버그 수정

## 1. 원인
- `HEAD`의 기존 `.plate-tile`([`dist/style.css`](../dist/style.css))에 `border-radius: 10px;`와 `content-visibility: auto;`가 함께 선언돼 있었음
- CSS Containment 명세상 `content-visibility: auto`가 paint containment를 강제해 `.plate-tile.is-chamfer`의 `overflow: visible;`에도 불구하고 자식 `.chamfer-border`의 3개 모서리(좌상·좌하·우하)가 `10px` 라운드로 잘리고 있었음 (레드·블루 공통)

## 2. 변경 파일
- `dist/style.css`: `.plate-tile.is-chamfer`에 `border-radius: 0;` 1줄 추가
- `dist/index.html` 및 배포 에셋 해시: `npm run version-assets` 갱신

## 3. 검증 결과
- `npm run version-assets` 및 `npm run check`: 통과 (`PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`, backup/native 통과)
- 브라우저 실측 (`http://localhost:8089/`, `1440×900`, 콘솔 에러 `0`): 레드(`step_171_shot_1_chamfer_fixed_red.png`)·블루(`final_step_171.png`) 모두 좌상·좌하·우하 모서리가 **선명한 90° 직각**으로 복구되고 우상단 대각 챔퍼만 유지됨 확인

---

# SUMMARY (추가) — 외곽 필터 레일(`#index-filter-rail`) 스크롤 스프링 관성 추가

## 1. 목표
- `min-width: 1760px`에서 `position: fixed`로 고정돼 딱딱하게 느껴지던 `#index-filter-rail`에 스크롤 시 묵직한 아카이브 관성 텐션(최대 `±10px`)을 추가

## 2. 변경 파일
- `dist/app.js`: `resetRailTension()`, `stepRailTension(ts)`, `updateRailTensionOnScroll()` 추가 및 `window` scroll 리스너 연결
  - `transform: translate3d(0, Ypx, 0)` GPU 합성만 사용 (`top` 리플로우 없음)
  - 임계 감쇠 스프링(`stiffness: 140`, `damping: 22`, `ζ ≈ 0.93`), `±10px` 클램프
  - `shouldAnimate()` / `1760px+` / `사전 탐색` 조건 밖이거나 정지 임계(`|y| < 0.04 && |v| < 0.1`) 도달 시 `style.transform` 제거 및 `rAF` 자동 정지
- `dist/index.html` 및 배포 에셋 해시: `npm run version-assets` 갱신
- `docs/HANDOFF.md`: 3절 외곽 레일 규칙 반영

## 3. 검증 결과
- `npm run version-assets` 및 `npm run check`: 통과 (`PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`, backup/native 통과)
- 브라우저 실측 (`http://localhost:8089/`, `1920×1080`, 콘솔 에러 `0`):
  - 초기 `top: 74.00px` (`transform` 없음)
  - 아래로 스크롤(`wheel 420px`) 직후: **`-9.09px ~ -9.54px`** (`top: 64.46px`, 상단 `50px` 헤더와 비충돌) → `~600ms` 후 `-0.07px`(99% 복귀), `~1030ms` 후 `74.00px` + `style=""` 완전 해제
  - 위로 스크롤(`wheel -420px`) 직후: **`+6.11px`** (`top: 80.11px`) → `~600ms` 후 `+0.08px` → 완전 복귀

---

# SUMMARY (추가) — 레드 모드 슬레이트·쿨블랙 잡색 제거 및 녹회색 토큰 통일

## 1. 목표
- 레드 모드에 혼입된 Tailwind 슬레이트/쿨블랙 색상들을 녹회색 아카이브 CSS 토큰으로 묶어 일관된 톤으로 통일 (사용자 결정: 기능성 블루 전환 힌트·VHS 색수차 **유지**, `#34d399` 열람 완료 체크 **유지**, 블루 모드 전용 색상 **불변**)

## 2. 변경 파일
- `dist/style.css`:
  - `:root` 레드 모드 통합 토큰 추가/정리: `--nav-bg: rgba(9, 10, 9, 0.94)`, `--plate-bg: #131513`, `--r-elev-1: #090a09`, `--r-elev-2: #0e100e`, `--r-sub: #a6aea7`, `--r-border-mid: rgba(216, 224, 218, 0.22)`, `--r-border-hi: rgba(216, 224, 218, 0.48)`, `--r-red: #b83b3f`, `--r-red-hi: #cf4a4e`
  - `.chamfer-orig` (`rgba(148,163,184,0.6)` → `color-mix(in srgb, var(--r-sub) 74%, transparent)`), `.chamfer-name`, `.chamfer-border`, `.chamfer-card` (`#0e1014` → `var(--r-elev-2)`), `.modal-inner.filter-modal` (`#0b0d10` → `var(--r-elev-2)`), `.red-hero-wrap`/`.red-hero-meta`, `.tape-code`, `.detail-list-fab`, `#toast`, `.plate-lightbox-caption`, `.redacted` (`#161816`), `.mode-switch`/`.setting-switch-thumb`, `.header-mode-bar`, `.surveillance-dot`, 필터 활성 점 등 일괄 통합
  - 유지 항목: `#vhs-overlay::after` `rgba(96,165,250,0.18)`, `modeHint*`/`headerModeHintBar` 블루 유도색, `.icon-btn.is-read` `#34d399`, 모든 `html[data-pill="blue"]` 규칙
- `dist/index.html` 및 배포 에셋 해시: `npm run version-assets` 갱신

## 3. 검증 결과
- 색상 스캐너 재측정 (`scan-red-colors.mjs`):
  - 고유 리터럴 색상: `119 → 105`
  - 쿨/블루 편향(`B - R ≥ 3`): **`37 → 16`** (`-21`, 잔존분은 의도적 유지 항목과 저투명도 녹회색 오버레이뿐)
- `npm run version-assets` 및 `npm run check`: 통과 (`PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`, backup/native 통과)
- 브라우저 실측 (`http://localhost:8089/`, `1920×1080`, 콘솔 에러 `0`): 레드(`사전 탐색`·필터 모달·`#entry/zeus` 상세, `#34d399` 체크 유지) 녹회색 통일 확인 및 블루 모드 팔레트(`#1b212b`·`#dce3ec`·`#4b5c72`·`#8fb3d9`) 보존 확인

---

# SUMMARY (추가) — `#index-filter-rail` 레드/블루 폰트 통일 (`0.00px` 시프트 제거)

## 1. 원인
- `dist/style.css`의 `UNIFIED UI & INDEX LIST FONT (Zero Shift Across Red/Blue Modes)` 블록에 `.index-filter-rail`이 누락돼 레드(`Nanum Gothic Coding`)↔블루(`IBM Plex Sans KR`) 전환 시 폰트와 `.ifr-tag-count`(`var(--font-mono)`)가 변경되며 레일 높이와 너비가 출렁임

## 2. 변경 파일
- `dist/style.css`:
  - `html[data-pill="red"] .index-filter-rail`, `html[data-pill="red"] .index-filter-rail button`, `html[data-pill="blue"] .index-filter-rail`, `html[data-pill="blue"] .index-filter-rail button`을 `font-family: var(--font-sans)` 통일 블록에 추가
  - `.ifr-tag-count`: `font-family: var(--font-mono)` → `font-family: var(--font-sans)` (`tabular-nums` 유지)
- `dist/index.html` 및 배포 에셋 해시: `npm run version-assets` 갱신

## 3. 검증 결과
- `npm run version-assets` 및 `npm run check`: 통과 (`PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`, backup/native 통과)
- 브라우저 실측 (`http://localhost:8089/`, `1920×1080`, 콘솔 에러 `0`): 레드↔블루 전환 전후 `#index-filter-rail`, `.ifr-head`, 첫 `.ifr-chip`, 첫 `.ifr-tag-item`, `.ifr-tag-count` **5개 전부 `dx/dy/dw/dh = 0.00px`** 확인

---

# SUMMARY (추가) — 필터 모달 색상 통일 (`.modal-inner` 기준)

## 1. 목표
- `.modal-inner.filter-modal`의 배경·테두리·그림자를 설정 내 팝업 모달(`.modal-inner`)과 동일한 `var(--bg)` / `var(--border)` / `0 20px 50px rgba(0, 0, 0, 0.45)`로 통일 (하단 저자극 반투명 틴트 버튼은 유지)

## 2. 변경 파일
- `dist/style.css`: `.modal-inner.filter-modal` 배경·테두리·그림자를 `.modal-inner` 기준으로 통일하고 불필요해진 `html[data-pill="blue"][data-theme="dark"] .modal-inner.filter-modal` 오버라이드(`#202733`) 제거
- `dist/index.html` 및 배포 에셋 해시: `npm run version-assets` 갱신
- `docs/HANDOFF.md`: 3절 필터 모달 표면 규칙 갱신

## 3. 검증 결과
- `npm run version-assets` 및 `npm run check`: 통과 (`PASS: 270 entries, 28 unified tags, media dims, filters, and settings contract`, backup/native 통과)
- 브라우저 실측 (`http://localhost:8089/`, `1920×1080`, 콘솔 에러 `0`): 레드(`var(--bg)` `#050607`)·블루(`var(--bg)` `#1b212b`) 모두 `468×498.8px`, `.modal-inner` 동일 표면·테두리·그림자 정상 반영 확인

---

# SUMMARY (추가) — 전체 373편 연관·유사 심층 점검 및 고신호 39쌍 양방향 연결 (옵션 C)

## 1. 목표
- 전체 `373편`의 `relations`·`aliases`·`blue` 본문 교차 언급을 전수 감사해, 원전 근거가 확실하고 본문에서 상호/직접 언급되던 미연결 핵심 계통 **39쌍**을 양방향 대칭으로 연결 (`similar_to ≤ 15%`, `uncertain = 0%`, 항목당 최대 `4개`, `note >= 15자` 준수)

## 2. 변경 내용 (수정 `data/entries/*.json` 68개 + 빌드 산출물)
- **유럽·그리스·북유럽 (13쌍)**:
  - `basilisk ↔ cockatrice`, `echidna ↔ hydra`/`orthrus` (`origin`/`derived_from`), `orthrus ↔ geryon`, `typhon ↔ zeus`, `empusa ↔ hecate`, `niflheim ↔ nidhogg`, `nidhogg ↔ ratatoskr`, `mjolnir ↔ tanngrisnir-tanngnjostr`, `vodyanoy ↔ rusalka`, `fimbulwinter ↔ naglfar`/`skoll-hati`, `fata-morgana ↔ flying-dutchman` (`probable`)
- **이집트·중동·아메리카 (14쌍)**:
  - `heart-scarab ↔ khepri`, `canopic-jars ↔ serket`/`horus`, `bes ↔ taweret`, `duat ↔ nehebkau`, `set ↔ set-animal` (`origin`/`derived_from`), `bastet ↔ mafdet`, `sekhmet ↔ maahes` (`origin`/`derived_from`), `djinn ↔ ifrit` (`origin`/`derived_from`), `al ↔ lamashtu`/`lilith` (`probable`), `mictlan ↔ mictlantecuhtli`, `cipactli ↔ tezcatlipoca`/`tlaltecuhtli`
- **인도·동아시아·교차 모티프 (12쌍)**:
  - `sharabha ↔ narasimha`, `gandaberunda ↔ narasimha`, `pishacha ↔ vetala`, `churel ↔ dakini` (`probable`), `naga ↔ asura`, `imugi ↔ qinglong` (`probable`), `troll ↔ changeling`, `karkadann ↔ unicorn`, `peng ↔ garuda` (`probable`), `bigfoot ↔ yeti` (`similar_to`), `bul-gae ↔ skoll-hati` (`similar_to`), `qilin ↔ unicorn` (`similar_to`, `probable`)
- **유지/보류**: `qiongqi`·`taowu`의 `"사흉"` 별칭은 4흉 그룹 검색에 유용해 유지; `gashadokuro ↔ nurarihyon` 등 직접 근거가 약한 조합과 단순 비교 언급은 제외

## 3. 전후 지표 및 검증 결과
- 총 연결 쌍: **`153쌍 → 192쌍`** (`+39쌍`, 방향성 `306 → 384`)
- 고아(`0개`) 항목: **`204편 → 175편`** (`-29편`, 공개 `156 → 134` / 숨김 `48 → 41`)
- 공개 `similar_to` 비율: **`6.1%(10/164) → 5.8%(12/206)`** (상한 `15%` 대비 여유 확대)
- 신뢰도: `confirmed 320` / `probable 64` / `uncertain 0`
- `node scripts/scripts-build-data.mjs --clean` (`details written: 68`, `v=4a76090f0d8a`), `node scripts/scripts-versions.mjs` 통과
- `node tests/test.mjs` / `tests/test-backup.mjs` / `tests/test-native.mjs`: 전부 `PASS`
- `node scripts/scripts-stats.mjs`: 커뮤니티 출처 `0` / RED 에피그래프 초과 `0` / RED 본문 이탈 `0` / 드론 언급 `0`

## 4. 후속 작업
- 변경분 검토 후 커밋·푸시 및 배포
- 추가 연결 여지가 있는 미연결 고아 항목(`sobek`, `wadjet`, `ba-bird`, `eoduksini`, `dokkaebi`, `pontianak`, `myling`, `la-llorona` 등)은 필요 시 다음 배치에서 원전 근거 확인 후 보강

---

# SUMMARY (추가) — 신규 항목 추가 시 연관·유사 스캔 규칙 및 `stats` 비차단 리포트 보강 (옵션 B)

## 1. 변경 파일
- `AGENTS.md` §2: 6단계 **연관·유사 전수 스캔 및 대칭 연결** 신설(기존 `id`/`nameKo`/`nameEn`/`aliases`/`blue` 본문 역검색, 하위 고유 개체 별칭 분리, 슬롯 `<4` 대칭 연결, 억지 연결 금지) 및 기존 6단계를 7단계(검증+`npm run stats`)로 조정
- `docs/HANDOFF.md` §4·§5: 신규 추가 시 스캔 원칙 1항 추가 및 `npm run stats` 설명 갱신
- `scripts/scripts-stats.mjs`: 비차단 `[Relations & Similarity Audit (advisory)]` 섹션 추가(총 쌍/고아 수, 유형 비중, 공개 `similar_to` 비율, 이름·별칭 충돌, 양쪽 `<4` 슬롯이면서 `blue` 본문 상호 언급되는 미연결 쌍 출력)

## 2. 검증 결과
- `node --check scripts/scripts-stats.mjs` 통과
- `node scripts/scripts-stats.mjs`: 신규 리포트 정상 출력 확인 (연결 `192쌍`, 고아 `pub 134 / hid 41`, 공개 `similar_to` `5.8%`, 별칭 충돌 `"사흉"=[qiongqi,taowu]`, 상호 언급 미연결 `1`쌍 `gumiho <-> xiwangmu`)
- `node tests/test.mjs` / `node tests/test-backup.mjs` / `node tests/test-native.mjs`: 전부 `PASS`


