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



---

# SUMMARY (추가) — 신규 항목 50편 일괄 추가 완료 (`no: 386~435`, `Total 373 → 423`, 옵션 A)

## 1. 목표
- `AGENTS.md` §2·`docs/HANDOFF.md` §1/§2/§4 규칙을 엄수해 신규 항목 **50편(`no: 386~435`)**을 **5배치 × 10편**으로 등록
- 전량 **`ready: true, hidden: true`** + **`1200×900` 다크 더미 PNG**(`RGB (10, 12, 15)`) 배치 (레드 이미지 생성 생략)
- 블루 도판은 위키미디어 공용 PD/CC 실물·고전 사료만 육안 검수 후 채택하고, 팬아트·현대 조형물은 즉시 삭제 후 `blue.image: null` + `missingReason` 기재

## 2. 배치별 추가 내역 (50편, 전원 `hidden: true`)
- **1배치 (`no: 386~395`, 10편)**: `cherubim`, `dagon`, `nekhbet`, `apis`, `khonsu`, `gryla`, `tlaloc`, `chiyou`, `gonggong`, `vritra`
  - 블루 도판: 9장 확보 / 1장 미수록(`gryla`)
  - 양방향 `relations` 동기화(12건): `ophanim`, `seraphim`, `kulullu`, `wadjet`, `hathor`, `thoth`, `yule-cat`, `chaac`, `yinglong`, `feilian`, `xiangliu`, `asura`
- **2배치 (`no: 396~405`, 10편)**: `shesha`, `kaliya`, `varaha`, `matsya`, `fujin`, `raijin`, `inugami`, `tanuki`, `ao-andon`, `mokumokuren`
  - 블루 도판: 10/10 확보
  - 양방향 `relations` 동기화(2건): `narasimha`(+`varaha`), `kitsune`(+`tanuki`) *(기존 `naga`·`hyakki-yagyo` 4슬롯 포화로 미연결)*
- **3배치 (`no: 406~415`, 10편)**: `cheuksin`, `ittan-momen`, `jubokko`, `kamikakushi`(`phenomenon`), `bakunawa`, `tikbalang`, `minokawa`, `nang-tani`(`식생`), `upas-tree`(`식생`), `bang-fai-phaya-nak`(`phenomenon`)
  - 블루 도판: 3장 확보 / 7장 미수록(`cheuksin`, `jubokko`, `kamikakushi`, `bakunawa`, `tikbalang`, `minokawa`, `nang-tani`) — 현대 개인 팬아트 2건(`tikbalang.jpg`, `nang-tani.jpg`) 삭제
  - 양방향 `relations` 동기화(1건): `tengu`(+`kamikakushi`)
- **4배치 (`no: 416~425`, 10편)**: `karkinos`, `erymanthian-boar`, `bonnacon`, `caladrius`, `peryton`, `tatzelwurm`, `cu-sith`, `cat-sith`, `kikimora`, `st-elmos-fire`(`phenomenon`)
  - 블루 도판: 7장 확보 / 3장 미수록(`karkinos`, `peryton`, `cu-sith`)
  - 양방향 `relations` 동기화(3건): `nemean-lion`(+`erymanthian-boar`), `domovoy`(+`kikimora`), `flying-dutchman`(+`st-elmos-fire`) *(기존 `hydra` 4슬롯 포화)*
- **5배치 (`no: 426~435`, 10편)**: `grootslang`, `impundulu`, `inkanyamba`, `ninki-nanka`, `adze`, `sasabonsam`, `kishi`, `el-silbon`, `boitata`, `yowie`
  - 블루 도판: 2장 확보(`inkanyamba`: 호윅 폭포 현장 기록 사진 CC BY-SA 3.0, `yowie`: 1907 R. H. Mathews 야로마 도판 PD) / 8장 미수록(`grootslang`, `impundulu`, `ninki-nanka`, `adze`, `sasabonsam`, `kishi`, `el-silbon`, `boitata`) — 현대 디지털 팬아트·관광 조형물 2건(`boitata.jpg`, `el-silbon.jpg`) 육안 검수 후 삭제
  - 양방향 `relations` 동기화(3쌍, 전원 `hidden ↔ hidden` `similar_to`): `boitata ↔ curupira`, `yowie ↔ bigfoot`, `yowie ↔ yeti`
  - 검증 중 교정: `inkanyamba.json` 오타(`結び되어` → `결합되어`), `el-silbon.json` 본문 길이(`212 → 191자`), `boitata.json` 별칭 충돌(`"불의 뱀"` → `"음보이타타"`, 기존 `xiuhcoatl`과 중복 해소)

## 3. 누적 현황 및 최종 검증 결과
- **편수**: `Total: 373 → 423` (**+50편**, 공개 `270` / 숨김 `153` / `ready=false: 0`)
- **케이스 유형**: `entity` `372`(pub 266 / hid 106), `phenomenon` `14`(pub 4 / hid 10), `site` `10`, `artifact` `22`, `remnant` `5`
- **권역 분포**: `asia` `91/50`, `europe` `88/58`, `middle-east` `28/10`, `africa` `33/21`, `americas` `23/12`, `oceania` `7/2`
- **블루 도판**: **31/50** 실물 역사·현장 PD/CC 도판 확보 / **19/50** 정직한 미수록(`blue.image: null`) / 팬아트·조형물 **4장** 삭제
- **레드 도판**: 신규 **50장** 전원 `1200×900` 다크 더미 PNG (`resources/raw/red/*.png`, 이전 28장 포함 누적 더미 **78장**)
- **연관·유사 지표**: `Pairs: 203 → 227` (**+24쌍**, directed `454`), `Orphans: pub 119 / hid 63`, **`Public similar_to: 26/224 (11.6%, cap 15%)`**, 별칭 충돌 신규 `0건`(기존 `"사흉"=[qiongqi,taowu]`만 유지), 상호 언급 미연결 `1건`(기존 `gumiho <-> xiwangmu`)
- **자동 검증 통과**:
  - `validate_batch.mjs`: Batch 1~5 전원 `50/50 OK`
  - `node scripts/scripts-media.mjs`: `converted 12, skipped 782 unchanged raw image(s), wrote 1586 entries to dist/plate-dims.js`
  - `node scripts/scripts-build-data.mjs --clean`: `423 entries (v=d968c78abcfe)`
  - `node scripts/scripts-versions.mjs`: `Updated asset version hashes in dist/.`
  - `node tests/test.mjs` / `test-backup.mjs` / `test-native.mjs`: 전원 `PASS`
  - `node scripts/scripts-stats.mjs`: 커뮤니티 출처 `0` / RED 에피그래프 `>32자` `0/0` / RED 본문 이탈 `0/0` / `artifact` 드론 언급 `0`

## 4. 후속 작업
- 미커밋 변경 사항 검토 후 커밋·푸시 및 배포(사용자 요청 시 실행)
- 누적 레드 더미 도판 **78장**(이전 28장 + 이번 50장) 순차 생성·교체 후 `hidden: false` 공개 전환 검토
- 참고: `bigfoot ↔ yeti ↔ yowie`, `boitata ↔ curupira`는 현재 전원 `hidden: true` 상태의 `similar_to`이므로 일괄 공개 시 공개 `similar_to` 비중(현재 `11.6%`, 상한 `15%`) 추이 확인 필요

---

# SUMMARY (추가) — 최근 히든 80편(`no: 356~435`) 전수 규칙 감사 및 옵션 B 전면 정비 완료

## 1. 목표
- 최근 추가된 비공개 항목 **80편(`no: 356~435`)**을 `AGENTS.md`·`docs/HANDOFF.md` 현행 규칙으로 전수 감사해 포착된 하드 위반·품질 편중·출처 부족을 **옵션 B**로 일괄 정비
- 실생성 레드 도판이 이미 있는 **`thoth`, `hathor` 2편은 도판 정합성 유지를 위해 무수정 보존**

## 2. 변경 내용 (수정 `data/entries/*.json` 66편)
- **하드 위반 수정 (2편)**
  - `yowie`: `red.paragraphs` 내 실제 국가 지명(`"호주 동부 산악 캠핑장"`) 제거 → `"동부 산악 캠핑장"`
  - `el-silbon`: 블랙박스 정지 컷 안에 혼입된 청각 묘사(`"마른 뼈 부딪히는 소리가 또렷했다"`)를 화자 진술(`“...”`)로 분리해 매체 한계 준수
- **`red` 도입부 공식화 전면 다양화 (더미 64편)**
  - 기존 `65/80 (81.3%)`가 `[장소/상황] ... 사진이다 / 정지 컷이다 / 프레임이다 / 화면이다`로 반복되던 패턴을 **관제·부검·기상·산림·방역·보험·철거·무전·작업 수칙·역순 물증 목록·당사자 구어 진술(`“...”`, 6 → 18편)** 등으로 분산
  - `thoth` 1편만 기존 실생성 레드 도판 유지를 위해 원형 보존
  - 검증 중 길이 초과(`seraphim: 216자`) 즉시 압축 완료 → 전 항목 `120~210자` 통과
- **`red.epigraph` 2절 조건문 교정 (7편)**
  - `tlaloc`, `jubokko`, `minokawa`, `bonnacon`, `cat-sith`, `inkanyamba`, `sasabonsam` → 1문장 단문형으로 정리
- **`blue.refs` 검증된 1·2차 자료 보강 (5편, `wikiOnlyRefs: 14 → 9`)**
  - `karakasa`: Met Museum `search/76577` 추가
  - `fujin`: Met Museum `search/45608` 추가
  - `raijin`: Met Museum `search/59263` 추가
  - `caladrius`: Aberdeen Bestiary `ms24/f56v` · `bestiary.ca/beasts/beast239.htm` 추가 (`HTTP 200` 확인)
  - `cat-sith`: Wikisource `More English Fairy Tales: The King o' the Cats` · Internet Archive `moreenglishfairy00jaco` 추가 (`HTTP 200` 확인)
  - 구전·현대 문학 기반 9편(`nang-tani`, `bang-fai-phaya-nak`, `peryton`, `tatzelwurm`, `grootslang`, `impundulu`, `inkanyamba`, `ninki-nanka`, `adze`)은 직통 무료 1·2차 URL 미확보로 추측 삽입 없이 현 상태 유지

## 3. 전후 지표 및 검증 결과
- `formulaicOpen`: **`65/80 (81.3%) → 1/80`** (`thoth` 1편만 의도적 보존)
- `epiTwoClause`: **`7 → 0`**
- `redPlaceName`: **`2 → 1`** *(잔여 1건 `[373] beelzebub: "파리"`는 곤충 파리 정규식 오탐)*
- `wikiOnlyRefs`: **`14 → 9`**
- `static-sense-mismatch` / `space-stripped-exposure` / `exposure` / `schema` / `blueSections` / `badRefs` / `relations`: **전부 `0`**
- `node scripts/scripts-build-data.mjs --clean`: `423 entries (v=84836622349c)`
- `node scripts/scripts-versions.mjs`: `Updated asset version hashes in dist/.`
- `node tests/test.mjs` / `test-backup.mjs` / `test-native.mjs`: 전원 `PASS`
- `node scripts/scripts-stats.mjs`: `Total: 423 | Visible: 270 | Hidden: 153 | ready=false: 0` | `Community / Auxiliary Refs: 0` | `RED Epigraph > 32: 0/0` | `RED Paragraphs outside 120-210: 0/0` | `Artifacts mentioning 드론: 0` | `Public similar_to: 26/224 (11.6%, cap 15%)` (80편 전원 공개 시뮬레이션 `34/306 = 11.1%`)

## 4. 후속 작업
- 미커밋 변경 사항 검토 후 커밋·푸시 및 배포(사용자 요청 시)
- 누적 레드 더미 도판 **78장** 순차 생성·교체 후 `hidden: false` 공개 전환

---

# SUMMARY (추가) — `HANDOFF.md` ‘기록자 오염 변주’ 신설 및 신격 4편 파일럿 적용

## 1. 변경 내용
- [`docs/HANDOFF.md`](HANDOFF.md) §2: `직접 인용 대사 자연화 원칙` 하단에 **‘기록자 오염 변주 (`신격` 등 일부 한정)’** 규칙 신설 (대괄호 메타·직설 찬양 금지, 건조한 행정/처리 문장 뒤 1인칭 실언·괄호 메모·태연한 은폐 사유 결합, `신격` 전체 10% 안팎 7~10편 이하 제한, 현역 숭배 신격 배려)
- 파일럿 **4편** `red.paragraphs` 적용 (`hidden: true`, `epigraph` 기존 유지):
  - `data/entries/dagon.json` (`187자`): 배수구 봉쇄 지시 삭제 사유 실언
  - `data/entries/tlaloc.json` (`192자`): 보육 시설 야간 울음 신고 미이관 + `"오타 없음. 재검토 불필요."`
  - `data/entries/pan.json` (`199자`): 음성 파형 청취 후 미복귀자 수색 종료
  - `data/entries/ophanim.json` (`199자`): 눈꺼풀 개수 금기 뒤 괄호 오염 메모

