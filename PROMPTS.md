# ARCHIVE 0 — 이미지 규격 및 생성 프롬프트 가이드

블루 모드 고전 삽화(또는 원전 묘사)와 레드 모드 스토리를 바탕으로, **영화 스틸·다큐·화보처럼 보이지 않으면서도 피사체와 현장 디테일이 또렷하게 읽히는 아날로그 호러 / 파운드 풋티지 채증 사진**을 일관되게 생성하고 후처리·변환하기 위한 정본 가이드입니다.

> 앱 기획, 서사 작성 규칙, 데이터 스키마는 [HANDOFF.md](HANDOFF.md)에서, 작업 순서와 검증 명령 실행 조건은 [AGENTS.md](AGENTS.md)에서 관리합니다.

---

## 핵심 원칙: 왜 3단계로 역할을 분리하는가

이미지 생성 모델은 기본적으로 고해상도·균형 구도·영화적 조명·선명한 피사체 분리를 선호합니다. 프롬프트에 `NO 4K`, `NO cinematic horror movie still` 같은 부정문을 길게 넣고 극단적 저화질 열화까지 생성기에 한꺼번에 맡기면 다음 부작용이 발생합니다.

1. **부정문 역효과**: `NO cinematic / NO 4K / NO studio`가 오히려 영화 호러 스틸 토큰을 활성화합니다.
2. **가짜 필터화 또는 과열화**: 생성기에 극단적 저화질을 강하게 요구하면 가짜 모자이크가 생기거나, 반대로 후처리에서 과도하게 축소·압축하면 피사체까지 뭉개져 현장감이 떨어집니다.
3. **히어로 프레이밍**: 해부학 특징을 전부 완벽한 조명으로 길게 요구하면 모델이 가장 멋지게 보이는 각도와 림라이트로 배치합니다.

이를 막기 위해 **① 1단계(현장 채증 중심 묘사 추출) → ② 2단계(부정문 없는 '못 찍은 아마추어 현장 스냅' 생성, 80~120단어) → ③ 3단계(AI 매끈함만 걷어내는 절제된 물리 광학 후처리)**로 역할을 분리합니다.

---

## 이미지 시각 방향 및 해상도 규격

### 레드 모드 (`resources/raw/red/<id>.png`)
- **시각 방향**: "공포 영화의 한 장면"이나 "형태를 알아볼 수 없는 극단적 240p 뭉개짐"이 아니라, **2000년대 보급형 디지털카메라·캠코더·CCTV로 미적 연출 없이 급히 찍힌 현실적이고 서늘한 현장 채증 사진**을 목표로 합니다. 비개체(`phenomenon`·`site`·`artifact`·`remnant`) 항목에는 인격체·괴물 형상을 넣지 않습니다.
- **핵심 구도·고증 원칙**:
  - **모호함·식별성 균형 (`Subtle Ambiguity`) & 기이함 보존 (`Uncanny Anatomy`)**: 한눈에 완벽한 괴물 화보로 읽히면 실패이고, 너무 뭉개져서 무엇이 찍혔는지 안 보여도 실패입니다. `개체(entity)`의 핵심 해부학 기이함(1~2개)과 전승 체급(`S1~S4`)은 평범한 야생동물로 순화하지 않고 또렷이 식별되게 두되(`D1·D2`는 전신 단위), **피사체 일부(20~35%)만 어둠·안개·장애물·미세한 초점 이탈에 자연스럽게 걸치게** 처리합니다. `거대한/작은` 추상어 대신 현장 구조물 대비 크기 비율과 눈높이로 전승 체급을 고정합니다.
  - **일상적·무미건조한 배경 (`Mundane Background`)**: 호러 영화 세트장처럼 완벽하게 세팅된 폐허나 극적인 청색/주황색 보색 대비를 피하고, 낡은 주차선·젖은 잡초·밋밋한 콘크리트 벽·탁한 형광등·플라스틱 양동이·잡동사니처럼 **지루하고 현실적인 공간**을 배경으로 둡니다.
  - **문화권·민속 기반 인종 고증**: 인격체·인면·반인반수 개체는 원전 지역·문화권의 인종·피부 톤·모발 특징을 영문으로 명시하며, 백인 기본값 단독 `pale woman` 직역을 금지합니다(`with ashen / bloodless / pallid [skin tone]` 결합).
  - **동작 강도 (`M1~M3`, 스토리 우선) & 피사체·촬영자 비협응 원칙 (`Uncoordinated Subject & Camera`)**: 엔티티는 스토리대로 얼마든지 역동적으로 자기 행동(`M1~M3`)을 수행하되, 촬영자와 서로 합을 맞추지 않습니다(카메라가 멋진 포즈를 기다리거나 따라가지 않고 각자 따로 움직여 우연히 포착).
  - **카메라·조명·구도·전경·거리 선택 (스토리 우선, 중복 검수)**: `카메라·매체(C1~C7)` · `조명·시간대(L1~L4)` · `구도(A~E)` · `전경(F1~F3)` · `거리(D1~D4)` · `방향(O1~O4)`의 비율은 고정 순환 의무가 아닌 **참고 지표**입니다. 본문 스토리에 촬영 장비 언급이 없더라도 장소·상황·화자에 가장 자연스러운 카메라 매체(`C1~C7`)와 조명·시간대(`L1~L4`, 무플래시 환경광 우선 권장)를 명시해 선택하되, 최근 생성 이미지들과 비교해 동일한 카메라·직광 플래시 톤이나 배경 클리셰가 지나치게 겹치지 않는지 검수합니다. 근접샷(`D3`·`D4`)은 직접 습격·상호작용 스토리에만 조건부 사용합니다.
