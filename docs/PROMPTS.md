# ARCHIVE 0 — 이미지 생성 프롬프트 코어 (`PROMPTS.md`)

> version: `v58.0` · **상시 로드용(채팅방 매 턴 첨부)** · 짝 문서: [`PROMPTS_REF.md`](PROMPTS_REF.md) (특수 함정 · 개체 전용 규칙 · 해부학 사전 · 비개체 추출 템플릿 · 배치 분산 — 해당 시 병행 로드) · WebP/썸네일/블루 도판 규격은 [`HANDOFF.md`](HANDOFF.md) 2절 참조.

`[블루]`(고전 삽화·전승·위키)와 `[레드]`(현대 사건 스토리)를 바탕으로, 아날로그·코스믹 호러 파운드 풋티지 원본(`4:3`, `1200×900` PNG)을 생성하기 위한 **순수 프롬프트 운영 규칙 & 직교 코드북**입니다.

---

## 최상위 5대 헌법

1. **환경·연출 공포 우선 & 원전 기괴함 순화 금지**: 외모를 억지로 크리피파스타화하지 않고 환경·연출로 공포를 만든다. 단, 원전부터 기괴한 외모는 순화하지 않는다.
2. **원전 담백 구현**: 현대 판타지 장식·군더더기 없이 원전에 맞춰 담백하게 표현한다.
3. **인위적 체급 소품 금지**: 스토리에 없는 사물을 억지 배치하지 않고 `[레드]` 요소·자연 지형으로만 체급을 드러낸다.
4. **클린 선명 원본 우선 · 광원/렌즈값 활용**: 생성 단계에서 저화질·노이즈·그레인·VHS 필터를 넣지 않는다(별도 후처리). 대신 광원 방향·노출 낙차·초점거리·왜곡은 적극 활용한다.
5. **차선 보정 금지**: `image_references` 부분 보정으로 덮지 않는다. 원문이 옳으면 MD·프롬프트 근본 원인을 고쳐 1턴부터 재생성하고, 원문 자체가 부적합하면 생성하지 않고 **원문 수정을 요청**한다.

---

## 2턴 강제 프로토콜

사용자가 "바로 생성해 줘"라고 해도 아래 순서를 지킨다.

- **1턴 (텍스트 확정 전용 · 생성 툴 호출 금지)**: Step 1 → Step 2 → 실측 `Pre-flight` 1줄 → 최종 영문 프롬프트만 출력.
  - `Pre-flight: 통과 (<실측단어수>w / 상한 <175|220>w · <D코드> <기입거리>m · 금지어/하단중앙소품 0)`
- **2턴 (이미지 생성)**: 확정 스펙으로 `aspect_ratio="4:3"` 생성 후 Step 4 검수.

### 역할 분리 & 기본값 5원칙

1. **외형(`[블루]`) vs 환경·사건(`[레드]`)**: 불변 해부학·접합부는 `[블루]`에서만 확정(이름 기반 상식 추론 금지). `[레드]`에서는 동시대 장소·장비(`M`)·높이/축(`A`)·광원(`L`)·기상(`W`)·동작(`P`)·오염 흔적만 추출. 열화상·IR 서사는 일반 광학(`M1~M9`+`L`)으로 번역.
2. **서늘한 여백·비연출 (식별성 유지)**: 야외 기본은 `22~32m` 중원경(`D1`, `7~10%`, 여백 `85%+`, 윤곽 `35~45%` 침식)이되 **핵심 식별 부위는 읽히게** 유지.
   - 실내·문틈 엿보기: `M` + `A4` + `L6` + `C2-slit` + `D1-indoor`(`10~14m`, `8~12%`).
   - 2개체 호위·대치: `a pair of` 합본 금지 → `D1-split`(중경 A `7~9m` + 완충 + 원경 B `15~20m`).
3. **기본 시대 (`2000~현대`)**: `[레드]`에 시골·유적·마을·고택 등 구시대가 명시되지 않으면 모든 도시·시설·실내는 동시대 건축·마감·설비로 고정.
4. **기본 조도 (밤·새벽·황혼·암소)**: `[레드]`에 밝기·시간대 미명시 시 **`L3~L5` 또는 `L6`** 고정(`L1`/`L2` 임의 선택 금지).
5. **원문 오류 시 중단**: `[블루]`/`[레드]` 원문이 생성을 방해하면 억지 우회 대신 사용자에게 원문 수정을 요청.

---

## Step 1 · 원전·스토리 추출