## 2. 검증 결과
- `node scripts/scripts-build-data.mjs --clean`: `423 entries (details written: 4, v=a4e47a599c07)`
- `node scripts/scripts-versions.mjs`: `Updated asset version hashes in dist/.`
- `node tests/test.mjs` / `test-backup.mjs` / `test-native.mjs`: 전원 `PASS`
- `node scripts/scripts-stats.mjs`: `Total: 423 | Visible: 270 | Hidden: 153 | ready=false: 0` | `Community / Auxiliary Refs: 0` | `RED Epigraph > 32: 0/0` | `RED Paragraphs outside 120-210: 0/0` | `Artifacts mentioning 드론: 0` | `Public similar_to: 26/224 (11.6%, cap 15%)`
- `audit_recent_hidden.mjs`: `exposure: 0`, `schema: 0`, `formulaicOpen: 1`(`thoth`만 유지), `epiTwoClause: 0`

---

# SUMMARY (추가) — 고전 도판 우선 27편 추가 완료 (`no: 436~462`, `Total 423 → 450`)

## 1. 목표
- 단순 동물 수준 후보(`cretan-bull`, `mares-of-diomedes`, `ceryneian-hind`, `beast-of-gevaudan`) 및 도판 빈약 크립티드 5편을 제외하고, **고전·역사 도판 확보 우선 + 비인간형·시각 특이성 중심 27편(`no: 436~462`)**을 3배치 × 9편으로 등록 (`ready: true, hidden: true`, 레드 `1200×900` 다크 더미 PNG)

## 2. 배치별 추가 내역 (27편, 전원 `hidden: true`)
- **1배치 — 일본·중국 9편 (`436~444`)**: `omukade`, `ushi-oni`, `isonade`, `akaname`, `amikiri`, `dodomeki`, `sazae-oni`, `tiangou`, `jiufeng`
  - 블루 도판: **9/9** 확보 (에도 목판·세키엔·《백괴도권》·《바케모노즈쿠시》·《산해경》·청대 채색 사본)
  - 양방향 `relations` 동기화(3쌍): `ushi-oni ↔ nure-onna`, `tiangou → tengu`(`tengu` 슬롯 4/4), `tiangou ↔ bul-gae`(`similar_to`, 둘 다 `hidden`)
- **2배치 — 유럽·북유럽 9편 (`445~453`)**: `grendel`, `questing-beast`, `wolpertinger`, `blemmyes`, `cynocephali`, `sciopod`, `zmey`, `homunculus`, `hafgufa`
  - 블루 도판: **8/9** 확보 (`blemmyes` 현대 지도 삭제 후 1493 《뉘른베르크 연대기》 무두인 목판화로 교체, `cynocephali`/`sciopod` 동판본 세트, `zmey` 1912 빌리빈, `wolpertinger` 취리히 박물관 표본) / `hafgufa` 정직한 `null`
  - 양방향 `relations` 동기화(1쌍): `hafgufa → kraken` (`origin`/`derived_from`) + [`tests/test.mjs`](../tests/test.mjs) L184 단언을 `['hafgufa']` 허용·그 외 금지로 현실화
- **3배치 — 인도·중동·이집트·아메리카 9편 (`454~462`)**: `kurma`, `vasuki`, `apsu`, `aker`, `nut`, `amaru`, `sisiutl`, `hodag`, `huitzilopochtli`
  - 블루 도판: **8/9** 확보 (`kurma` 라자 라비 바르마 1910, `apsu` 레야드 1853, `aker`·`nut` 실제 고대 이집트 파피루스/벽화, `huitzilopochtli` 《라미레스 고사본》 WDL, `sisiutl` 박물관 가면, `hodag` 1899 역사 사진) / `amaru` 2007 콜라주 삭제 후 정직한 `null`
  - **기록자 오염 변주** 적용(2편 추가 → `신격` 누적 **6편**, 7~10편 상한 내): `apsu`, `aker`
  - 양방향 `relations` 동기화(5쌍): `kurma ↔ vasuki`, `apsu ↔ tiamat`, `huitzilopochtli ↔ coatlicue`/`xiuhcoatl`/`tlaloc`

## 3. 감사 교정 내역
- `hafgufa.json`: 본문 내 한자 병기 `호(弧)` → `활 모양 그림자`
- `isonade.json`: 에피그래프 2절 조건문 → 단문 `"예고 없이 멎는 북서풍 뒤엔 늘 뱃전이 비어 있다."`
- `jiufeng.json`: 도입부 `기록이다` 공식 제거(직접 인용 선행)

## 4. 누적 현황 및 최종 검증 결과
- **편수**: `Total: 423 → 450` (**+27편**, 공개 `270` / 숨김 `180` / `ready=false: 0`)
- **블루 도판**: 이번 27편 중 **25/27 (92.6%)** 실물 역사·박물관·사본 PD/CC 확보 (`hafgufa`, `amaru` 2편만 `null`), 오검출 이미지 2건(`blemmyes` 지도, `amaru` 콜라주) 삭제·교체
- **레드 더미 PNG**: 신규 27장 포함 누적 **105장** (실생성 완료 `thoth`, `hathor` 2장)
- **연관·유사 지표**: `Pairs: 227 → 236` (**+9쌍**, directed `472`), `Orphans: pub 116 / hid 83`, **`Public similar_to: 26/224 (11.6%, cap 15%)`** (107편 전원 공개 시뮬레이션 `36/324 = 11.1%`), 별칭 충돌 신규 `0건`, 상호 언급 미연결 `1건`(기존 `gumiho <-> xiwangmu`)
- **자동 검증 통과**:
  - `validate_batch.mjs`: 27/27 전원 `OK`
  - `node scripts/scripts-media.mjs`: `converted 17, skipped 829 unchanged raw image(s), wrote 1690 entries to dist/plate-dims.js`
  - `node scripts/scripts-build-data.mjs --clean`: `450 entries (v=793d4aef2c04)`
  - `node scripts/scripts-versions.mjs` · `tests/test.mjs` · `test-backup.mjs` · `test-native.mjs`: 전원 `PASS`
  - `node scripts/scripts-stats.mjs`: 커뮤니티 출처 `0` / RED 에피그래프 `>32자` `0/0` / RED 본문 이탈 `0/0` / `artifact` 드론 `0`
  - `audit_recent_hidden.mjs` (`no: 356~462`, 107편): `exposure: 0`, `schema: 0`, `blueSections: 0`, `redStrayScript: 0`, `epiTwoClause: 0`, `relations: 0`, `formulaicOpen: 1`(`thoth`만 유지), `redPlaceName: 2`(둘 다 오탐: `beelzebub:"파리"`, `amikiri:"나일론"`)
  - *참고*: 신규 `wikiOnlyRefs` 14편은 직통 무료 1·2차 URL 미확보 상태로 추측 링크 삽입 없이 유지 (누적 23편)

## 5. 후속 작업
- 미커밋 변경 사항 검토 후 커밋·푸시 및 배포(사용자 요청 시)
- 누적 레드 더미 도판 **105장** 순차 생성·교체 후 `hidden: false` 공개 전환 검토

---

# SUMMARY (추가) — 신규 27편(`no: 436~462`) 감사 지적 사항 옵션 B 정비 완료

## 1. 변경 내용 (수정 `data/entries/*.json` 12편)
- **텍스트·정합성 교정 (3편)**
  - `hafgufa.json`: `epigraph` 원전 인과 역전·2절 조건문 교정 → `"고요한 바다에 뜬 암초는 입을 벌려 고기 떼를 부른다."`
  - `kurma.json`: `P1` `"수백 미터"` 중복 제거 → `"수심 깊은 평탄한 해저면 아래, 반경 수백 미터 크기의..."`
  - `wolpertinger.json`: 취리히 박물관 표본(`blue.image`)과 일치하도록 `"짧은 송곳니"` → `"납작한 오리 부리"`
- **검증된 1·2차 출처 보강 (9편, `wikiOnlyRefs: 14 → 5`)**
  - `ushi-oni`, `akaname`, `amikiri`: Internet Archive(Smithsonian) 《화도 백귀야행》(1776) `GazuHyakkiyagyo3Tori`
  - `dodomeki`: Internet Archive(Smithsonian) 《금석화도속백귀》(1779) `Konjakuzokuhyak1Tori`
  - `sazae-oni`: Internet Archive(Smithsonian) 《백귀도연대》(1784) `HyakkitsurezureV1Tori`
  - `blemmyes`: Wikisource 플리니우스 《박물지》 제5권(`HTTP 200`) + Britannica `Blemmyes`
  - `cynocephali`, `sciopod`: Wikisource 플리니우스 《박물지》 제7권(`HTTP 200`)
  - `hodag`: Britannica `hodag`
  - 잔여 5편(`isonade`, `wolpertinger`, `zmey`, `aker`, `sisiutl`)은 직통 무료 1·2차 URL 미확보로 추측 링크 삽입 없이 유지

## 2. 검증 결과
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 12, v=047c350b6b87)`
- `node scripts/scripts-versions.mjs` · `tests/test.mjs` · `test-backup.mjs` · `test-native.mjs`: 전원 `PASS`
- `node scripts/scripts-stats.mjs`: `Total: 450 | Visible: 270 | Hidden: 180 | ready=false: 0` | `Community / Auxiliary Refs: 0` | `RED Epigraph > 32: 0/0` | `RED Paragraphs outside 120-210: 0/0` | `Artifacts mentioning 드론: 0` | `Public similar_to: 26/224 (11.6%, cap 15%)`
- `audit_27.mjs`: `FLAGS` **0건**, `OPENINGS` `기타 26 / 메모다 1`, `WIKI ONLY: 5/27` (`isonade`, `wolpertinger`, `zmey`, `aker`, `sisiutl`)

---

# SUMMARY (추가) — Cloudflare Pages 배포 중단 원인 진단 및 복구 검증

## 1. 증상 및 목표
- 로컬에서는 반영된 UI 수정(블루끼 제거 `--r-elev-2: #0e100e`, 직각 모서리 `border-radius: 0`)이 실사이트(`https://archive-0.pages.dev/`)에 반영되지 않음(시크릿 창 동일)
- 실사이트 응답·Git 이력·Pages 빌드 로그를 대조해 근본 원인을 규명하고 복구 후 라이브 응답을 재검증

## 2. 원인 규명 및 조치
- **근본 원인**: 커밋 `3f24f76` (`2026-12-26 01:03`)에서 `scripts-versions.mjs`가 `scripts/scripts-versions.mjs`로 이동했으나, Cloudflare Pages의 **Build command**가 구 경로(`node scripts-versions.mjs`)로 고정돼 `MODULE_NOT_FOUND`로 **`3f24f76`~`c98b1b5` 8연속 빌드 실패** 발생
- 그 결과 Git 자동배포 트리거 자체는 정상이었으나(`c98b1b5` 커밋 `17:31:25` → 빌드 시작 `17:31:35`), 마지막 성공 배포본인 **`2db6a51`** (`style.css?v=3816ee91d09d`, `app.js?v=2ffb88be0050`, `ETag: "649eaa8e0dc02d56434b11f365e73361"`)가 계속 서빙됨
- **조치**: 사용자가 Cloudflare Pages Build command를 `npm run version-assets`로 변경 후 재배포 (로컬 코드·설정 변경 없음)

## 3. 라이브 재검증 결과 (`2026-12-26 08:53:51 GMT`)
- `HTTP/1.1 200 OK`, `Cache-Control: public, max-age=0, must-revalidate`
- `ETag`: `"649eaa8e0dc02d56434b11f365e73361"` → **`"e81d3cf917d587277feeb185ec8c8e42"`**
- `style.css`: `3816ee91d09d` → **`0bdcfd78c7cb`** (`HEAD` 일치; `--r-elev-2: #0e100e;` 및 `border-radius: 0;` 라이브 본문 확인)
- `app.js`: `2ffb88be0050` → **`5d9c86c2c609`** (`HEAD` 일치)

## 4. 후속 조치 완료 (옵션 A — Pages 단일화)
- Cloudflare Pages 빌드 로그의 비치명 `wrangler.jsonc` 스킵 경고 제거 및 수동 배포 대상 불일치 해소:
  - `wrangler.jsonc` 삭제 (대시보드 빌드 설정 잠금 방지)
  - `package.json` `scripts.deploy`: `wrangler deploy` → `wrangler pages deploy dist --project-name=archive-0`
  - `README.md`: 웹 배포 표기를 `Cloudflare Pages (dist/_headers)`로 통일