- **원본 규격**: **`4:3` 비율** 기준 (표준 출력 **`1200×900`** 또는 **`1200×896`**, 실제 PNG 포맷 권장).
- **텍스트·워터마크 배제**: 화면 구석의 날짜·시간·타임스탬프·생성기 ✦ 별 마크가 남지 않도록 주의합니다.

### 블루 모드 (`resources/raw/blue/<id>.(png|jpg|jpeg|webp)`)
- **수집 기준**: 레드 이미지보다 먼저 위키미디어 공용(PD·CC)에서 당사자를 대표하는 검증된 고전 판화·회화·유물 도판을 수집합니다.
- **원본 규격**: 인위적으로 크롭하지 않고 **원본 비율 그대로** 저장합니다. 확인된 당사자 고전 도판이 없으면 임의 대체 이미지로 채우지 않고 `blue.image: null` + `blue.missingReason`으로 처리합니다.

### WebP 변환 및 썸네일 자동 생성 (`scripts-media.mjs`)
- [`scripts-media.mjs`](scripts-media.mjs)는 원본 비율을 유지한 채(`Image.thumbnail`) 아래 최대 해상도 이내로 WebP를 생성하고 `dist/plate-dims.js`를 갱신합니다.
  - **레드 본문**: 최대 `960×1440` (`1200×896` 입력 시 `960×717`, `1200×900` 입력 시 `960×720`)
  - **블루 본문**: 최대 `1200×1200` (원본 비율 유지)
  - **썸네일(`dist/media/thumbs/`)**: 최대 `480×640` (`1200×896` 입력 시 `480×358`, `1200×900` 입력 시 `480×360`)
- 원본 이미지를 추가·교체·삭제한 뒤에만 [AGENTS.md](AGENTS.md)의 미디어 검증 절차를 실행합니다(`npm run media`는 `--clean` 옵션으로 `resources/raw/`에 없는 WebP를 삭제하므로 주의).

---

## 1단계: 관측 유형별 '현장 채증' 묘사 텍스트 추출

**① 블루 페이지의 고전 삽화**(있는 경우), **② 블루 페이지 개요·전승 속 외형 묘사**, **③ 레드 페이지 스토리**를 **함께** 입력해 이미지 생성 없이 현실 물질·기상·지질·생체 변이 기반의 짧은 텍스트(**2문장 이내**)만 먼저 추출합니다.

