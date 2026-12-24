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