- 본 변경분(`wrangler.jsonc` 삭제, `package.json`, `README.md`, `docs/SUMMARY.md`)은 미커밋 상태 — 다음 커밋·푸시 시 Pages 빌드 로그에서 `wrangler.json` 경고 소멸 확인 예정 *(이후 `1c96cf8` 커밋·푸시 완료, Pages 빌드 로그 `No Wrangler configuration file found. Continuing.` / `Success: Your site was deployed!` 확인)*

---

# SUMMARY (추가) — 블루 도판 보조 삽화(`blue.extraImages`) 및 번호 전환 UI(A안) + 도철 파일럿

## 1. 목표
- 단일 도판 슬롯을 유지하면서 양식·시대 대비가 큰 소수 대표 항목에만 보조 고전 도판을 추가할 수 있도록 `blue.extraImages` 스키마·미디어 파이프라인·우하단 오버레이 번호 전환 UI(`01`·`02`…)·라이트박스 연동 구현
- `taotie`(도철) 1편에 명대 호문환 《산해경도》 포효(`狍鴞`) 목판 삽화를 파일럿 수록해 실브라우저 검증

## 2. 변경 파일
- `scripts/scripts-build-data.mjs`: `blue.extraImages`가 있을 때만 경량 인덱스 `dist/entries.js`에 최소 메타(`rec.be`) 실어 초기 렌더 팝인(CLS) 방지 및 `ENTRIES` 하이드레이션
- `dist/app.js`:
  - `activeBluePlateIdx`, `getBluePlates`, `getActiveBluePlateIdx`, `getPlateArValue`, `renderBluePlateSwitcherHtml` 추가
  - `renderDetailView` / `updateDetailProseInPlace`에서 `.blue-plate-stage` + 형제 `.blue-plate-switcher`(`role="tablist"`, `01`·`02`…) 렌더 (`extraImages` 없는 항목은 무변경)
  - `select-blue-plate` 클릭 시 스크롤/재렌더 없이 도판·캡션·`--plate-ar`·`width/height`·`data-src`·`data-caption` 제자리 교체
  - `getEntryDetailPlates()` 및 `prefetchEntryImages()`에 `extraImages` 연동 (라이트박스 `←`/`→` 이동 + 유휴 선로드)
- `dist/style.css`: `.blue-plate-stage`, `.blue-plate-switcher`(A안 우하단 반투명 모노스페이스 뱃지), `.blue-plate-tab`, `>=1080px` 폭 규칙 동기화
- `tests/test.mjs`: `blue.extraImages` 계약 검증(대표 `blue.image` 필수, `1~4`장, 중복 금지, `caption >= 5자`, `PLATE_DIMS`·SHA-256 `PLATE_VERSIONS` 일치) 및 `taotie` 파일럿 단언 추가
- `data/entries/taotie.json` + `resources/raw/blue/taotie--2.jpg` (`92,487 B`, Wikimedia Commons `File:狍鴞.jpg`, Public Domain) → `dist/media/blue/taotie--2.webp` (`834×374`, `47,892 B`, 썸네일 미생성)
- `docs/HANDOFF.md`: §2 도판 수집 규칙에 `blue.extraImages` 및 `<id>--2.<ext>` 규칙 명시
- 빌드 산출물 갱신: `dist/plate-dims.js`(`1691` entries), `dist/entries.js`(`v=a6d3389c4164`), `dist/data/entries/taotie.json`, `dist/index.html`

## 3. 검증 결과
- `node scripts/scripts-media.mjs`: `converted 1, skipped 846 unchanged raw image(s), wrote 1691 entries to dist/plate-dims.js`
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 1, v=a6d3389c4164)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check` (`node --check` 9종 + `test.mjs`/`test-backup.mjs`/`test-native.mjs`): 전원 `PASS`
- `dist/style.css` 중괄호 짝 검사: `brace depth: 0`
- 실브라우저 검증 (`http://localhost:8089`, 콘솔/네트워크 에러 `0`):
  - `#entry/taotie` 블루 모드: `01`(`taotie.webp?v=14b9a4fc`, `1200×800`, `--plate-ar: 1.5000`, 서주 청동 도철문) + `.blue-plate-switcher` 2버튼(중첩 버튼 `0`) 확인
  - `02` 클릭: 라이트박스 미오픈, `taotie--2.webp?v=0c7244db` (`834×374`, `--plate-ar: 2.2299`, 명 호문환 《산해경도》 포효) 즉시 전환 및 캡션 갱신 확인
  - 라이트박스 연동: `02`에서 클릭 시 `taotie--2.webp` 확대 → `←` 버튼으로 `taotie.webp` 전환 → `Esc` 종료 정상
  - `#entry/zeus` 블루 모드: `.blue-plate-switcher` `0개` 확인

## 4. 후속 조치 완료 (옵션 1 고정 프레임 + `01` 삽화 우선 규칙)
- 전환 시 도판 비율 차이(`1.50` vs `2.23`)로 버튼·본문이 `111px` 튀던 문제를 **멀티 도판 전용 고정 프레임(`.blue-plate-stage.is-multi`) + `object-fit: contain`**(해당 항목 `min(ar)`, 하한 `1.0` 클램프)으로 해결 (`dist/app.js`, `dist/style.css`)
- **도판 우선순위 규칙 신설** (`docs/HANDOFF.md` §2): `01`(대표 `blue.image`)은 웬만하면 고전 삽화 우선, 유물·조형 사진 등은 `02` 이하 보조 도판으로 배치
- `taotie` 파일럿 순서 교체: `resources/raw/blue/taotie.jpg` ↔ `taotie--2.jpg` 및 `data/entries/taotie.json` 교체 (`01` 명 호문환 《산해경도》 포효 목판 삽화 `834×374` + 썸네일 `480×215` 재생성 / `02` 서주 청동 정 도철문 `1200×800`)
- **재검증 결과**:
  - `node scripts/scripts-media.mjs --clean` (`converted 2, skipped 845, 1691 entries`) · `node scripts/scripts-build-data.mjs --clean` (`v=82796059111b`) · `node scripts/scripts-versions.mjs` · `npm.cmd run check`: 전원 `PASS` (`CSS brace depth: 0`)
  - 실브라우저(`http://localhost:8089/#entry/taotie`, 콘솔/네트워크 에러 `0`): `01`↔`02` 전환 시 `.blue-plate-stage`(`520×346.66px`), `.blue-plate-switcher`(`y: 492.56px`), `개요` 헤딩(`y: 598.16px`) 전부 **`Δx=0px, Δy=0px, Δwidth=0px, Δheight=0px`** 확인
- **남은 작업**: 미커밋 변경분 검토 후 커밋·푸시 및 배포 / 추가 대표 항목 순차 확장

---

# SUMMARY (추가) — 블루 보조 도판(`blue.extraImages`) 1차 배치 8편 완료

## 1. 목표
- 1순위(비삽화 → 삽화 승격)·4순위(다문화권 태그) 중복 및 대표 항목 **8편**(`haetae`, 사신 4종 `qinglong`·`baihu`·`zhuque`·`xuanwu`, `griffin`, `sekhmet`, `chimera`)에 검증된 PD/CC 고전 도판을 추가/재배치 (`01` 삽화 우선 + 고정 프레임 `contain`)

## 2. 항목별 구성 (누적 멀티 도판 **9편**: 기존 `taotie` + 이번 `8편`)
- **`haetae` (3장)**: `01` 청대 《고금도서집성》(1726) `獬豸圖` 목판(투명 LA PNG → 미색 한지 `#f3efe4` 합성, `1168×1200`, PD) · `02` 기존 에도 계통 1875 프랑스판 목판(`xiezhi.webp` 재사용, 추가 용량 0) · `03` 경복궁 광화문 해태 석상(`haetae--2.webp`, `900×1200`, CC BY-SA 3.0) + `traditions[1].image` 경로 동기화
  - *참고*: 조선 시대 해태 민화/고화는 위키미디어 공용에 미확인되어 억지 대체 없이 중국·에도·경복궁 석상 3장으로 정직 구성
- **`qinglong` / `baihu` / `zhuque` / `xuanwu` (각 2장)**: `01` 기존 고구려 강서대묘 벽화 모사도(`《조선고적도보》`, 1915, PD) · `02` 중국 한대 사신 와당(`瓦當`) 실물 세트(`Wadang-*.jpg`, 각 `1200×900`, CC BY-SA 3.0)
- **`griffin` (3장)**: `01` 13세기 《로체스터 동물지》(BL Royal 12 F xiii) 세밀화(`1200×494`, PD) · `02` 아케메네스 페르시아 수사(Susa) 다리우스 궁전 유약 벽돌 사자-그리핀 프리즈(`1200×901`, CC BY-SA 2.0) · `03` 기존 그리스 로도스 자갈 모자이크(`1200×798`, CC0)
  - *육안 검수 제외*: `Decorative motives griffins frieze Louvre Sb3322.jpg`는 장식 테두리 벽돌뿐이라 기각
- **`sekhmet` (2장)**: `01` 샹폴리옹 《이집트와 누비아의 기념물》(1835–1845) PL. XXXIV 채색 석판화(`1200×998`, CC BY-SA 4.0) · `02` 기존 루브르 검은 섬록암 좌상(`1200×797`, CC0)
- **`chimera` (2장)**: `01` 루벤스 유화 〈페가수스를 타고 키메라를 찌르는 벨레로폰〉(1635년경, `982×1200`, PD) · `02` 기존 에트루리아 청동 조각 〈아레초의 키메라〉(`1200×867`, CC BY-SA 3.0)

## 3. 검증 결과
- `node scripts/scripts-media.mjs --clean`: `converted 13, skipped 843, wrote 1700 entries to dist/plate-dims.js (cleaned 0 stale)`
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 8, v=b8733c50ecb5)`
- `node scripts/scripts-versions.mjs`: `entries.js?v=e84def4c1e18`, `plate-dims.js?v=6233a6ba7393`, `app.js?v=e31169c684ed`, `style.css?v=a6cce34fd951` — 디스크 LF SHA-256 완전 일치 확인
- `npm.cmd run check` (`node --check` 9종 + `test.mjs`/`test-backup.mjs`/`test-native.mjs`): 전원 `PASS`
- 변환 산출물 육안 검수: `haetae.webp`(미색 한지 합성 선화 선명), `griffin.webp`, `sekhmet.webp`, `chimera.webp`, `qinglong--2.webp` 정상
- 실브라우저(`http://localhost:8089`, 콘솔/네트워크 에러 `0`): `haetae`(3장)·`griffin`(3장)·`sekhmet`(2장)·`qinglong`(2장) 전환 시 `.blue-plate-stage`·`.blue-plate-switcher` `Δ=0px` 확인 *(단, 동일 탭 해시 이동으로 이전 `plate-dims.js` 모듈이 메모리에 잔존한 상태에서 측정돼 신규 리로드 시 디스크 `plate-dims.js?v=6233a6ba7393` 기준으로 반영됨)*

## 4. 후속 작업
- 미커밋 변경분 검토 후 커밋·푸시 및 배포
- 2차 배치 후보(예: `anubis`, `osiris`, `zeus`, `quetzalcoatl`, `taweret`, `centaur`, `cyclops`, `hydra`, `typhon`, `scylla`, `hecate`, `gargoyle`, `yale` 등) 순차 확장

---

# SUMMARY (추가) — 블루 보조 도판(`blue.extraImages`) 2차 배치 8편 완료

## 1. 목표
- 그리스·이집트 대표 **8편**(`centaur`, `cyclops`, `hydra`, `hecate`, `scylla`, `taweret`, `anubis`, `osiris`)에 검증된 PD/CC 고전 도판 추가/재배치 (`01` 삽화 우선 + 고정 프레임 `contain`)