> **핵심 요령**: 1단계에서 해부학을 과도하게 설명할수록 2단계에서 괴수 화보가 됩니다. **가장 기이한 해부학 특징 1~2개 + 현장 구조물 대비 체급 + 촬영자와 무관한 어색한 동작**만 남기고 나머지는 생략합니다.

항목의 **관측 유형**(`개체`, `현상`, `장소`, `유물`, `잔해`)에 맞는 1단계 프롬프트를 선택해 사용합니다.

### ① 개체 (Entity)
괴이·요괴·괴수 및 골렘·인형처럼 자율적으로 움직이는 물리적 개체로 직접 조우·목격되는 항목에 사용합니다.

```text
첨부한 고전 삽화의 형태와 아래 [전승 속 외형 묘사]를 결합해, 이 존재가 현실의 칙칙하고 일상적인 현장에서 우연히 찍힌 아마추어 채증 사진에 포착된다면 어떤 모습일지 2문장으로만 묘사해 줘.
1. 야생동물로 순화하지 말되, 해부학 설명을 길게 늘이지 말고 원전 고유의 기괴한 특징 1~2개만 짚어 줘.
2. '거대한/작은' 대신 현장 구조물(가로등·문틀·SUV·나무 꼭대기·보도블록 등)과의 크기 비교를 문장 맨 앞에 먼저 써 줘.
3. 인격체·인면·반인반수라면 문화권 인종·피부 톤·모발을 영문으로 명시해 줘(단독 pale woman 금지, with ashen/bloodless/pallid [skin tone] 결합).
4. 피사체의 20~35%가 어둠·안개·장애물·미세한 초점 이탈에 자연스럽게 걸치도록 묘사하고, D1·D2에서는 피부·털·비늘 질감과 얼굴 이목구비·손발가락 등 근접 부위, silhouette/figure 같은 평면 추상어를 빼 줘.
5. 영화적 포즈 대신 촬영자와 무관하게 움직이다 어색하게 잘리거나 포착된 1프레임으로 묘사해 줘. 이미지는 생성하지 말고 텍스트만 출력해 줘.

[전승 속 외형 묘사]
(블루 페이지 개요·전승에서 외형·신체 특징·크기 발췌)

[레드 스토리]
(레드 페이지 스토리)
```

### ② 현상 (Phenomenon)
플라잉 더치맨, 백귀야행, 와일드 헌트, 우로보로스처럼 특정 장소에 묶이지 않고 벌어지는 초자연 현상·행렬·징조·기상 이변 항목에 사용합니다.

```text
첨부한 고전 삽화와 아래 [전승 속 현상 묘사]를 결합해, 현대의 보급형 현장 카메라나 기상 관측 장비에 비정상적인 자연·대기·광학 이상으로 우연히 찍힌 장면을 2문장으로 묘사해 줘. 사람·괴물 형상이나 인위적인 발광선 대신 실제 대기 산란, 과노출 번짐, 구름 틈 왜곡, 지형과 그림자 이상 위주로 써 줘. 이미지는 생성하지 말고 텍스트만 출력해 줘.

[전승 속 현상 묘사]
(블루 페이지 개요·전승에서 현상·징조 발췌)

[레드 스토리]
(레드 페이지 스토리)
```

### ③ 장소 · 잔해 (Site / Remnant)
아발론·크노소스 미궁·두아트 같은 **장소(`site`)**와 이미르·바벨탑·아틀란티스·살생석처럼 전승에 파괴·사망·붕괴가 못박힌 **잔해(`remnant`)** 항목에 사용합니다.