- **1차 원전 보강 검색**: `blue.image: null`이거나 외형 묘사가 짧거나 판타지 오염 위험이 있으면 1턴 전에 영문 위키·1차 채록문 외형을 1회 검색하고 `[원전 1차 표식 (필수 반영)]` / `[현대 판타지 덧칠 (부정 잠금)]` 2줄로 분리 명시.
- **복수 변이·사후 흔적 분리**: 복수 외형 변이를 한 몸에 합치지 말고 `[레드]` 목격 순간 형상만 채택. 이튿날 발자국·잔해 등 사후 흔적은 촬영 시점 신체에 합치지 않는다.
- **4대 트리거 체크**: ① 2개체(`D1-split`) ② `1.0~1.5m` 중대형 사족(`S2-quad`+`A1` 허리 높이) ③ 실존 동물+변형 발굽(`PROMPTS_REF.md` 3장 B) ④ 화재·모래폭풍·안개·폭우·수면 이상(`W1~W5` 활성, `W0`의 `with zero fog` 해제).
- **개체(`entity`) 출력 2종**:
  1. `[현장 목격 묘사]` 2문장 (추상어 `stone wall`/`bedroom` 금지, 지역 고유 환경 + `M/A/L/W` + 오염/행위 앵커).
  2. `[고정 외형 스펙]` 영문 1줄: `D2a`/`D2b`는 `PROMPTS_REF.md` 원형 적용(`D2-pov`/`D2b-tight`는 `wrinkled skin`/`skin pores`/`droplets` 금지). `D1`/`D1-far`/`D1-indoor`/`S1`/대형 `S2`는 **40~55단어**(사룡류 5대 잠금·조인 예외 **65~80단어**). 핵심 해부학 잠금은 축약·삭제 금지. `D1-split`은 `[A 스펙 (10~12%, facing away)] + [B 스펙]`. 오염 1~2개 병기(신수·수호신·토우 제외).
  - **인종·두발·개안 필수 잠금**: 인간형·인면 개체에 `human head`/`man`/`woman` 단독 기입 금지. `[블루]` 문화권 인종·안면 골격(`East Asian`, `Mesoamerican Indigenous`, `Middle Eastern`, `African`, `European` 등) + 원전·도판 기준 두발(장발 미기재 시 풍성 장발 창작 금지, 도판 기준 절제) + `living [ethnicity] human head(s) with wide-open dark unblinking eyes, zero closed eyelids`(무안구·감은 눈 원전 예외).
- **비개체(`phenomenon`/`site`/`remnant`/`artifact`)**: 현장 목격 2문장 + 영문 1줄 (`PROMPTS_REF.md` 4장 템플릿 참조).

---

## Step 2 · 직교 슬롯 확정 & N장 변주

- **조립 구조**: `[M + A + L + W]` + `[C + D]` + `[O + 고정 외형 스펙(해부학·오염) + P + (선택) E + (선택) 비발광 현상 + S]` + `Raw ungraded candid photography, same lens focus across the entire frame, no timestamp.`
- **일반 N장**: `M`·`L`·`W`·`S`·외형 스펙 고정, ① 3×3 배치(상·중단 6칸 교차), ② `A` 차폐 깊이/높이, ③ `O1~O6`(동일 방향 연속 금지), ④ `C1~C3`(실내 `C2-slit` 좌/우 교대)만 변주.
- **고정 CCTV(`M5`)**: 개방 축(선미·부두·도로·직선 복도)은 `A2`(정축 완만 하향, 임의 사선 틀기 금지). 지하실·창고·폐쇄 실내는 **`A3`(상단 3.5m · 35~40° 급부감)** 필수.
- **무인 드론(`M9`+`A8`)**: 지상 촬영은 **수직에 가까운 버드 아이 뷰(70~90°, 수평선·하늘 0%)** + `C1`/`C3` + `P4`/`P6`/`P7`. (공중 비행류 `S1`·사룡류 `S1` 세부는 `PROMPTS_REF.md` 2장 참조.)
- **특수 개체 연출(`고위 악마·군주급`, `S1`, `구름 D1-mega`, `실내 부유체`, `다완·다두`, `도깨비불`, `결손/흉면/외다리`, `원반·분사 VFX`)**: 작업 시 `PROMPTS_REF.md` 1~3장 필수 조회.

---

## Step 3 · Pre-flight 8항목 (위반 시 생성 금지)