## 2. 항목별 구성 (누적 멀티 도판 **17편**: `taotie` + 1차 8편 + 2차 8편)
- **`centaur` (2장)**: `01` 아르놀트 뵈클린 〈켄타우로스들의 전투〉(1872–1873, `1200×639`, PD) · `02` 기존 파르테논 남쪽 메토프 대리석 부조(`1200×1200`, CC BY-SA 4.0)
- **`cyclops` (2장)**: `01` 아르놀트 뵈클린 〈오디세우스와 폴리페모스〉(1896, `1200×525`, PD) · `02` 기존 엘레우시스 원아티카 암포라(`803×1200`, CC BY-SA 2.0)
- **`hydra` (2장)**: `01` 안토니오 델 폴라이우올로 〈헤라클레스와 히드라〉(1475년경, 우피치, `720×1035`, PD) · `02` 기존 카이레 흑화식 히드리아(`1200×900`, CC BY-SA 3.0) *(육안 검수: 귀스타브 모로 `487×600` 수채화는 저해상도·탁해 기각)*
- **`hecate` (2장)**: `01` 윌리엄 블레이크 〈헤카테〉(1795년경, 테이트 브리튼, `1200×888`, PD) · `02` 기존 로마 삼면 대리석 부조(`800×1200`, CC BY-SA 3.0)
- **`scylla` (2장)**: `01` 존 플랙스먼 《오디세이아》 삽화 동판화(`1200×833`, PD) · `02` 기존 루브르 보이오티아 적회식 도기(`1200×996`, PD)
- **`taweret` (2장)**: `01` 《아니의 사자의 서》 제185·186장 결미 비네트(`626×382`, PD) · `02` 기존 대영박물관 각력암 석상(`500×667`, PD)
- **`anubis` (2장)**: `01` 기존 《아니의 사자의 서》 심장의 무게 달기(`1200×618`, PD) · `02` 투탕카멘 무덤(KV62) 아누비스 성소·검은 자칼 신상 발굴 기록 사진(1922–1923, `966×1200`, PD)
- **`osiris` (2장)**: `01` 기존 《아니의 파피루스》 모사도(PD) · `02` 메트로폴리탄 미술관 청동·금박 오시리스 소상(`03.4.11a–d`, `800×1200`, CC0)

## 3. 검증 결과
- `node scripts/scripts-media.mjs --clean`: `converted 14, skipped 850, wrote 1708 entries to dist/plate-dims.js (cleaned 0 stale)`
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 8, v=44f6357a0945)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check` (`node --check` 9종 + 단위 테스트 3종): 전원 `PASS`
- 실브라우저 신규 문서 로드(`http://localhost:8089/?v=batch2#entry/anubis`, `entries.js?v=b28b3b48eef5` · `plate-dims.js?v=3fac3a4d6de3`, 콘솔/네트워크 에러 `0`):
  - `anubis` (`--plate-ar: 1.0000`, `212c0e91` → `64375c66`), `hecate` (`1.0000`, `77923875` → `f262f0f8`), `cyclops` (`1.0000`, `e956d708` → `e51976c2`), `scylla` (`1.2048`, `dc25fbe2` → `5e0b6022`) 전원 `Δ=0px` 확인

## 4. 후속 작업
- 미커밋 변경분 검토 후 커밋·푸시 및 배포
- 3차 배치 후보: 남은 다문화권(`qilin`, `fenghuang`, `bai-ze`, `baku`, `jinmenju`, `lindworm`) 및 대표 신격/괴수(`zeus`, `quetzalcoatl`, `mictlantecuhtli`, `typhon`, `ladon`, `gargoyle`, `yale`, `kali`, `tiamat`, `xiwangmu`)

---

# SUMMARY (추가) — 블루 보조 도판(`blue.extraImages`) 3차 배치 6편 완료 (`fenghuang`·`jinmenju` 보류)

## 1. 목표
- 남은 다문화권 핵심군(`qilin`, `bai-ze`, `baku`, `lindworm`) 및 대표 주신(`zeus`, `quetzalcoatl`) **6편**에 검증된 PD/CC 고전 도판 추가/재배치 (`01` 삽화 우선 + 고정 프레임 `contain`)
- `fenghuang`(조선/한국 봉황 고화)·`jinmenju`(명대 《삼재도회》 인면수) 2편은 위키미디어 공용 단독 검증본 미확인으로 억지 대체 없이 보류

## 2. 항목별 구성 (누적 멀티 도판 **23편**: `taotie` + 1차 8편 + 2차 8편 + 3차 6편)
- **`qilin` (2장)**: `01` 기존 청대 화첩(`407×895`, PD) · `02` 에도 시대 가노 단유(狩野探幽) 〈기린〉(1666, 미색 한지 합성, `1200×704`, CC BY-SA 3.0)
- **`bai-ze` (3장)**: `01` 청대 《고금도서집성》(1726) `白澤圖`(미색 한지 합성, `960×1200`, PD) · `02` 기존 류큐 구스쿠마 세이호 족자(`bai-ze--2.webp`, `525×1200`, PD, `traditions[0].image` 동기화) · `03` 기존 세키엔 《금석백귀습유》(1781) 하쿠타쿠(`bai-ze-jp.webp` 재사용, 추가 용량 0)
- **`baku` (2장)**: `01` 청대 《고금도서집성》(1726) `貘圖`(미색 한지 합성, `1077×1200`, PD) · `02` 기존 가쓰시카 호쿠사이 목판화(`baku--2.webp`, `399×593`, PD)
- **`lindworm` (2장)**: `01` 기존 1477 쉴트베르거 독일권 필사본(PD) · `02` 게르하르트 문테 《노르웨이 민요집》(1933) 〈Lindarormen〉(`844×1200`, PD) *(육안 검수: `A lindworm.jpg` 현대 연필 팬아트, `21`번 표지 페이지 기각)*
- **`zeus` (2장)**: `01` 기존 1814–1815 페이디아스 신상 복원 동판화(`1011×1200`, PD) · `02` 바티칸 피오-클레멘티노 박물관 〈오트리콜리의 제우스〉 대리석 흉상(`1131×1200`, PD)
- **`quetzalcoatl` (2장)**: `01` 기존 《코덱스 라우드》 19면(`1200×878`, PD) · `02` 테오티우아칸 ‘깃털 달린 뱀 신전’ 외벽 석조 두상(`1200×900`, CC BY-SA 3.0)

## 3. 검증 결과
- `node scripts/scripts-media.mjs --clean`: `converted 8, skipped 862, wrote 1714 entries to dist/plate-dims.js (cleaned 0 stale)`
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 6, v=011d37675d34)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check` (`node --check` 9종 + 단위 테스트 3종): 전원 `PASS`
- 변환 산출물 육안 검수: `bai-ze.webp`, `baku.webp`, `qilin--2.webp` 미색 한지 합성 선명
- 실브라우저 신규 문서 로드(`http://localhost:8089/?v=batch3#entry/bai-ze`, `entries.js?v=c249c59ee5d1` · `plate-dims.js?v=e493ad51ef43`, 콘솔/네트워크 에러 `0`):
  - `bai-ze` (3장, `--plate-ar: 1.0000`), `zeus` (2장, `1.0000`), `quetzalcoatl` (2장, `1.3333`), `qilin` (2장, `1.0000`) 전원 `Δ=0px` 확인

## 4. 후속 작업
- 미커밋 변경분(1~3차 배치 누적 **23편**) 검토 후 커밋·푸시 및 배포
- 4차 배치 후보: `typhon`, `ladon`, `gargoyle`, `yale`, `mictlantecuhtli`, `kali`, `tiamat`, `xiwangmu`, `troll`, `vampire`, `pan` 등

---

# SUMMARY (추가) — 블루 보조 도판(`blue.extraImages`) 4차 배치 7편 완료 (`tiamat` 보류)

## 1. 목표
- 대표 1순위·2순위 **7편**(`typhon`, `ladon`, `gargoyle`, `yale`, `mictlantecuhtli`, `kali`, `xiwangmu`)에 검증된 PD/CC 고전 도판 추가/재배치 (`01` 삽화 우선 + 고정 프레임 `contain`)
- `tiamat`은 기존 `apsu.webp`가 레야드(1853) 판화를 이미 사용 중이고 별도 확정 티아마트 도판이 없어 중복 방지를 위해 보류

## 2. 항목별 구성 (누적 멀티 도판 **30편**: `taotie` + 1차 8 + 2차 8 + 3차 6 + 4차 7)
- **`typhon` (2장)**: `01` 타르퀴니아 에트루리아 ‘티폰의 무덤’ 벽화(`485×638`, PD) · `02` 기존 칼키스식 흑회식 히드리아(`1200×990`, PD)
- **`ladon` (2장)**: `01` 하인리히 알데그레버 동판화(1550, `574×874`, PD) · `02` 기존 로마 테라코타 원반 부조(`1200×1166`, PD) *(크라나흐 유화는 용이 좌하단 구석에 작아 기각)*
- **`gargoyle` (2장)**: `01` 샤를 메리옹 에칭 〈르 스트리지〉(1853, `929×1200`, PD) · `02` 기존 파리 노트르담 석조 가고일 사진(`889×1200`, CC BY-SA 4.0)
- **`yale` (2장)**: `01` 12세기 말 《워크솝 동물지》(Morgan M.81, f.039r, `1200×828`, PD) · `02` 기존 1511 케임브리지 세인트존스 칼리지 정문 조각(`1200×795`, PD)
- **`mictlantecuhtli` (2장)**: `01` 기존 《코덱스 보르기아》 56쪽(`1200×1200`, PD) · `02` 템플로 마요르 대형 토우 조각상(`819×1200`, CC BY-SA 4.0)
- **`kali` (2장)**: `01` 기존 라자 라비 바르마 석판화(PD) · `02` 10세기 촐라 왕조 청동 칼리 상(첸나이 국립박물관, `1200×1174`, CC BY 2.0)
- **`xiwangmu` (2장)**: `01` 기존 청대 《고금도서집성》 목판화(`810×1200`, PD) · `02` 후한 쓰촨 화상전 부조(쓰촨 박물관, `1200×900`, CC BY-SA 4.0) *(600×400 저해상도 벽화 사진 기각)*

## 3. 검증 결과
- `node scripts/scripts-media.mjs --clean`: `converted 11, skipped 866, wrote 1721 entries to dist/plate-dims.js (cleaned 0 stale)`
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 7, v=d8d3f582398a)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check` (`node --check` 9종 + 단위 테스트 3종): 전원 `PASS`
- 실브라우저 신규 문서 로드(`http://localhost:8089/?v=batch4#entry/yale`, `entries.js?v=780b863f98d0` · `plate-dims.js?v=531e70fc7fe8`, 콘솔/네트워크 에러 `0`):
  - `yale` (`--plate-ar: 1.4493`), `gargoyle` (`1.0000`), `mictlantecuhtli` (`1.0000`), `xiwangmu` (`1.0000`) 전원 `Δ=0px` 확인

## 4. 후속 작업
- 미커밋 변경분(누적 멀티 도판 **30편**) 검토 후 커밋·푸시 및 배포
- 추가 확장 시 후보: 3순위(`troll`, `vampire`, `hel`, `norns`), 히든 1순위(`pan`, `ravana`, `apis`, `khonsu`, `cetus`, `wolpertinger`), 잔여 비삽화(`coatlicue`, `rahu`, `vetala`, `yaksha`, `makara`, `pazuzu` 등)

---

# SUMMARY (추가) — 블루 보조 도판(`blue.extraImages`) 5차 배치 8편 완료 (3순위 4 + 히든 1순위 4)

## 1. 목표
- 공개 3순위(`troll`, `vampire`, `hel`, `norns`) 및 히든 1순위(`pan`, `ravana`, `apis`, `khonsu`) **8편**에 검증된 PD/CC 고전 도판 추가/재배치 (`01` 삽화 우선 + 고정 프레임 `contain`)

## 2. 항목별 구성 (누적 멀티 도판 **38편**: `taotie` + 1차 8 + 2차 8 + 3차 6 + 4차 7 + 5차 8)
- **`troll` (2장)**: `01` 기존 테오도르 키텔센 〈숲의 트롤〉(1906, `839×1200`, PD) · `02` 존 바우어 〈공주와 트롤들〉(1913, `1200×1198`, PD)
- **`vampire` (2장)**: `01` 기존 로버트 시모어 《공포의 전설》(1826, p.129, `1200×865`, PD) · `02` 르네 드 모렌 〈흡혈귀의 처형〉(1851, `877×1200`, PD — `vampire.png` RGBA 불투명 확인 후 RGB 변환 저장)
- **`hel` (2장)**: `01` 기존 요하네스 게르츠 〈헬〉(1889, `501×767`, PD) · `02` 에밀 되플러 〈로키의 자식들〉(1905, `1200×893`, PD)
- **`norns` (2장)**: `01` 기존 요하네스 게르츠 〈노른〉(1889, `478×694`, PD) · `02` 아서 래컴 〈운명의 실을 잣는 노른〉(1912, `562×472`, PD)
- **`pan` (2장, `hidden: true`)**: `01` 아르놀트 뵈클린 〈갈대숲의 판〉(1857, `869×1200`, PD) · `02` 기존 고대 로마 대리석 조각 〈판과 다프니스〉(`388×769`, PD)
- **`ravana` (2장, `hidden: true`)**: `01` 18세기 초 인도 라지푸트 세밀화 〈자타유가 라바나를 공격〉(`1200×784`, PD, 10두 20비) · `02` 기존 대영박물관 상아 조각상(`900×1200`, CC BY-SA 2.0) *(단두 라비 바르마판 기각)*
- **`apis` (2장, `hidden: true`)**: `01` 이집트 제3중간기~말기 목관 발판 채색화(하버드 새클러 미술관, `1200×818`, PD) · `02` 기존 루브르 청동상 AF 12545(`960×1200`, CC BY-SA 3.0 fr) *(1879 오리엔탈리즘 유화 기각)*
- **`khonsu` (2장, `hidden: true`)**: `01` 메디네트 하부 람세스 3세 장제전(제20왕조) 채색 부조(`480×640`, CC BY-SA 3.0) · `02` 기존 루브르 청동 소상 E 4109(`410×746`, PD) *(멘투 습합 비정형 카르나크 부조 기각; `480×640`은 다소 아담하지만 도상 선명)*