```text
첨부한 고전 삽화와 아래 [전승 속 공간·잔해 묘사]를 결합해, 현대의 지질 탐사·발굴·현장 채증 스냅사진에 기이한 지형이나 거대한 사후 잔해·붕괴 유구로 찍힌 장면을 2문장으로 묘사해 줘. 완성된 몬스터 대신 지층·흙·얼음·수중·어둠 속 실제 물리 질감과 주변 구조물 대비 규모만 짚어 줘. 이미지는 생성하지 말고 텍스트만 출력해 줘.

[전승 속 공간·잔해 묘사]
(블루 페이지 개요·전승에서 장소·지형·파괴·잔해 발췌)

[레드 스토리]
(레드 페이지 스토리)
```

### ④ 유물 (Artifact)
판도라의 상자, 엑스칼리버, 요도 무라마사, 솔로몬의 반지처럼 물리적 사물·무기·부적·용기 자체가 사건의 매개가 되는 항목에 사용합니다.

```text
첨부한 고전 삽화와 아래 [전승 속 유물 묘사]를 결합해, 현대의 보관고·발굴 현장·압수 증거물 스냅사진에 찍힌 실제 고고학 유물이나 미회수 이상 사물로 2문장만 묘사해 줘. 마법 빛 대신 부식된 금속·석재·응고된 침전물·파손된 봉인과 밋밋한 현장 배치만 써 줘. 이미지는 생성하지 말고 텍스트만 출력해 줘.

[전승 속 유물 묘사]
(블루 페이지 개요·전승에서 재질·형태·봉인 발췌)

[레드 스토리]
(레드 페이지 스토리)
```

### 1단계 작성 체크포인트
- **거리별 묘사 해상도 상한선 (`Detail Ceiling by Distance`)**:
  - `D1 (원거리)`: 전신 자세, 머리·사지 큰 비율, 옷자락/털 덩어리, 구조물 대비 크기만 묘사(얼굴 이목구비·손발가락·피부 결·창문 내부 인물 등 근접 부위 금지).
  - `D2 (원경~중거리)`: 전신 동작, 사지·관절 큰 구조, 지면 접촉 그림자까지만 허용(`skin/fur/scale texture` 질감어, `knuckles`/`forearms`/`facial details`/`eyes`/`inside window` 근접 명사, `mid-distance`/`middle ground` 표기 금지). *(백택의 옆구리 눈·외눈박이처럼 원전 핵심 해부학 자체가 '눈'인 예외 항목은 큰 형태 위주로 두거나 `D3`로 처리.)*
  - `D3·D4 (근거리·초근접)`: 직접 습격·접촉 스토리에 한해 세부 질감과 근접 부위 묘사 허용.
- **고증·체급·추상어 회피**: ① 인격체·반인반수는 문화권 인종·피부 톤·모발을 영문 명시하고 단독 `pale woman` 직역 금지. ② 현장 구조물 대비 체급을 동물 유사 묘사보다 앞세워 선언(`Scale Anchor before animal noun`). ③ `silhouette`, `jagged`, `figure` 같은 평면 추상어와 판타지 용어(`드래곤`, `몬스터`, `마법 빛`, 자체 발광 눈 — ※ 광원·IR 반사로 생기는 자연 안광 `eyeshine`은 허용)를 피하고 뒷모습(`O4`)에서도 머리·관절·다리 등 큰 해부학 구조를 유지.
- **비개체·1인칭 시점**: 비개체(`현상·장소·유물·잔해`)에 인격체·괴물·발광 VFX를 넣지 않으며, 3인칭 영화 스틸컷 인물 포즈를 배제합니다.

---

## 2단계: '못 찍은 아마추어 현장 스냅' 생성 (`4:3`)

2단계에서는 생성기에 극단적 저화질이나 강한 블러를 강요하지 않고, **구도·노출·조명이 미학적으로 밋밋하고 어설픈 현실 현장 스냅사진(`4:3` · `1200×900` 또는 `1200×896`)**을 뽑는 데 집중합니다.

### 핵심 프롬프트 작성 규칙