1. **슬롯 분리 & 배경 절제**: 각 슬롯은 자기 역할 문구만 1회 기입. 무광 폐쇄 실내는 **`L6`** 필수(`LED`/`lamp`/`ceiling`/`interior light` 부정문 포함 전면 금지 + `D1-indoor`). 배경 고유 단서 2~3개만 유지(야간 `rapid dark falloff letting secondary background structures fade naturally into deep underexposed shadow` / 주간·안개·실내 `plain unadorned ordinary surroundings softened by distance haze or flat low-contrast shadow without busy architectural clutter`). 무인공광 야생 야간은 `ambient night sky spill` 금지 + `unflattering awkward snapshot framing, clumsy off-kilter horizon, zero scenic landscape composition`. 호환: `A8`에서 `O2`/`O3` 금지, `D2b`는 `A1-panic`+`L4`+`P3` 전용. `L3` 황혼·`M9+A8` 부감에서는 `horizon glow`·`crisp dark shadow`·밝은 구름 하이라이트 금지(`PROMPTS_REF.md` 1장 #5·#8).
2. **단어 수 · 3단 깊이 · 체급**: 기본 **110~175w** / 예외 최대 **220w**(사룡류·복합 키메라·`D1-split`·`L6+C2-slit`·`D1-mega`). 야외 `D1`/`D1-split`/대형 `S2` 빈 지면 완충 `6~10m`, 실내 `D1-indoor` `10~14m`. `D1-mega`는 지상 카메라(`A6`) 전용(드론·항공 금지, 허공 `immense`/`massive`/`colossal`/`giant`/`enormous` 금지). 개체보다 큰 지형(해안 암벽·바위섬)을 `reef`로 축약 금지.
3. **광원 반응 · 소품 · 목격자**: 야간 플래시(`L4`) 안구 개체는 비발광 `eyeshine` 필수. `M8`·`D1` 원경 바닥 손전등 생략. 비접촉 목격자·방관자 기본 생략(포함 시 등간격·동일 복장 도열 금지, 가장자리 1~2명 부분 크롭만).
4. **절대 금지 5종**:
   - ① 빛 기둥(`beam/cone/shaft of light`) → `flat on-axis illumination on surfaces with rapid dark falloff and zero visible light beam in the air`
   - ② 자체 발광 안광(`glowing eyes`·네온 헤일로)
   - ③ SF/판타지·과장어(`creature`, `monster`, `demon`, `yokai`, `dragon`, `horror`, `no CGI`, `epic`, `cinematic`, `heroic`, `dramatic spotlight` — 부정문 포함 금지)
   - ④ `3m` 미만/`30%` 초과 초근접, 정면 대칭 포스터(`all arms readable on both sides`·`fan`·`separate direction` 포함), 미인식·포식 서사의 `P5`, 하단 중앙 히어로 소품, 바닥 손전등, 도열 목격자, `M5+A2` 사선 틀기
   - ⑤ 후처리 효과 및 2D 도형·VFX 사전 삽입(노이즈·그레인·IR/열화상/흑백 필터·VHS·타임스탬프·드론 HUD·`lightning glow`·저속 셔터 블러·`flat round disk`·`sun disk`·`spray arc`)
5. **실물 비율 · 코스튬 차단**: `warrior`→`weathered archaic human figure`, `armor/pauldrons`→`coarse ragged undyed hemp cloth`, `battle-axe`→`crude plain rusted iron or bronze-age axe`, `cloth cap`→`loose soggy frayed medieval cloth/linen rag cap, strictly zero modern knit beanie`. (결손·몽둥이 오인 차단 및 5대 함정은 `PROMPTS_REF.md`.)
6. **특수 해부학 잠금**: `PROMPTS_REF.md` 3장 A·B 원형 무손실 준수.
7. **비율**: `aspect_ratio="4:3"` 고정.
8. **`[레드]` 3요소**: ① 시대·조도 정합 시점/공간 ② 핵심 행위 ③ `W`·물리 오염/흔적.

---

## 직교 코드북 (단일 정본)

### M · 촬영 장비 (하드웨어·화질만)
| 코드 | 장비 | 영문 원형 |
|---|---|---|
| `M1` | 스마트폰 | `Candid amateur phone photo` |
| `M2` | 핸드헬드 카메라 | `Candid handheld [28mm/35mm/50mm/85mm/120mm-180mm] camera photo` |
| `M3` | 블랙박스 *(명시 전용)* | `Fixed 140-degree car dashcam with subtle barrel distortion, sliver of hood at bottom` |
| `M4` | 무인 트레일캠 | `Fixed unmanned wildlife trail camera` |
| `M5` | 고정 보안·선박 CCTV | `Fixed wide-angle security/marine CCTV, flat compressed low-contrast surveillance look, muted cold low-saturation color` |
| `M6` | 바디캠 *(명시 전용)* | `110-degree wide-angle chest-mounted bodycam footage` |
| `M7` | 수중 ROV | `Underwater ROV inspection photo in murky dark water` |
| `M8` | 지상 로버·추락캠 *(명시 전용)* | `Ground-hugging inspection rover or dropped camera` |
| `M9` | 무인 드론 *(명시 전용)* | `Unmanned aerial surveillance drone camera, strictly no HUD or telemetry overlay` |

### A · 높이 · 시선축 · 렌즈
| 코드 | 용도 | 영문 원형 |
|---|---|---|
| `A1` | 눈/가슴높이 (기본) | `eye-level / chest-level slight crooked handheld tilt` *(`S2-quad`: `waist-height 1m`)* |
| `A1-panic` | 패닉 후퇴 (`D2b+P3` 전용) | `panicked Dutch-tilted chest-height view stumbling backward, slight motion shake` |
| `A2` | 정축 CCTV (개방 축) | `2.8mm wide-angle lens (110-degree FOV, subtle barrel distortion), mounted slightly off-center at 3 to 4m height with a mild 15 to 20-degree downward tilt facing down the operational axis` |
| `A3` | 상단 급부감 *(실내·마당·골목 CCTV)* | `mounted high in an upper masonry/wall corner at 3.5m looking steeply down 35 to 40 degrees across the enclosed [cellar / room / yard / alley]` |
| `A4` | 틈새·문틀·창틀 차폐 | `lens wedged flush in a narrow vertical gap / obliquely through a [door crack / rain-streaked window past A-pillar / open helicopter doorway] framing one edge` |
| `A5` | 초저고도 (`15~50cm`) | `positioned 15 to 50cm above ground/floor (or strapped low on a tree trunk) looking obliquely across the terrain` |
| `A6` | 지상 망원 로우앵글 (`D1-mega` 전용) | `120mm to 180mm optical zoom compression tilted upward 15 to 25 degrees, low horizon filling only the bottom 25 to 30% and vast sky above` |
| `A7` | 광각 상향 (`D1-limb`·비행체) | `24mm to 28mm wide-angle standing ground-level view tilting upward so colossal upper anatomy cuts straight past the top edge` |
| `A8` | 버드 아이 뷰 (`M9`·절벽) | `extreme high-angle bird's-eye view angled 70 to 90 degrees nearly straight down at the ground, zero horizon line and zero sky visible in frame` *(비행류 `S1`·절벽 사선만 `35 to 50 degrees`)* |

### L · 시간대 · 광원 (미명시 시 `L3~L6` 기본)
| 코드 | 광원 | 영문 원형 |
|---|---|---|
| `L1` | 주간 흐림 *(명시 시)* | `in grim oppressive underexposed overcast daylight, flat low-contrast exposure, severely desaturated slate-grey and mud-black tones, zero stylized color grading` *(숲: `zero vibrant green moss or lush woodland feel, cold dark rain-mist swallowing background canopy into bleak flat grey`)* |
| `L2` | 주간 건조 *(명시 시)* | `in flat dusty overcast or harsh dull daylight, lifeless muted ochre-and-grey tones` |
| `L3` | 황혼·새벽·폭풍 전야 | `in grim near-black pre-dawn or post-sunset gloom, flat low-dynamic-range exposure lit solely by faint muted amber hazard/taillight spill with rapid dark falloff` |
| `L4` | 야간 직사 플래시·LED·전조등 | `underexposed night shot, weak cold on-axis direct flash/LED/headlights barely lighting near foreground with zero visible light beam in the air and rapid dark falloff into pitch-black shadow, muted desaturated tones, dark frame edges, zero artificial fill lighting` |
| `L5` | 야간 무플래시 현장광 | `dimly underexposed night shot with zero flash, flat low-dynamic-range exposure lit solely by faint cold off-camera practical light (streetlamp, dock light, distant uneven firelight if W1, or muddy near-black shadowed terrain masses in pure wilderness), rapid dark falloff, harsh dark shadows, severely desaturated tones, zero artificial fill or rim light` |
| `L6` | 무광 폐쇄 공간 | `in pitch-dark unlit interior gloom with zero flash, heavily desaturated cold blue-gray and charcoal-black midnight tones preserving dim readable shadow detail, almost zero warm brown saturation` *(금지어: `LED`/`lamp`/`ceiling`/`interior light` · 원전 소형 화염은 소등 금지 → 비발광 현상 슬롯)* |

### W · 기상 · 환경 사건
| 코드 | 사건 | 영문 구문 |
|---|---|---|
| `W0` | 특이 기상 없음 | *(야간 `D1`: `with zero fog`)* |
| `W1` | 화재·열기·그을음 | `an unruly industrial/wildland fire and thick dark smoke rising unevenly from the [story burning site] acting as dull uneven practical firelight without rim-light glow` *(열기: `blackened heat-scorched streaks and thin grey smoke`)* |
| `W2` | 모래폭풍·황사 | `a towering ochre-brown sandstorm wall rolling across the horizon, thick choking airborne dust partially veiling and desaturating the distance` |
| `W3` | 안개·비안개·해무 | `uniform flat pale-grey haze across the entire scene softening distant contrast through natural atmospheric perspective, zero localized white mist puff behind the figure` |
| `W4` | 폭우·강풍 | `heavy wind-driven rain haze flattening distant contrast across wet darkened surfaces` |
| `W5` | 수면 이상 | `a massive elongated zone of the flat grey sea churning violently like a boiling cauldron with thick white foam and rising spray` |

### C · 구도 · 9등분 배치
- 9등분: `D1`/`D1-far`/`D1-indoor`는 상·중단 6칸(`middle-center` 기본 배제). 하단은 `A3`/`D2b`/`D1-split` A/`A8` 전용. 등 뒤 하늘 구멍·가지 아치 금지(`closed dark foliage/terrain backdrop directly behind the figure, zero bright sky-window or branch-arch framing`).
- `C1` 비대칭 개방: `uncomposed asymmetric view across wide empty foreground toward the [3x3 zone]`
- `C2` 한쪽 전경 차폐: `oblique view past a dark foreground [wall corner / tree trunk / post / railing] on one side toward the opposite [3x3 zone]`
- `C2-slit` 좁은 틈새(`A4`): `pitch-black foreground barrier blocking the left (or right) half and a thin dark opposite border, squeezing a narrow vertical strip deep into the [story space]`
- `C3` 사선 횡단: `plain uncomposed oblique line with the road, riverbank, wall, or wake stretching diagonally into depth, entity off-center in the far third`
- `C5` 중앙 소실점 *(예외)*: `receding long narrow corridor or straight rural road stretching far into depth` *(`M3`/`M5`/`M8`/`M9`/`P1`/`P5` 금지)*

### D · 거리 · 점유율 · 침식
| 코드 | 수치 | 영문 템플릿 |
|---|---|---|
| `D1` | `22~32m` · `7~10%` · 여백 `85%+` | `[22 to 32m] back in the off-center [3x3 zone] occupying [7 to 10%] of frame height, 35 to 45% of its outline swallowed by darkness, mist, or terrain, matching the flat dark low-contrast exposure of the background behind it, zero backlit halo or rim-mist patch` |
| `D1-far` | `30~120m+` · `6~10%` | `far back in the [3x3 zone] occupying 6 to 10% of the frame, heavily softened by distance haze with zero bright edge lighting` |
| `D1-mega` | 지상 `A6` 전용 (`20~45%`) | `rising far behind the treeline/landmark in [3x3 zone] with entire lower body hidden behind the ridge, extending past the frame edge, zero front-lit close-up texture` |
| `D1-limb` | `10~20m` · 상단 완전 잘림 (`A7`) | `12 to 18m ahead rising directly beside fixed-scale terrain/structures and disappearing completely past the top edge, showing at least two unmistakable canonical anatomical cues` |
| `D1-split` | A `7~9m`(10~12%) + 완충 + B `15~20m`(6~9%) | `at 8 to 9m in [middle-left/right] occupying ~11% facing away: [A spec]; farther back 16 to 19m in opposite [upper/middle] around 7%: [B spec], zero backlit halo` |
| `D1-indoor` | `10~14m` · `8~12%` (`L6`+`C2-slit`) | `across 10 to 13m of empty damp floor inside the dark [story space], in [3x3 zone] occupying 8 to 12% of the frame, heavily muted yet readable` |
| `D2a` | `14~18m`(9~12%) / detail `10~14m`(11~14%) / `S4` `6~9m`(6~9%) | `[range] back in [3x3 zone] occupying [pct], 35 to 45% of its outline swallowed by dim shadow/mist falloff, closed dark backdrop behind it (zero bright sky-window framing or backlit halo)` |
| `D2-pov` | `S2~S3` `10~14m`(14~18%) / `S4` `7~10m`(10~14%) | `from [story-inherent POV anchor] filling bottom 20 to 25% across [range] of empty buffer, full-body mid-distance occupying [pct] with background abruptly cut off` |
| `D2b` | `5~8m` · `20~28%` (`A1-panic`+`L4`+`P3` 전용) | `5 to 8m behind a foreground doorway or barrier occupying 20 to 25% of the frame during panicked backward retreat` |
| `D2b-tight` | `9~12m` · `8~11%` · 차폐 `40%+` | `9 to 12m back inside the cramped dark [regional room] occupying 8 to 11% half-concealed in shadow, zero close-up facial wrinkles or micro-droplets` |

### O · 방향 · P · 동작 · E · 표정 · S · 체급
- **O (방향)**: `O1` 후면 3/4 이탈(`viewed from behind at a rear three-quarter angle moving or banking away`) / `O2` 좌→우 측면(`A8` 금지) / `O3` 우→좌 측면(`A8` 금지) / `O4` 급사선(`at a steep foreshortened oblique angle banking sharply through depth`) / `O5` 딴청·몰두(`body and head angled off-axis facing outward away from the camera`) / `O6` 3/4 대치·응시(`≤18%`, `body angled off-axis in a three-quarter view with head turned steadily toward the camera`).
- **P (동작)**: `P1` 엿보기(`C5` 금지) / `P2` 웅크림·도사림 / `P3` 돌진·위협(`D2b+P3`=`A1-panic`) / `P4` 이동·횡단·순찰 / `P5` 정면 대치 정지(`C5`·미인식·포식 금지) / `P6` 동작 중 정지(비대칭 외다리/3다리는 `standing completely motionless`) / `P7-anomaly` 비개체 흔적 / `P7-crowd` 군집 행렬 / `P7-submerged` 반잠수 / `P7b` 수면 직하 10~15cm 부상 / `P8` 도주 중 뒤돌아봄(`O1`) / `P9` 사체·유류품 포식·탐색.
- **비발광 현상(정축 안광·물리 화염·냉광 등)**:
  - `L4` 안구 개체 필수: `pale/dim reflective eyeshine catching the direct flash (zero glowing halo)` *(적안 원전: `faint pinprick dull-red reflective eyeshine catching the direct flash (zero glowing halo)`)*
  - 원전 물리 소형 화염(`L6` 임의 소등 금지): `a small dim flickering soot-blackened real flame burning on [torch/candle], casting weak localized practical light on immediate nearby surfaces with rapid dark falloff, zero glowing aura, zero lens flare, and zero backlit halo` *(고위 악마·정전기·입김·도깨비불 상세 정본은 `PROMPTS_REF.md` 2장)*
- **E (표정 · `D2b` 기본, `D1`/`D1-far`/`D1-indoor`/`S1`/`S4`/수호신/토우 생략)**: `E1` `dead vacant unblinking stare with pitch-black dilated eyes and zero catchlights` / `E2` `dead flat unmoving cheeks, pitch-black hollow eyes with zero catchlights, lips peeled rigidly back off clenched teeth in a silent unnatural rictus` / `E3` `jaw hanging unnaturally slack` / `E4` `startled wary glare` / `E5` `haunted sorrowful stillness`.
- **S (체급 앵커)**: `S1`(10m+, 고정 지형 상하 결합) / `S2`(3~6m, `massive bulky torso rising clearly above [landmark]`) / `S2-quad`(1.0~1.5m 사족, `giant calf-sized [beast] with massive broad shoulders, thick heavy neck, and abnormally long heavy-boned legs`) / `S3`(1.5~2.2m 인간형) / `S4`(20~80cm 소형).

---

## Step 4 · 생성 후 육안 검수 3항목

1. **외형·수량 & `[레드]` 3요소**: `[블루]` 해부학·수량·인종/두발/개안 및 `[레드]` 시점·행위·`W`/오염 일치. 결함 시 부분 보정 금지 → MD 보완 후 1턴부터 재생성.
2. **실사 통합·체급·금지 위반**: `D` 점유율, 체급 축소/`S2` 과대, `M5+A2` 사선 틀기, 도열 목격자, 영화 스틸컷·배경화면·펜선·컷아웃·스캠 과차폐·형광등·빛 기둥·발광 안광·타임스탬프·사전 필터 부재 확인.
3. **규격**: `4:3`(`1200×900` PNG), 전체 동일 초점, 후처리용 암부 계조 유지.