## 3. 검증 결과
- `node scripts/scripts-media.mjs --clean`: `converted 12, skipped 873 unchanged raw image(s), wrote 1729 entries to dist/plate-dims.js (cleaned 0 stale)`
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 8, stale cleaned: 0, v=205359a18823)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check` (`node --check` 9종 + 단위 테스트 3종): 전원 `PASS`
- 실브라우저 신규 문서 로드(`http://localhost:8089/?v=batch5#entry/pan`, `entries.js?v=6c59154646f3` · `plate-dims.js?v=0348185a5b39`, 개발자 모드 활성 후 히든 4편 포함 전 8편 검사, 콘솔/네트워크 에러 `0`):
  - `pan` (`--plate-ar: 1.0000`, `7baa6c95`→`b3578286`), `ravana` (`1.0000`, `4fe0a59f`→`8451d3e6`), `apis` (`1.0000`, `883e2fed`→`94774fad`), `khonsu` (`1.0000`, `07bada74`→`7747f196`), `troll` (`1.0000`, `5ba9a1d5`→`4c9ae8fe`), `vampire` (`1.0000`, `a53caad3`→`ab26a548`), `hel` (`1.0000`, `13e056a5`→`5aac365b`), `norns` (`1.0000`, `9358346c`→`9d05c45d`) 전원 `Δ=0px` (`520→520`) 확인

## 4. 후속 작업
- 미커밋 변경분(파일럿 + 옵션 1 + 1~5차 배치 누적 멀티 도판 **38편**) 검토 후 커밋·푸시 및 배포
- 추가 확장 시 후보: 잔여 히든 1순위(`cetus`, `wolpertinger`), 잔여 비삽화(`coatlicue`, `rahu`, `vetala`, `yaksha`, `makara`, `pazuzu` 등)

---

# SUMMARY (추가) — 블루 보조 도판(`blue.extraImages`) 6차 배치 7편 완료 (`pazuzu` 보류)

## 1. 목표
- 잔여 히든 1순위(`cetus`, `wolpertinger`) 및 잔여 비삽화(`coatlicue`, `rahu`, `vetala`, `yaksha`, `makara`, `pazuzu`) **8편** 검토 후 검증된 PD/CC 고전 삽화가 확보된 **7편** 배치 (`01` 삽화 우선 + 고정 프레임 `contain`)
- `pazuzu`는 `AO 22205`가 이미 `lamashtu.webp`에 사용 중이고 위키미디어 공용에 별도 고전 판화·삽화가 없어 중복·억지 대체 방지를 위해 보류

## 2. 항목별 구성 (누적 멀티 도판 **45편**: `taotie` + 1차 8 + 2차 8 + 3차 6 + 4차 7 + 5차 8 + 6차 7)
- **`cetus` (2장, `hidden: true`)**: `01` 피에로 디 코시모 〈안드로메다를 구하는 페르세우스〉(1510–1513, 우피치, 액자 없는 Google Art Project 스캔, `1200×683`, PD) · `02` 기존 코린토스 도기화(`1200×900`, CC BY-SA 3.0)
- **`wolpertinger` (2장, `hidden: true`)**: `01` 《역사의 거울》(하나우, 1836) 초기 도상 삽화(`1200×805`, PD) · `02` 기존 취리히 박제 표본(`1023×1200`, CC BY-SA 3.0)
- **`coatlicue` (2장)**: `01` 《피렌체 코덱스》 제3권 제1장 fol. 3v (1569) 채색 필사본(`766×1024`, CC0) · `02` 기존 아즈텍 거대 석조상(`746×1200`, CC BY-SA 4.0) *(빨간 영문 주석 도면·현대 합성 이미지 기각)*
- **`rahu` (2장)**: `01` 1820년경 인도 세밀화 〈유해 교반〉 중 라후 단두 장면(`816×1129`, PD) · `02` 기존 13세기 오디샤 석조 부조(`640×1200`, CC BY-SA 4.0)
- **`vetala` (2장)**: `01` 어니스트 그리세 삽화, 버턴 《비크람과 뱀파이어》(1870, p.48, `367×604`, PD) · `02` 기존 고아 사르조라 중세 석상(`629×1200`, CC BY-SA 4.0) *(`367×604`로 해상도는 아담하나 나무에 거꾸로 매달린 베탈라 원전 장면 그대로)*
- **`yaksha` (2장)**: `01` 아바닌드라나트 타고르 〈추방당한 야크샤〉(1905, 《The Studio》 35권, `784×1200`, PD) · `02` 기존 마투라 파르캄 사암 석상(`660×1200`, CC BY 3.0)
- **`makara` (2장)**: `01` 1820년경 남인도 구아슈 세밀화 〈바루나와 마카라〉(`1200×1198`, PD) · `02` 기존 코나르크 태양 사원 석조 두상(`1200×800`, CC BY-SA 4.0)

## 3. 검증 결과
- `node scripts/scripts-media.mjs --clean`: `converted 14, skipped 878 unchanged raw image(s), wrote 1736 entries to dist/plate-dims.js (cleaned 0 stale)`
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 7, stale cleaned: 0, v=c4b0b3b31d02)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check` (`node --check` 9종 + 단위 테스트 3종): 전원 `PASS`
- 실브라우저 신규 문서 로드(`http://localhost:8089/?v=batch6#entry/coatlicue`, `entries.js?v=d5b9d16e0cfd` · `plate-dims.js?v=925be29b03a3`, 콘솔/네트워크 에러 `0`):
  - `coatlicue` (`--plate-ar: 1.0000`, `2e41e1db`→`9c4ec14e`, `520→520`), `rahu` (`1.0000`, `c165f5f7`→`96a1fcf2`, `520→520`), `vetala` (`1.0000`, `35754ebc`→`6dff8ac4`, `520→520`), `yaksha` (`1.0000`, `b7cc5667`→`8f1cc433`, `520→520`), `makara` (`1.0017`, `162f0066`→`89ab2260`, `519→519`), `cetus` (`1.3333`, `2b673c6e`→`2e537a60`, `390→390`), `wolpertinger` (`1.0000`, `eb0f6479`→`d1ac2425`, `520→520`) 전원 `Δ=0px` 확인

## 4. 보류 목록 및 후속 작업
- 정직한 보류(총 4편): `fenghuang`(조선 봉황 고화 미확인), `jinmenju`(명 《삼재도회》 스캔 미확인), `tiamat`(`apsu.webp` 레야드 판화 중복 회피), `pazuzu`(`lamashtu.webp` `AO 22205` 중복 회피·별도 고전 삽화 부재)
- 미커밋 변경분(파일럿 + 옵션 1 + 1~6차 배치 누적 멀티 도판 **45편**) 검토 후 커밋·푸시 및 배포

---

# SUMMARY (추가) — 블루 페이지 팩트 감사: 확정 오류 9편(배치 0) + 옵션 C 1차 배치 10편

## 1. 목표
- 전체 450편 구조·정규식 스캔 + 웹 교차검증으로 포착된 **확정 팩트·표기 오류 9편(배치 0)** 즉시 수정
- 공개 `wiki_only` 140편 대상 **옵션 C(블루 본문 전 문단 팩트 검증 + 실존 1·2차 출처 보강)** 착수 — 1차 배치 **10편**(한국 1 · 중국 2 · 동아시아 4 · 동남아 3) 완료 (`140 → 131` 감소)

## 2. 배치 0 — 확정 팩트·표기 오류 수정 (9편)
- **`kappa`** (공개): 캡션 `《금석화도속백귀》(1781)`·`origin.firstRecorded` `1781` → **`《화도 백귀야행》(1776)`** (전편 음 수록)
- **`basho-no-sei`** (공개): `《금석화도속백귀(今昔百鬼拾遺)》(1781)` → **`《금석백귀습유(今昔百鬼拾遺)》(1781)`** (3곳)
- **`jinmenju`** (공개): `《금석화도속백귀(今昔百鬼拾遺)》(1781)` → **`《금석백귀습유(今昔百鬼拾遺)》(1781)`** (4곳)
- **`waqwaq`** (공개): `《금석화도속백귀》` → **`《금석백귀습유》`**
- **`sazae-oni`** (히든): `《백귀도연대(百器徒然袋)》(1784)` → **`《백기도연대(百器徒然袋)》(1784)`** (3곳)
- **`gumiho`** (공개): `《명정행위록》` → **`《명행정의록(明行正義錄)》`** + ASCII 따옴표 `'...'` → `‘...’`
- **`jeoseung-saja`** (히든): 오인 웹툰 `《아홉수 우리들》`·미확인 `《차사강림》` 제거 → 검증된 `드라마 《도깨비》, 영화·웹툰 《신과함께》` 유지
- **`medjed`** (공개): `기원전 10~11세기경` → **`기원전 11~10세기경`**
- **`nurikabe`** (공개): `blue.caption`에 **`(Public Domain)`** 명시

## 3. 옵션 C 1차 배치 — 블루 본문 팩트 검증 + 1·2차 출처 보강 (10편, 9편 승격 / 1편 보류)
- **`samjogo`**: 본문 검증 완료 + 한국민속대백과사전(`folkency.nfm.go.kr/topic/detail/5550`, HTTP 200) 추가
- **`niutou-mamian`**: 본문 보정(**동진 《오코장구경》** 우두아방 + **당 《대불정수능엄경》 권8** 우두옥졸·마면나찰) + `zh.wikisource.org` 《佛學大辭典》 〈阿傍〉(HTTP 200) 추가
- **`xiwangmu`**: 《山海經·西山經》 원문 대조 확인 + `zh.wikisource.org` 및 Britannica `Xiwangmu` 추가
- **`bai-ze`**: 《抱朴子內篇·登涉》·〈極言〉 원문 대조 확인 + `ctext.org` 2건(HTTP 200) 추가
- **`baku`**: 본문 보정(`《이아》`=흰 표범, `백거이 〈맥병찬〉`·`《본초강목》`=쇠·구리 먹음) + `zh.wikisource.org` 《全唐文》 卷677 〈貘屏贊〉(HTTP 200) 추가
- **`basho-no-sei`**: 본문 검증 완료 + 일본 국립국회도서관 디지털 컬렉션 《今昔百鬼拾遺》(1781, `dl.ndl.go.jp/pid/11497771`, HTTP 200) 추가
- **`jinmenju`**: 본문 검증 완료 + `dl.ndl.go.jp/pid/11497771`(HTTP 200) 추가
- **`krasue`**: 본문 검증 완료(`Dead by Daylight` `The Krasue` 실제 수록 확인) + Internet Archive Skeat 《Malay Magic》(1900)(HTTP 200) 추가
- **`suvannamaccha`**: 본문 검증 완료 + Britannica `Ramakien` 및 Journal of the Siam Society(1982) PDF(HTTP 200) 추가
- **`phra-mae-thorani`**: 본문 검증 완료(*Pathamasambodhi*·*bhumisparsha-mudra*·*Dharaṇī* 확인), 단 외부 기관 URL 자동 검증(`thailandfoundation.or.th`)이 `403` 차단되어 추측 링크 미삽입 상태로 정직 보류