1. **부정문(`NO ...`) 전면 금지**: `NO 4K`, `NO cinematic`, `NO studio`, `NO sharp` 같은 부정문을 쓰지 않습니다. 대신 아래 **긍정 비미학 토큰**으로만 톤을 잡습니다. (`L1~L3`의 `camera flash off`는 부정 명령이 아닌 카메라 상태 표기이므로 유지합니다.)
2. **프롬프트 길이 상한 `80~120단어`**: 장문 프롬프트는 모델이 문장을 해석하다 시네마틱 스틸로 보정하는 원인이 됩니다. 핵심 명사구만 짧게 압축합니다.
3. **3단 압축 어순**:
   - **① 오프닝 (20~30단어)**: 매체(`C1~C7`) + 조명(`L1~L4`) + 화각·거리(`D1~D4`) + 절제된 비미학 요소(`mundane amateur snapshot`, `awkward off-level framing`, `slightly soft consumer lens focus`, `flat unedited exposure`).
   - **② 본문 (45~65단어)**: `D1·D2`는 빈 하단 지면·지루한 일상 배경·비발광 개입 기준물을 먼저 선언한 뒤, 상단~측면 원경의 작고 자연스럽게 걸친 피사체(체급·핵심 기이함 1~2개·문화권 인종·비협응 동작 `M1~M3`·방향 `O1~O4`·전경 `F1~F3`).
   - **③ 클로징 (15~25단어)**: 자연스러운 암부·접지 그림자·현실 색감(`partially shadowed by gloom and mist`, `grounded contact shadow`, `flat muted real-world colors`, `unedited raw field photo`).

### 긍정 비미학 토큰 표 (`NO ...` 대체용)

| 기존 부정문 (사용 금지) | 긍정 비미학 토큰 (대체 사용) |
| :--- | :--- |
| `NO 4K sharpness`, `NO DSLR` | `slightly soft consumer digicam lens`, `ordinary point-and-shoot sensor` |
| `NO cinematic lighting / HDR` | `flat ordinary exposure`, `dull overcast lighting`, `unflattering everyday lighting` |
| `NO studio fill light` | `harsh direct on-camera flash` (`L4`) / `dingy existing practical light only` (`L3`) / `flat overcast daylight` (`L1`) |
| `NO composed photograph / hero pose` | `accidental awkwardly framed snapshot`, `clumsy off-center framing`, `caught mid-step` |
| `NO teal-and-orange color grading` | `slightly greenish fluorescent tint`, `muted natural gray-brown colors`, `plain unedited white balance` |
| `NO flat black cutout` | `subtle ambient surface sheen`, `grounded contact shadow on wet ground` |

### 선택 코드표 (스토리 우선, 중복 방지)

#### 카메라·매체 (`C1~C7`)

| 코드 | 매체 | 적합 상황 | 핵심 영문 토큰 (짧게 1줄만 삽입) |
| :--- | :--- | :--- | :--- |
| **C1** | 구형 디카 / 야간 폰 | 보행·산행·골목·실내 | `2006 handheld compact digicam snapshot, slightly soft focus, mild hand shake, plain unedited white balance` |
| **C2** | 구형 캠코더 / 일회용 필름 | 유품·과거 탐사·숲길·사원 | `paused MiniDV camcorder frame` 또는 `disposable 35mm film snapshot, muted natural colors, slightly soft plastic lens` |
| **C3** | 바디캠 / 헬멧캠 | 구조대·동굴·폐광·수색 | `chest-mounted rugged bodycam still, slight wide-angle distortion, subtle walking motion` |
| **C4** | 차량 블랙박스 | 도로·임도·교량 한정 | `dashboard-mounted car dashcam still through rain-streaked windshield, muted flat colors` |
| **C5** | 고정형 방범 CCTV | 골목·복도·항만·야적장 | `high-mounted static security CCTV still, muted desaturated color, subtle corner vignette, slight barrel distortion` |
| **C6** | 무인 야간 적외선 트레일캠 | 숲 빈터·습지·강가·묘지 | `static tree-mounted unmanned IR trail camera photo, monochrome grey-brown IR tone, bright foreground grass, dark background` |
| **C7** | 드론 / 수중 ROV / 산업 열화상 | 해상·고산·심해·온도 대비 한정 | `utility survey drone still` / `murky underwater ROV still` / `industrial thermal camera still with muted indigo-to-amber heat gradients` |