## 4. 검증 결과
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 9, stale cleaned: 0, v=2aee6f732994)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check` (`node --check` 9종 + 단위 테스트 3종): 전원 `PASS`
- 공개 `wiki_only` 잔여 집계: **`140 → 131`편** (`JAPAN` 19 · `INDIA` 18 · `EGYPT` 15 · `GREECE` 13 · `MIDDLE EAST` 12 · `EUROPE` 12 · `NORDIC` 10 등)

## 5. 후속 작업
- 미커밋 변경분(배치 0 9편 + 옵션 C 1차 배치 9편, 총 16개 JSON) 검토
- 다음 배치: `JAPAN` 19편 (또는 `INDIA` 18편) 순차 진행

---

# SUMMARY (추가) — 옵션 C 2A 배치 완료 (`JAPAN` 전반 10편, `wiki_only 131 → 121`)

## 1. 본문 팩트 보정 및 버그 수정 (2편)
- **`hyakki-yagyo`**:
  - **출전 혼동 수정**: `《우지슈이모노가타리》`에 실린 것으로 잘못 적힌 **존승다라니(尊勝陀羅尼)** 일화를 **`《곤자쿠모노가타리슈》 권14 제42화(후지와라노 쓰네유키)`**로 교정하고, **`《우지슈이모노가타리》 권1 제17화`**의 실제 일화(부동명왕 진언 수행승)와 정확히 분리
  - **만화 제목 오타 수정**: 이마 이치코 《백귀야행》 → **`《백귀야행초》`**
- **`nue`**: 본문 내 생(生) 마크다운 별표 `(*Zoothera dauma*)` → `(Zoothera dauma)` 정리

## 2. 1·2차 출처 보강 (`HTTP 200` / 리다이렉트 검증 완료, 10/10 승격)
- **`futakuchi-onna`**: 국문학연구자료관(NIJL) 《絵本百物語》(1841, `kokusho.nijl.ac.jp/biblio/100453614`)
- **`hitotsume-kozo`**: 도쿄도립도서관 디지털 아카이브·NIJL 《夭怪着到牒》(1788)
- **`hyakki-yagyo` · `jorogumo` · `kamaitachi` · `kodama` · `nurarihyon`**: 일본 국립국회도서관(NDL) 이미지뱅크 鳥山石燕 요괴 화집(`ndl.go.jp/imagebank/theme/sekienyokai`)
- **`kitsune`**: 메트로폴리탄 미술관(`metmuseum.org/.../54323`) + 스미소니언 국립아시아미술관(`asia-archive.si.edu/object/S2004.3.318/`)
- **`nekomata`**: `ja.wikisource.org` 《徒然草》(제89단 네코마타)
- **`nue`**: 일본 국립공문서관 《平家物語》 전시(`archives.go.jp/.../11.html`) + LACMA `M.84.31.229`(`collections.lacma.org/object/88847`) + `ja.wikisource.org` 《平家物語》

## 3. 검증 결과
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 10, stale cleaned: 0, v=469a2eb46cee)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check`: 전원 `PASS`
- 공개 `wiki_only` 잔여: **`131 → 121`편** (다음: `JAPAN` 후반 9편 `nure-onna`, `ohaguro-bettari`, `rokurokubi`, `tengu`, `tsuchigumo`, `ubume`, `umibozu`, `wanyuudo`, `yuki-onna`)

---

# SUMMARY (추가) — 옵션 C 2B 배치 완료 (`JAPAN` 후반 9편, **`JAPAN` 19/19 완료**, `wiki_only 121 → 112`)

## 1. 본문 팩트 보정 (2편)
- **`ubume`**: 《고콘 햐쿠모노가타리 효반》(1686) `をばれう(오바레우)` 오역 교정 — `“태어나라”` → **`“업어 달라(をばれう, 오바레우)”`** (원전 주석 `負はりよう`)
- **`umibozu`**: 우타가와 구니요시 화집·작품명 정밀화 — `《도카이도 오십삼대》(1845)`/`도쿠소` → **`《도카이도 오십삼대(東海道五十三対)》(1845–1846)`** / **`도쿠조(Tokuzō)`**

## 2. 1·2차 출처 보강 (9/9 승격)
- **`nure-onna` · `yuki-onna`**: 후쿠오카시 박물관 소장 《百怪図巻》(1737, `jmapps.ne.jp/fukuokacity/det.html?data_id=99380`) + (`yuki-onna`) `en.wikisource.org` Lafcadio Hearn *Kwaidan* (1904): *Yuki-Onna*
- **`ohaguro-bettari`**: NIJL 《絵本百物語》(1841, `kokusho.nijl.ac.jp/biblio/100453614`)
- **`rokurokubi`**: `en.wikisource.org` *Kwaidan* (1904): *Rokuro-Kubi* + NDL 이미지뱅크 鳥山石燕 《画図百鬼夜行》 계열
- **`tengu` · `ubume` · `wanyuudo`**: NDL 이미지뱅크 鳥山石燕 《画図百鬼夜行》 계열(`ndl.go.jp/imagebank/theme/sekienyokai`)
- **`tsuchigumo`**: LACMA 우타가와 구니요시 〈쓰치구모〉(1843, `collections.lacma.org/object/134778`)
- **`umibozu`**: 보스턴 미술관(MFA Boston) 구니요시 〈구와나 — 뱃사람 도쿠조〉(`collections.mfa.org/objects/217693`)

## 3. 검증 결과
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 9, stale cleaned: 0, v=dec4de1c5554)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check`: 전원 `PASS`
- 공개 `wiki_only` 잔여: **`121 → 112`편** (**`JAPAN` 0편 잔여**, 다음: `INDIA` 18편 전반/후반 9편씩)

---

# SUMMARY (추가) — 옵션 C 3A 배치 완료 (`INDIA` 전반 9편, `wiki_only 112 → 106`)

## 1. 본문 팩트 보정 (2편)
- **`kamadhenu`**: **10배 오역 수정!** `33억 신들` (2곳) → **`33종(후대 민속 해석의 ‘3억 3천만’ 신 — 산스크리트어 ‘코티 koṭi’)`**
- **`gandaberunda`**: 종파 관점 균형 보정 — 비슈누파 승리 서사에 시바파 해석(`두 신격이 분노를 거두고 물러남`) 병기

## 2. 1·2차 출처 보강 (6/9 승격, 3/9 정직 보류)
- **`airavata`**: LACMA 〈Indra and Indrani Riding Airavata〉(`collections.lacma.org/object/63718`)
- **`asura`**: Britannica `Churning of the Ocean (Devas & Asuras)`
- **`dakini`**: LACMA 〈Dakini on a Gray Dog〉(`M.88.59.2`, `collections.lacma.org/object/59956`)
- **`hayagriva`**: Britannica `Hayagriva`
- **`kali`**: Britannica `Kali`
- **`kinnara`**: LACMA 〈Architectural Panel with a Flying Celestial (Kinnara)〉(`collections.lacma.org/object/59779`)
- **정직 보류(3편)**: `gandaberunda`, `kalpavriksha`, `kamadhenu` — 본문 팩트 감사는 완료했으나 안정적인 직통 기관 URL 미확정으로 추측 링크 미삽입

## 3. 검증 결과
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 8, stale cleaned: 0, v=9417fb1cb063)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check`: 전원 `PASS`
- 공개 `wiki_only` 잔여: **`112 → 106`편** (다음: `INDIA` 후반 9편 + 보류 3편 URL 보강 검토)

---

# SUMMARY (추가) — 옵션 C 3B 배치 완료 (`INDIA` 후반 9편, `wiki_only 106 → 99` 두 자릿수 진입)

## 1. 본문 감사 결과
- 9편 전 문단 대조 완료 — 명백한 팩트 오류 **0건** (`yaksha`의 *Mahabharata* 학 형상 야크샤=다르마 신, `mahishasura` 9일 격전, `kirtimukha` *Skanda Purana*, `kumbhakarna` *Indrasana*→*Nidrasana* 모두 사실 일치)

## 2. 1·2차 출처 보강 (7/9 승격, 2/9 정직 보류)
- **`kirtimukha`**: 메트로폴리탄 미술관(`metmuseum.org/art/collection/search/39489`)
- **`mahishasura`**: 디트로이트 미술관 `69.428`(`dia.org/collection/goddess-devi-fights-buffalo-demon-mahisha/3522`)
- **`makara`**: 메트로폴리탄 미술관(`metmuseum.org/art/collection/search/38904`)
- **`navagunjara`**: 메트로폴리탄 미술관(`metmuseum.org/art/collection/search/73296`)
- **`preta`**: Britannica `Preta`(`britannica.com/topic/preta`)
- **`yaksha`**: Britannica `South Asian arts (Parkham Yaksha)`
- **`yali`**: LACMA `97087`(`collections.lacma.org/object/97087`)
- **정직 보류 (2편)**: `kumbhakarna`, `sharabha` — 직통 기관 URL 미확정으로 추측 링크 미삽입

## 3. 검증 결과
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 7, stale cleaned: 0, v=bc2babfb6282)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check`: 전원 `PASS`
- 공개 `wiki_only` 잔여: **`106 → 99`편** (`ASIA`는 `INDIA` 5 + `SOUTHEAST ASIA` 1만 보류 잔존; 다음 권역: **`GREECE` 13편**)

---

# SUMMARY (추가) — 옵션 C 4차 배치 완료 (`GREECE` **13/13 전량 완료**, `wiki_only 99 → 86`)

## 1. 본문 감사 및 보정
- **`argus-panoptes`**: `어원과 유래` 섹션이 `개요` 내용과 중복되던 것을 **`Πανόπτης`(‘모두 보는 자’, `πᾶν`+`ὄπτης`) 어원 및 헤시오도스·아폴로도로스 출전 설명**으로 교체 보정
- 나머지 12편 전 문단 팩트 확인 완료 (`hecatoncheires` 바위 300개, `echidna` 아르고스 처치, `graeae` 헤시오도스·아폴로도로스 3자매, `ladon` 계보 2종, `minotaur` 마드리드 스페인 국립고고학박물관 `Painter of London E 4`, `stymphalian-birds` BM B163 투석기 등 모두 일치)

## 2. 1·2차 출처 보강 (`HTTP 200`/리다이렉트 확인, 13/13 `theoi.com` 승격)
- `arachne`, `argus-panoptes`, `chimera`, `echidna`, `geryon`, `graeae`, `hecatoncheires`, `ladon`, `lamia`, `minotaur`, `pegasus`, `python`, `stymphalian-birds` **13편 전원**에 검증된 Theoi Greek Mythology 직통 링크 추가

## 3. 검증 결과
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 13, stale cleaned: 0, v=939bd13ca8fc)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check`: 전원 `PASS`
- 공개 `wiki_only` 잔여: **`99 → 86`편** (`GREECE` **`0`편** 잔여! 다음: `EGYPT` 15편 또는 `NORDIC` 12편)

---

# SUMMARY (추가) — 옵션 C 5차 배치 완료 (`NORDIC` **12/12 전량 완료**, `wiki_only 86 → 74`)

## 1. 본문 감사 결과
- 12편 전 문단 대조 완료 — 명백한 팩트 오류 **0건** (`draugr` 사가 3편, `eikthyrnir` 흐베르겔미르·AM 738 4to, `gullinbursti` 시어법, `lindworm` 람순드 암각·클라겐푸르트, `mara` 윙글링가 사가 13장, `tomte` 올라우스 마그누스 1555, `stallo` 사미족 민속 등 모두 일치)

## 2. 1·2차 출처 보강 (`HTTP 200` 확인, 12/12 승격)
- **Store norske leksikon (`snl.no`)**: `draugr` (`draug`), `huldra` (`hulder`), `lindworm` (`linnorm`), `mara` (`mare`), `norns` (`norner`), `stallo` (`stallo`), `tomte` (`nisse`), `troll` (`troll`), `valkyrie` (`valkyrjer`)
- **English Wikisource (`en.wikisource.org`)**: `eikthyrnir` · `norns` · `skoll-hati` · `valkyrie` (*Prose Edda: Gylfaginning*), `gullinbursti` (*Prose Edda: Skáldskaparmál*), `mara` (*Heimskringla: Ynglinga Saga*)
- **Detroit Institute of Arts (`dia.org`)**: `mara` (Henry Fuseli, *The Nightmare*, 1781)

## 3. 검증 결과
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 12, stale cleaned: 0, v=fb59b6ff36c2)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check`: 전원 `PASS`
- 공개 `wiki_only` 잔여: **`86 → 74`편** (`JAPAN`·`GREECE`·`NORDIC` **`0`편**! 누적 **66편** 승격)
- 남은 큰 권역: `MIDDLE EAST`계(19) · `EUROPE`계(17+`SLAVIC` 1) · `EGYPT`(15+`WEST AFRICA` 1) · `AMERICAS`(14) · `OCEANIA`(1) + `ASIA` 보류 6

---

# SUMMARY (추가) — 옵션 C 6차 배치 완료 (`AFRICA` **16/16 전량 완료**, `wiki_only 74 → 58`)

## 1. 본문 감사 및 보정 (3편)
- **`am-heh`**: 미검증 출처 표기 수정 — `《사자의 서》 제175장`(실제로는 아툼·오시리스 종말론 문답) 제거 → `신왕국 시대 《사자의 서》 등 명계·장례 문헌 및 왕들의 계곡 호렘헤브 무덤(KV57) 벽화`로 정비, `아미트`·`바비` 연계 추가
- **`maahes`**: 최초 문헌 시기(`중왕국~신왕국`) 및 어원 정밀 보정 — 원어(`Mꜣ-ḥsꜣ`) 어원(`‘사나운 사자’` / `‘앞을 내다보는 자’`)과 마아트 언어유희(`‘그녀 곁에 진실이 있는 자’`), 별칭(`‘주홍빛 주인’`) 구분
- **`serket`**: 파일 내 표기 통일 — `relations[1].note`의 `케베세누에프` → `케베흐세누에프`

## 2. 1·2차 출처 보강 (16/16 승격 — 리다이렉트·Met Open Access API·HTTP 상태 검증 완료)
- **Encyclopaedia Britannica (`britannica.com`)**: `ba-bird`, `khnum`, `nommo` (`Dogon`), `sekhmet`, `serket` (`Selket`), `set` (`Seth-Egyptian-god`), `sobek` (`Sebek`)
- **The Met Museum (`metmuseum.org`, API 메타데이터 확인)**: `ba-bird` (`66.99.143`), `mehen` (`23.2.83`), `nommo` (`1979.541.1`), `sekhmet` (`15.8.3`), `tutu` (`30.8.71`)
- **박물관·정부 기관**: `heqet` (Cleveland Museum of Art `1976.5`), `set` (Musée du Louvre `E 3374`), `serpopard` (Egyptian Ministry of Tourism & Antiquities `Narmer Palette`)
- **학술·대학 아카이브**: `mafdet` (UCL Digital Egypt `bd149.html`), `mehen` (UCL Digital Egypt `gameboard.html`), `serket` (UCL Digital Egypt `healingtitles.html`), `medjed` (MDPI *Arts* 2025, 14(4), 87)
- **이집트학 보조 출처 (`ancientegyptonline.co.uk`)**: `am-heh`, `heqet`, `maahes`, `set-animal` *(참고: `brit_ba → /topic/tipo` 오연결, `met 555110` Bastet/Sakhmet 혼동 등 사전 차단)*

## 3. 검증 결과
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 16, stale cleaned: 0, search-body: updated, index: updated, v=dbb1c643d9e5)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check`: 전원 `PASS` (`270 entries, 28 unified tags, media dims, filters, settings, backup, native`)
- 공개 `wiki_only` 잔여: **`74 → 58`편** (**`JAPAN`·`GREECE`·`NORDIC`·`AFRICA` 전량 `0`편!** 누적 **82편** 승격)
- 남은 권역: `MIDDLE EAST`계(19) · `EUROPE`계(18) · `AMERICAS`(14) · `OCEANIA`(1) + `ASIA` 보류 6

---

# SUMMARY (추가) — 옵션 C 7차 배치 완료 (`EUROPE` **18/18 전량 완료**, `wiki_only 58 → 40` · 누적 **100편** 승격!)

## 1. 본문 감사 및 보정
- **`nuckelavee`**: 어원 정밀 보정 — 기존 `오크니 방언 ‘나키(Knucker)’` → 월터 트레일 데니슨 채록 **`‘크노겔비(knoggelvi, 바다의 악마)’`** 및 고대 노르드어 **`nykr`** / 고대 영어 **`nicor`(→ `knucker`)** 공유 어원으로 정비
- 나머지 17편 전 문단 대조 완료 — 명백한 팩트 오류 **0건** (`black-shuck` 1577 벙게이·블리스버그, `green-man` 1939 레이디 래글런 *Folklore*, `perchta` `beraht`/`Schiachpercht`, `tarasque` 오나쿠스+리바이어던·유네스코 등재, `yale` 플리니우스 8권·세인트존스 칼리지 1511 등 모두 일치; `gargoyle` *Le Stryge* 캡션에 이미 `키메라/가고일` 구분 표기됨)

## 2. 1·2차 출처 보강 (18/18 승격 — 리다이렉트·HTTP·Met API 검증 완료)
- **Encyclopaedia Britannica**: `krampus`, `black-shuck` (`Barghest`), `cockatrice`, `gargoyle`, `melusine`, `phoenix`, `unicorn`, `tarasque` (`La-Tarasque`), `leshy`
- **The Medieval Bestiary (`bestiary.ca`, 전원 `HTTP 200`)**: `cockatrice` (`beast265`), `phoenix` (`beast149`), `salamander` (`beast276`), `unicorn` (`beast140`), `yale` (`beast142`)
- **Theoi Greek Mythology**: `yale` (`Eale.html`, `HTTP 200`)
- **박물관·도서관·국제기구·학술**: `tarasque` (UNESCO `ich.unesco.org`), `wyvern` (웨일스 국립도서관 `Peniarth MS 28`), `green-man` (Lady Raglan 1939 *Folklore* DOI + `Historic UK`), `unicorn` (Met Publications *The Unicorn Tapestries*), `salamander` (Met `51.139.1`)
- **1차 문헌 원전 (`Wikisource` · `Internet Archive`, 전원 `HTTP 200`)**: `black-shuck` (Fleming 1577), `dullahan` (Croker + *Folk-Lore Journal* 1883), `koschei` (*The Red Fairy Book*), `nuckelavee` (Douglas *Scottish Fairy and Folk Tales*), `perchta` (*Curious Myths of the Middle Ages*), `selkie` (Child Ballad #113)
- *(사전 차단: `morgan_m81` `fol. 10v` 불일치, `brit_unicorn`/`brit_heraldry`/`best_yale` 1차 `404` 제외)*

## 3. 검증 결과
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 18, stale cleaned: 0, search-body: updated, index: updated, v=bc5f01519af7)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check`: 전원 `PASS` (`270 entries, 28 unified tags, media dims, filters, settings, backup, native`)
- 공개 `wiki_only` 잔여: **`58 → 40`편** (**`JAPAN`·`GREECE`·`NORDIC`·`AFRICA`·`EUROPE` 전량 `0`편!** 누적 **100편** 승격)
- 남은 권역: `MIDDLE EAST`계(19) · `AMERICAS`(14) · `OCEANIA`(1) + `ASIA` 보류 6

---

# SUMMARY (추가) — 옵션 C 8차 배치 완료 (`MIDDLE EAST` **19/19 전량 완료**, `wiki_only 40 → 21` · 누적 **119편** 승격!)

## 1. 본문 감사 및 보정 (2편)
- **`karkadann`**: 오타 수정 — `“둘째 채로 낚아채여”` → **`“통째로 낚아채여”`**
- **`humbaba`**: 외래어 표기 정리 — `“훔바바/프음바바”` → **`“훔바바/훈바바”`**
- *(확인: `buraq`의 “노새보다 작고 당나귀보다 큰”은 실제 체격 관계상 정상(`노새 > 당나귀`), 나머지 17편 전 문단 팩트 일치)*

## 2. 1·2차 출처 보강 (19/19 승격 — 리다이렉트·HTTP·Met API 검증 완료)
- **Encyclopaedia Britannica**: `buraq`, `djinn` (`jinni`), `ghoul`, `humbaba` (`Huwawa`), `ifrit`, `lilith` (`Lilith-Jewish-folklore`)
- **Encyclopaedia Iranica**: `azhdaha`, `div`
- **The Met Museum (`collectionapi` 메타 검증)**: `buraq` (`1992.17`), `humbaba` (`1974.347.3a, b`), `karkadann` (`34.109`), `mushussu` (`1985.45` · `57.27.11`), `waqwaq` (`41.165.11`)
- **박물관·대학·백과**: `tiamat` (ORACC 펜실베이니아대 AMGG `tiamat`), `girtablilu` (Penn Museum 우르 황소 수금 `video/966`, `200`), `nasnas` · `karkadann` (Walters Art Museum `W.659`), `anzu` (`Ninurta`), `kulullu` (`the-mesopotamian-pantheon`), `ugallu` (`ugallu--the-house-god`), `shedim` · `ziz` (Jewish Encyclopedia, 전원 `200`)
- *(사전 차단: `brit_tiamat` → `feast-religion` 비전용 페이지 및 `whe_mush` `404` 제외)*

## 3. 검증 결과
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 19, stale cleaned: 0, search-body: updated, index: updated, v=53a3b0f9a25e)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check`: 전원 `PASS` (`270 entries, 28 unified tags, media dims, filters, settings, backup, native`)
- 공개 `wiki_only` 잔여: **`40 → 21`편** (**`JAPAN`·`GREECE`·`NORDIC`·`AFRICA`·`EUROPE`·`MIDDLE EAST` 전량 `0`편!**)
- 남은 권역: **`AMERICAS`(14) + `OCEANIA`(1)** = 15편, **`ASIA` URL 보류 6편**

---

# SUMMARY (추가) — 옵션 C 9차 배치 완료 (`AMERICAS` 14 + `OCEANIA` 1 **전량 완료**, `wiki_only 21 → 6` · 누적 **134편** 승격!)

## 1. 본문 감사 및 보정 (2편)
- **`piasa`**: **핵심 팩트 교정!** 자크 마르케트 신부(1673)의 원본 암각화 기록(날개 **없는** 일리니족 수중·지하 괴수 `payiihsaki`)과 존 러셀(1836) 기사 〈The Bird That Devours Men〉·맥애덤스(1887) 판화의 **19세기 날개 달린 식인 괴조 각색**을 `summary`·`origin.firstRecorded`·본문 1~3단에서 명확히 분리
- **`camazotz`**: JSON 본문 잔여 마크다운 별표 정리 — `(*Chrotopterus auritus*)` → **`(Chrotopterus auritus)`**
- *(나머지 13편 전 문단 대조 완료 — 명백한 팩트 오류 **0건**)*

## 2. 1·2차 출처 보강 (15/15 승격 — 리다이렉트·HTTP·Met API 검증 완료)
- **Encyclopaedia Britannica**: `chaac`, `mictlantecuhtli`, `piasa` (`Piasa-bird`), `camazotz` (`Popol-Vuh`), `tezcatlipoca`
- **The Met Museum (`collectionapi` 메타 검증)**: `cihuateteo` (`307634` · `00.5.30`), `tlaltecuhtli` (`307636` · `00.5.36`)
- **박물관·정부·대학·학술 기관**: `coatlicue` (Smarthistory), `mictlantecuhtli` (INAH *Arqueología*), `xiuhcoatl` (INAH *Ventana*), `piasa` (Illinois State Museum), `horned-serpent` (Tennessee Division of Archaeology, `200`), `mishipeshu` · `sedna` (The Canadian Encyclopedia, 전원 `200`), `rainbow-serpent` (National Gallery of Victoria `work/2642`, `200`)
- **World History Encyclopedia**: `xolotl`, `cipactli` (`timeline/Tlaltecuhtli`)