#### 조명·시간대 (`L1~L4` — `L1~L3` 무플래시 우선 권장)

| 코드 | 조명·시간대 | 핵심 영문 토큰 |
| :--- | :--- | :--- |
| **L1** | 흐린 주간·폭우·안개 (무플래시) | `camera flash off, flat washed-out overcast daylight, rain mist, dull natural contrast` |
| **L2** | 새벽·황혼 박명 (무플래시) | `camera flash off, dim blue-hour twilight, fading gray sky light only, naturally underexposed` |
| **L3** | 기존 현장 인공광 (무플래시) | `camera flash off, dingy existing practical light only (bare ceiling bulb / distant sodium lamp / greenish fluorescent), dark shadows` |
| **L4** | 직광 플래시 / 손전등 (폐쇄 공간·돌발 조우 한정) | `harsh direct on-camera flash in darkness, bright foreground, abrupt dark falloff behind` |

#### 거리 (`D1~D4`) · 구도 (`A~E`) · 전경 (`F1~F3`)

- **거리 (`D1~D4`, 일반 목격은 `D1·D2` 중심, `D3·D4`는 직접 습격·접촉 한정)**:
  - **D1 원거리 (`far`, 신장 8~12%)**: `24mm wide establishing snapshot, vast mundane empty terrain filling lower two-thirds, distant receding trees/boulders/poles/fences, small creature far back near horizon`
  - **D2 원경~중거리 (`wide-mid`, 신장 18~25%)**: `24mm wide pulled-back snapshot, vast empty wet road/floor/mud filling lower half, ordinary non-luminous intervening obstacles (boulders, bushes, logs, poles, parked cars, buckets), small off-center full-body creature far back` *(※ 조명이 없는 야생·빙하·숲 배경에는 `streetlights` 등 발광 개입물을 기재하지 않으며, `mid-distance`·`middle ground`·`skin/fur/scale texture`를 생략한다.)*
  - **D3 근거리 대치 (`near`, 35~50% · 직접 습격/접촉 한정)**: `rushed tilted close-range handheld snapshot, clumsy partial framing, subtle handheld motion blur`
  - **D4 초근접 덮침 (`imminent`, 50~70% · 렌즈 충돌 찰나 한정)**: `chaotic dutch-tilt accidental shutter click during lunge, motion blur, subject clipped by frame edge` *(※ `L4` 선택 시 `harsh flash glare` 추가)*
- **구도 (`A~E`)**: `A 좌측 1/3` / `B 중앙 소실점` / `C 상단 로우앵글` / `D 하단 하이앵글` / `E 우측 1/3`
- **전경 (`F1~F3`)**: `F1 개방 시야` / `F2 모서리 5~10% 미세 스침(풀잎·난간·벽 모서리)` / `F3 18~28% 은폐 훔쳐보기(나무 줄기·문틀·A필러, 1인칭 현장 목격 한정·촬영자 손/신체 제외)`
  - *`F3 + D1·D2` 거리 분리 보강*: 전경 가림막과 원경 피사체 사이에 넓은 빈 지면(`long empty foreground terrain between dark foreground trunk/pillar and distant subject`)을 명시한다.

#### 동작 강도 (`M1~M3`) · 방향 (`O1~O4`) · 체급 (`S1~S4`)

- **동작 (`M1~M3`, 스토리 우선)**: `M1 정지·잠복(stillness in underexposed gloom)` / `M2 무심한 이동·몰두(awkwardly paused mid-motion, uncomposed)` / `M3 급박한 질주·도약·이륙(fixed or unsteady camera not tracking, creature moving partially out of frame with natural motion blur)`
- **방향 (`O1~O4`, `unaware of observer` 우선)**: `O1 불시 앞모습` / `O2 옆모습 횡단` / `O3 고개 숙임·몰두` / `O4 뒷모습·멀어짐`
- **체급 (`S1~S4`, 기준물 선행 배치)**: `S1 초대형(나무 꼭대기·전봇대·선박 압도)` / `S2 대형(SUV 지붕·문틀 가득·2차선 도로 폭)` / `S3 인간급(문틀·성인 키)` / `S4 소형(자동차 타이어·계단 한 단보다 작음, 서 있는 성인 눈높이 하향)`