## 3. 검증 결과
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 15, stale cleaned: 0, search-body: updated, index: updated, v=40b73d073b85)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check`: 전원 `PASS` (`270 entries, 28 unified tags, media dims, filters, settings, backup, native`)
- 공개 `wiki_only` 잔여: **`21 → 6`편** (**전 세계 권역 신규 감사 100% 완료!**)
- 잔여 보류 `6편` (`ASIA` 본문 감사 완료, 직통 기관 URL만 미확정): `gandaberunda`, `kalpavriksha`, `kamadhenu`, `kumbhakarna`, `sharabha`, `phra-mae-thorani`

## 4. 후속 선택
- `ASIA` URL 보류 6편 재탐색 시도 여부 및 현재 미커밋 변경분(`7010025` 위 누적) 커밋·푸시 결정

---

# SUMMARY (추가) — 옵션 C **전량 완료** (`ASIA` 보류 6편 해소, 공개 `wiki_only 140 → 0`!)

## 1. 최종 6편 1·2차 출처 보강 (6/6 승격 — 리다이렉트·HTTP·Met API 검증 완료)
- **`gandaberunda`**: Wisdom Library — `Gandabherunda` (`HTTP 200`)
- **`kalpavriksha`**: Encyclopaedia Britannica — `Kurma` + `Churning of the Ocean of Milk`
- **`kamadhenu`**: Encyclopaedia Britannica — `Churning of the Ocean of Milk` (Surabhi/Kamadhenu)
- **`kumbhakarna`**: The Met Museum (`454357`, `2002.504`, ca. 1605) + LACMA (`33525`, `HTTP 200`)
- **`sharabha`**: Wisdom Library — `Sharabha` (`HTTP 200`) + Wikisource — *Sushruta Samhita* Vol. 1 (`HTTP 200`)
- **`phra-mae-thorani`**: The Siam Society — *Journal of the Siam Society* Vol. 97 (`HTTP 200`)

## 2. 검증 결과 및 옵션 C 누적 총계
- `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 6, stale cleaned: 0, search-body: unchanged, index: updated, v=12fa0589b714)`
- `node scripts/scripts-versions.mjs` · `npm.cmd run check`: 전원 `PASS` (`270 entries, 28 unified tags, media dims, filters, settings, backup, native`)
- 공개 `wiki_only`: **`140 → 0`편** (**100% 해소!**)
- 배치별 진행: Batch 0 (초기 확정 팩트/메타 9건 수정) + 1차 동아시아·동남아(10) + 2A/2B `JAPAN`(19) + 3A/3B `INDIA`(18) + 4차 `GREECE`(13) + 5차 `NORDIC`(12) + 6차 `AFRICA`(16) + 7차 `EUROPE`(18) + 8차 `MIDDLE EAST`(19) + 9차 `AMERICAS`·`OCEANIA`(15) + 최종 `ASIA` 보류 해소(6)
- 커밋 상태: 미커밋(`7010025` 위 누적 작업분, 사용자 승인 후 커밋·푸시 대기)


---

# SUMMARY (추가) — `PROMPTS.md` / `PROMPTS_REF.md` `v58.0` 개정 및 `v57.0` 백업

- **일시**: 2026-12-26
- **목표**: 520장 수동 생성본 실측 시각 검수(`103`개 `_1` 개요 + `18`개×`5`장=`90`장 컨택트 시트)에서 확인된 `5/5`·`4/5` 구조 결함을 기반으로 `v57.0` 백업 후 `v58.0` 패치 적용.
- **백업**: `docs/backups/v57.0/` (`PROMPTS.md`, `PROMPTS_REF.md` SHA-256 원본 일치 검증 완료).
  - `PROMPTS.md`: `C959266251C34317FFD6A7AAD07B7C13BEF5A96C2F3E6027CB166ED581F...`
  - `PROMPTS_REF.md`: `AFD3759E955DE1292CC040D97631183B8AF0F4BF2CD9CF526C623028CF3...`
- **변경**:
  - `docs/PROMPTS.md` (`165줄` 유지, `+5/-5`): 버전 `v58.0` 갱신, Step 2/Step 3 포인터 및 `horizon glow`·`crisp dark shadow`·`all arms readable on both sides`·`flat round disk`·`sun disk`·`spray arc` 금지 연결.
  - `docs/PROMPTS_REF.md` (`123 → 135줄`, `+15/-2`): `1장 8대 차단 규칙`으로 확장(#5 구름 `D1-mega`·천체 인체 실루엣 보강, #6 기하 원반·공중 분사 VFX 차단, #7 실내 무접지 부유체 노출 동기화, #8 `M9+A8` 부감 야간 강제·황혼 과노출·점토 조각상 차단), `3장 B` 보강(다완·다두 비대칭 겹침, 결손 흉면 액자화 금지, 인간형 외다리 긍정형 단일 다리 잠금).
- **후속**: 사용자 요청 시 결함 `13`개 항목(`aker`, `nut`, `fujin`, `raijin`, `cherubim`, `seraphim`, `varaha`, `jiufeng`, `blemmyes`, `sciopod`, `vritra`, `peryton`, `hanuman`) + 미생성 `ophanim`의 `v58.0` 프롬프트 재작성 진행. 커밋·푸시 대기.


---

# SUMMARY (추가) — `보류` (`hold`) 상태 추가 (옵션 A)

- **일시**: 2026-12-27
- **목표**: `공개` (`ready && !hidden && !hold`) / `숨김` (`hidden && !hold`, 활성 대기열) 외에, 삭제하기 아까운 항목을 따로 빼두는 **`보류` (`hold: true` + `hidden: true` 안전장치, 선택 `holdReason`)** 상태 추가.
- **변경 파일**:
  - `scripts/scripts-build-data.mjs`: `rec.hold`·`detail.holdReason` 전달, `READY_ENTRIES`·`HIDDEN_ENTRIES`·`HOLD_ENTRIES` 3갈래 분리, `filterEntries({ hiddenMode: 'hold' })` 추가.
  - `dist/app.js`: `HOLD_ENTRIES` import, `isNonPublicEntry`/`getEntryVisibilityGroup`/`getNonPublicBadgeLabel`/`getSourcePoolForStatus`/`getHiddenModeForStatus`/`isDevOnlyStatus` 헬퍼 추가. 일반 유저 비노출 유지, `devMode`에 **`보류 (N)`** 필터 칩·카드/행 배지(`보류`)·랜덤 필터·개발자 모드 안내/토스트 반영, `setDevMode(false)` 정리 로직 포함.
  - `scripts/scripts-stats.mjs`: `Hold: N` 집계 및 케이스 유형·권역·문단 길이·고아 항목 행에 `hold` 열 추가.
  - `tests/test.mjs`: `READY + HIDDEN + HOLD === ENTRIES` 배타 분할, `hold → hidden: true` 안전장치, `hiddenMode: 'hold'` 검증 추가.
  - `dist/entries.js` · `dist/index.html`: `build-data` 및 `version-assets` 재생성.
- **검증 결과**:
  - `node scripts/scripts-build-data.mjs --clean`: `450 entries (details written: 0, stale cleaned: 0, search-body: unchanged, index: updated, v=12fa0589b714)`
  - `node scripts/scripts-versions.mjs` · `npm.cmd run check`: 전량 `PASS` (`test`, `test-backup`, `test-native`)
  - `node scripts/scripts-stats.mjs`: `Total: 450 | Visible: 270 | Hidden: 180 | Hold: 0 | ready=false: 0`
  - 메모리 스모크 테스트(`hold: true` 임시 토글): `hold_in_visible: false`, `hold_in_only: false`, `hold_in_hold: true`, `hold_in_all: true` (`PASS_HOLD_SMOKE`)
- **후속**: 보류로 넘길 ID 목록 지정 시 각 `data/entries/<id>.json`에 `hidden: true`, `hold: true` (+ 선택 `holdReason`) 반영 후 `npm.cmd run build-data` → `npm.cmd run check`.

## 2026-12-27 — `heqet`·`mafdet`·`wepwawet` 수인형 텍스트 정합성 보강
- **목표**: `red/` 수인형 이미지와 `[레드]`·`[블루]` 본문·요약 간 불일치 해소 (`wepwawet` 직립 수인형↔"네 발" 불일치 수정, `mafdet`·`heqet` 설명 보강).
- **변경**:
  - `data/entries/heqet.json`: `summary`에 `또는 개구리 머리 여인` 명시.
  - `data/entries/mafdet.json`: `[블루]` `개요`에 초기 동물 단독형과 함께 고대 이집트 도상의 고양잇과 머리 여인·여인 머리 짐승형 표현 병기 (Wilkinson, *The Complete Gods and Goddesses of Ancient Egypt*, p. 196 기준).
  - `data/entries/wepwawet.json`: `[레드]`를 실제 이미지(`아마포 + 나무 지팡이 + 회색 늑대 머리 수인 + 모래 위 맨발 자국`)에 맞게 수정, `[블루]` `개요`에 아시우트·아비도스 부조 등의 직립 수인형 도상 병기.
  - `dist/` 데이터 재생성 (`scripts-build-data.mjs --clean`, `v=f6ca8352f93a`) 및 `scripts-versions.mjs` 갱신.
- **검증**: `npm.cmd run check` 전체 `PASS` (3개 테스트 스위트 통과).
- **후속**: 기존 미커밋 작업(`v58.0`, `보류` 기능)과 함께 커밋·푸시 여부 결정 필요.

## 2026-12-27 — 상세페이지 전환 애니메이션 개선 (옵션 B)
- **목표**: 모바일에서 `feTurbulence` SVG 노이즈 + `25ms` 급상승(`opacity: 1`) + `void ov.offsetWidth` 강제 리플로우로 인해 깜빡이며 끊기던 상세페이지 전환을 부드럽게 개선하고 터치 스와이프 손가락 추종 추가.
- **변경**:
  - `dist/style.css`:
    - `#vhs-overlay`: `feTurbulence` 및 `steps(1, end)` 제거, 순수 CSS 스캔라인 + 부드러운 `cubic-bezier(0.22, 1, 0.36, 1)` 커브로 교체. 피크 투명도 대폭 완화(`0.34`, `@media (pointer: coarse)` 모바일 `0.22`).
    - `.entry-detail-page`: `overflow-x: clip`, `> article`에 `touch-action: pan-y pinch-zoom` 추가, 방향성 진입 애니메이션(`.is-enter-next` / `.is-enter-prev` / `.is-enter-open`, 200~220ms) 및 스와이프 드래그·복귀 상태(`.is-swipe-dragging` / `.is-swipe-settle`) 추가.
  - `dist/app.js`:
    - `triggerVhsTransition()`: `void ov.offsetWidth` 강제 리플로우 제거 → `requestAnimationFrame`으로 재시작.
    - `openEntry()` / `renderDetailView()` / `drawNextRandomEntry()` / `stepPrevRandomEntry()` / `nav-entry` / `navigateEntryRelative()`: 방향성 진입 클래스(`open`/`next`/`prev`) 연결 및 260ms 후 자동 제거(`document.hidden` 및 `shouldAnimate()` 가드 포함). 랜덤 이동 시 `blue` 모드에서 VHS 오버레이가 뜨던 불필요한 호출도 `settings.pillMode === 'red'`로 정리.
    - `touchstart` / `touchmove` / `touchend` / `touchcancel`: 가로/세로 축 잠금(`swipeAxis`) 기반 실시간 `translate3d`+`opacity` 드래그 추종, 경계 러버밴드(`24px`), 임계치 미달/경계 시 부드러운 탄성 복귀.
  - `dist/index.html`: `scripts/scripts-versions.mjs`로 자산 버전 해시 갱신.
- **검증**: `node --check` 전 파일 통과, `npm.cmd run check` 테스트 3종 `PASS` (`356 entries`), CSS 중괄호 밸런스(`810/810`) 및 `#vhs-overlay` 내 `feTurbulence`·`void ov.offsetWidth` 제거 확인.
- **참고/후속**: 정적 `.red-hero-wrap` 그레인(`style.css:3853`)에는 `feTurbulence(numOctaves=3)` + `mix-blend-mode: overlay`가 남아 있음(실기기 스와이프 중 미세 버벅임이 느껴지면 후속 경량화 대상). 실제 모바일 실기기 체감 확인 및 커밋·푸시 대기.

## 2026-12-27 — VHS 전환 노이즈 복구 + RED 테이프 스냅 튜닝 (옵션 1)
- **목표**: 직전 옵션 B의 과보정으로 노이즈가 사라지고 슬라이드쇼처럼 변한 문제를 해결하면서, 런타임 `feTurbulence` 없이 모바일 60fps VHS 질감을 복구.
- **변경**:
  - `dist/style.css`:
    - `#vhs-overlay::before`: 사전 생성한 `256×96` 8색 정적 아날로그 스노우 PNG 타일(`6,003` bytes, 인라인 data URL) + 스캔라인 + `steps(3, end)` 미세 수평 지터(`±6px`) 결합.
    - `#vhs-overlay`: `210ms`, 피크 투명도 PC `0.66` / 모바일(`pointer: coarse`) `0.56` + 붉은/청록 색수차 트래킹 바 복구.
    - `html[data-pill="red"]`: 진입 슬라이드를 `±6px`(열기 `y: 5px`), `150ms` 짧은 테이프 락 스냅으로 축소. (`blue` 모드는 기존 `±18px`, `220ms` 유지, 터치 스와이프 손가락 추종도 그대로 유지.)
  - `dist/index.html`: `scripts/scripts-versions.mjs`로 자산 버전 해시 갱신.
- **검증**: `style.css` 중괄호 밸런스(`828/828`), `npm.cmd run check` 테스트 3종 전부 `PASS` (`354 entries`).
- **후속**: 모바일 실기기에서 피크 강도(`0.56` / PC `0.66`) 체감 확인 후 필요 시 미세 조정 및 커밋·푸시 대기.

## 2026-12-27 — 상세페이지 레드/블루 스크롤 위치 분리 저장 (옵션 A)
- **목표**: 상세페이지에서 `red`↔`blue` 전환 시 `window.scrollY` 하나를 공유해 반대 모드 스크롤 위치까지 바뀌어 버리던 불편 해소.
- **변경**:
  - `dist/app.js`: `detailPillScroll = { entryId: null, red: 0, blue: 0 }` 추가.
    - `switchPill(mode)`: 상세페이지(`app.activeEntryId`)에선 떠나기 전 모드의 `scrollY`를 저장하고, 진입할 모드의 저장된 `scrollY`로 `render(restoreY)` 호출. (목록 `anchor` 복원 로직은 그대로 유지.)
    - `openEntry()`(다른 항목 전환 시) 및 `closeEntryPage()`(목록 복귀 시)에서 `detailPillScroll` 초기화.
  - `dist/index.html`: `scripts/scripts-versions.mjs`로 자산 버전 해시 갱신.
- **검증**: `node --check` 및 `npm.cmd run check` 테스트 3종 전부 `PASS` (`354 entries`).
- **후속**: 커밋·푸시는 사용자 요청 시 진행.