### 2단계 영문 프롬프트 조립 템플릿 (`80~120단어`)

```text
[C1~C7 매체 토큰], [L1~L4 조명 토큰], [D1~D4 화각·거리 토큰], awkward off-level framing, slightly soft consumer lens focus.
[D1·D2일 때: Vast mundane empty floor/road/terrain filling lower half with ordinary receding non-luminous landmarks (boulders/trees/poles/mud/clutter)]. [F2·F3 전경 토큰(선택)].
[구도 A~E 위치] [체급 S1~S4 비교 기준물 선행 + 핵심 기이함 1~2개 + 문화권 인종(해당 시)], [M1~M3 동작 + O1~O4 방향], partially shadowed by gloom, mist, or obstacles.
Subtle ambient surface sheen, grounded contact shadow, flat muted real-world colors, unedited raw amateur field photo.
```

> **주의**:
> - `standing` / `sitting` / `posing` 동사는 `M2·M3`에서 쓰지 않고 `lumbering`, `hunched`, `banking`, `gliding`, `crossing` 같은 진행형 동사로 대체합니다.
> - `lens halation`은 실제 가로등·전조등·전구가 화면에 있는 컷에서만 포함하고, 광원 없는 야외·빙하·동굴·유적 컷에서는 생략해 가짜 스포트라이트 생성을 방지합니다.
> - 자체 발광 마법/네온 눈·오라는 배제하되, 야간 전조등·손전등·IR 노출에 반사되는 자연스러운 물리 안광(`subtle light-reflected eyeshine`)은 허용합니다.

---

## 3단계: 절제된 물리 광학 후처리 (AI 매끈함만 제거)

3단계의 목적은 이미지를 망가뜨리는 것이 아니라, **AI 생성 이미지 특유의 과도한 픽셀 선명도와 디지털 광택만 살짝 걷어내어 실제 현장 사진으로 안착시키는 것**입니다.

### 식별성 보존 하한선 (`Readability Floor` — 과열화 금지)
- **다운샘플링 하한**: 가로 폭 **`640px` 미만으로 줄이지 않습니다** (`360~480px` 축소는 `1200×900` 확대 시 지나치게 뭉개짐).
- **JPEG 압축 하한**: Quality **`55` 미만으로 낮추지 않으며, 1회만 적용**합니다 (2회 반복 압축 금지).
- **블러·노이즈 상한**: 피사체 윤곽과 주요 해부학(날개·발톱·이마 각인 등)이 뭉개지지 않도록 가우시안 블러 `0.5px` 이하, 모션 블러 `2px` 이하, 노이즈 `std 4.5` 이하로 제한합니다.
- **선택 적용**: 2단계 원본 자체가 이미 충분히 자연스러운 아마추어 사진 질감이라면, `4:3` 크롭·`1200×900` 리사이즈와 아주 약한 JPEG 1회(`Quality 72~78`)·미세 그레인만 적용합니다.

### 매체별 절제 후처리 프리셋 표

| 프리셋 | 대상 매체 | 다운샘플링 → 업스케일 (`1200×900`) | JPEG 압축 (1회) | 광학·색감 후처리 (절제 수치) |
| :--- | :--- | :--- | :--- | :--- |
| **P1. 구형 디카/폰** | `C1` | `840×630` 축소 후 쌍선형 확대 | Quality `72` | 미세 블러(`0.3px`) + 약한 크로마 노이즈(`std 2.0~2.5`) + 미세 WB 편차(`±2%`) |
| **P2. 캠코더/필름** | `C2` | `760×570` 축소 후 확대 | Quality `68` | 미세 색수차(`1px`, 50% 블렌드) + 약한 암부 리프트(`6~10`) + 자연 휘도 그레인(`std 3.5~4.0`) |
| **P3. 바디캠/블랙박스** | `C3`, `C4` | `720×540` 축소 후 확대 | Quality `62` | 약한 방향 블러(`1.5~2px`) + 가벼운 암부 클리핑(하위 3%) + 약한 노이즈(`std 2.5`) |
| **P4. 고정 CCTV/IR** | `C5`, `C6` | `640×480` 축소 후 확대 | Quality `58` | 부드러운 비네팅(`0.25~0.35`) + 저채도/IR 톤 + 가벼운 암부 클리핑(하위 3~4%) |
| **P5. 드론/특수장비** | `C7` | `680×510` 축소 후 확대 | Quality `56` | 약한 대비 저하(`0.94`) + 미세 방향 블러(`1.5~2px`) + 약한 노이즈(`std 2.5`) |

### 후처리 실행 순서 (Python / Pillow 기준)

1. **비율·크기 정규화**: 원본에서 모서리 ✦ 마크나 자동 생성된 타임스탬프 바를 `4:3` 비율을 유지해 정리한 뒤, 매체별 중간 해상도(`640~840px` 폭)로 가볍게 다운샘플링합니다.
2. **미세 광학 보정**: 다운샘플링된 상태에서 위 표의 절제된 수치로 색수차·미세 블러·WB 편차·노이즈를 입힙니다.
3. **단일 JPEG 압축**: 메모리 버퍼에서 지정 Quality(`56~72`)로 **1회만** 인코딩·디코딩해 디지털 픽셀 결을 자연스럽게 풀어줍니다.
4. **최종 규격 출력**: `1200×900`(또는 `1200×896`) PNG로 저장(`resources/raw/red/<id>.png`)한 뒤, [AGENTS.md](AGENTS.md) 3절의 이미지 변경 검증 명령(`npm run media && npm run version-assets && npm run check`)을 실행합니다.

---

## 최종 검수 체크리스트 (재생성 기준)

생성 및 후처리 후 아래 항목 중 하나라도 걸리면 해당 원인을 고쳐 재생성하거나 후처리 강도를 낮춥니다.

- [ ] **화보·영화 스틸 탈피**: 피사체가 극적인 조명(림라이트)과 완벽한 대칭·히어로 포즈로 서 있지 않고, 촬영자와 비협응 상태(`uncoordinated subject and camera`)로 우연히 포착되었는가?
- [ ] **과열화 방지·식별성 유지**: 지나친 축소·블러·압축 때문에 피사체의 형태와 현장 질감이 뭉개지지 않았는가?
- [ ] **거리감(`D1·D2`) 실측**: 화면 하단 1/3~절반이 밋밋한 빈 지면·수면·도로 여백과 비발광 개입 기준물로 열려 있으며, `D2` 피사체 신장이 세로의 35%를 넘지 않는가?
- [ ] **고증·체급 일치**: ① 인격체·반인반수의 인종·피부 톤이 원전 문화권과 일치하는가? ② 비교 기준물 대비 전승 체급(`S1~S4`)과 기괴한 핵심 해부학이 평범한 동물로 순화되지 않았는가?
- [ ] **최근 도판 비교 & 조명 다양성**: 최근 생성 이미지들과 카메라 매체(`C1~C7`)·조명(`L1~L4`, 칠흑 밤 + 직광 플래시 쏠림 여부)·배경 클리셰가 지나치게 겹치지 않는가?
- [ ] **금지 잔여물 확인**: 촬영자 손/신체(`F3`), 카메라 본체, 모서리 ✦ 워터마크·타임스탬프, 자체 발광 네온/마법 VFX(※ 광원·IR 반사로 생기는 자연 안광 `eyeshine`은 허용), 광원 없는 야외의 가짜 스포트라이트가 없는가?
