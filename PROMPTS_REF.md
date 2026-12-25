# ARCHIVE 0 — 프롬프트 레퍼런스 (`PROMPTS_REF.md`)

> version: `v57.0` · **온디맨드 병행 로드용** · 상시 정본: [`PROMPTS.md`](PROMPTS.md)

특수 유형(석상·산악 환상종·비실존 환상종·유색 신수·초대형 컷아웃·고위 악마·사룡류), 키메라·특수 해부학 개체, 비개체 1단계 추출, 대량 배치 분산, 정본 예시 확인이 필요할 때 `PROMPTS.md`와 함께 조회합니다. **아래 3장 B의 핵심 해부학 잠금 구문은 중원경(`D1`·`D1-indoor`·대형 `S2`)에서도 절대 축약하지 않습니다.**

---

## 1장 · 유형별 실패 함정 5대 차단 규칙

1. **석상·동상 생동화 정지 조각상 회귀 & 공중 VFX 차단 (`gargoyle`, `talos` 등)**
   - ① 빈 석조 받침대(젖은 석회 가루·떨어진 도구 흔적)와 ② 받침대를 떠난 물리적 이탈(허공 부상·벽면 기어내림)을 한 프레임에 동시 포착.
   - ③ `flat mundane high-angle surveillance view, zero dramatic architectural perspective` + ④ `dim low-contrast dark grey silhouette nearly swallowed by dark rain sky near the upper frame edge, zero sculpted 3D key light or movie VFX look`.
2. **주간 자연·산악·고원 환상종 다큐화 & 트레일캠 근경 줌인 차단 (`navagunjara`, `griffin`, `eikthyrnir`, `bai-ze` 등)**
   - `[레드]`에 주간이 미명시면 트레일캠(`M4`)·현장 목격은 야간 직사광(`L4` + 짙은 밤안개 배후 절단) 또는 황혼/폭우 직전 저노출(`L3`) 우선.
   - **`cramped` 금지**(3~5m 근경 줌인 유발) → 좌우 가장자리 덤불만 얇게 걸고 중앙에 `wide empty muddy slope receding 18 to 24m into dark fog` 확보, 약한 플래시 감쇠 끝자락 `7~9%` 크기로 배치.
   - 전시 포즈 금지: `awkward unposed candid intrusion, strictly zero majestic wildlife documentary or fantasy-movie wonder`.
3. **비실존 환상종 펜선·일러스트화 차단**
   - `feathered serpent`, `feather ruff`, `griffin`, `wyvern`, `dragon` 같은 복합 명사를 실존 야생동물 사진 어휘(`giant python`, `blunt snake head`, `wet tangled tropical bird feathers`, `African lion hindquarters`, `Komodo-monitor-like reptile`, `flying-fox bat wings`)로 해체.
   - 윤곽 30~40%를 대기·암부로 침식하고 `zero crisp scales, zero visible eye detail, zero illustration lines, zero painted texture` 병기.
4. **실존 종명 색상 덮어쓰기 차단 (유색 신수 — `phoenix`, `fenghuang`, `quetzalcoatl`, `bai-ze` 등)**
   - `golden eagle`, `brown bear`, `red fox` 대신 **무색 중립 명사**(`large eagle-sized wild raptor`, `heavy bear-built beast`) + **실존 동색 종·안료 어휘**(`scarlet-ibis-like deep crimson-red matte feathers`) + **회귀 색 부정 잠금**(`strictly zero brown eagle plumage`). 개체 고유 색에 `dull`/`muted`/`desaturated` 3중 중첩 금지.
5. **컷아웃·역광 헤일로·무안개 초대형 합성화 차단**
   - 안개/모래폭풍(`W2`/`W3`): `dimmed naturally into surrounding overcast/dust luminance by distance and airborne haze, zero bright edge lighting or spotlight separation`
   - 공중 비행 초대형(`S1`): 맑은 하늘 단독 부유 금지 → `partially obscured behind a drifting veil of foreground mist crossing across one wing`
   - 무안개(`W0`)·야간 초대형(`S1`): `20~28%` 원거리 + `completely unlit flat dark backlit silhouette matching the cold dark tree shadow tone, strictly zero front-lit fur/skin texture, zero warm hair color, zero bright white bone highlights, zero visible eye or snout detail, zero crisp close-up animal sharpness`
   - 야간 `D1`: `zero backlit halo and dull matte darkness matching the [ground]` / 불 꺼진 실내 `D1-indoor`: `dim cold slate-gray shadow keeping its face, cloth, and fur heavily muted into the gloom`.

---

## 2장 · 특수·개체 전용 연출 규칙 (`PROMPTS.md` 분리 정본)

- **고위 악마·군주·신격급 오컬트 위엄 보전 (`baphomet`, `kaim`, `paimon` 등)**
  1. **수직 압박·로우앵글**: 소형(`S4`)은 `A5` `35~50cm` + `D2a-detail 4~5.5m` 앙각, 실내 기승·대형(`S2`)은 `70~85cm` 낮은 앙각(`8~9.5m`, `16~22%`)으로 상부(`overhead corridor soffit`, `L6` 금지어 `ceiling` 배제) 압박감 확보.
  2. **원전 화염 하방광 + 칠흑 낙차(`L6`)**: 전경·외곽을 칠흑 암부(`in crushing pitch-black unlit interior gloom with zero flash, near-black shadows swallowing foreground and outer corners, desaturated charcoal-black tones`)로 누르고, 원전 실불꽃만 개체·무기·현장 흔적을 거칠게 비춘 뒤 칠흑으로 절단(`casting weak harsh localized practical light downward onto [canonical/story details] with steep dark falloff into pitch-black void, zero glowing aura, zero lens flare, zero backlit halo`).
  3. **수행원·악대 행렬 실루엣**: 원전에 수행원·악대가 명시되면 단독 배치 금지 → `dim half-swallowed silhouettes of gaunt dark figures` 병기.
- **비행류·사룡류 `S1` & 드론(`M9`+`A8`)×`S1` 세부 규칙**
  - **지상·수변 `S1`**: 수관·능선·지형 뒤 부분 차폐 필수.
  - **비행류 `S1` (`garuda` 등)**: 지상 수목 차폐 및 경계 절단 금지, 공중 동고도 아이레벨 금지. `M9`은 `A8` **35~45° 하향 부감**(수관·지형 70~80%) + 거리(`70~110m away from camera`, 점유율 `7~10%`) 명시 + 저고도 비구름 차폐 + 수관 위 거대 그림자(`broad wing-shadow sweeping across multiple treetops far below`) + 원거리 대기 동화(`heavily flattened into low-contrast wet storm haze matching the distant ridge tone, zero crisp close-up muscle highlights or sharp feather contrast`).
  - **사룡류 초대형 `S1` (`yinglong`, `xiangliu` 등)**: 전신 구겨넣기 금지. **드론 버드 아이 뷰(`M9`+`A8`)×`S1`**: (a) 몸통 일부만 수면·습지 위로 드러내고 나머지는 수면 아래/프레임 밖으로 연장; (b) `reeds`/`grass`/`sedge`/`fallen trunks`/`puddles` 미시 식생어 금지 → 고도 `60~100m` 항공 거시 지형어(`clusters of full-grown swamp tree canopies seen from directly above`, 넓은 하천·습지 수로, 갯벌 섬) 사용; (c) 인간 머리가 포함된 `S1`은 축소 함정 방지를 위해 몸통·머리 크기를 성목 수관 대비로 직접 명시(`coils wider than the surrounding full-grown tree canopies`, `each pale human head as wide as a tree crown`).
- **원전 미기재 임의 장발 금지 (`xiangliu` 등)**: 장발 묘사가 없는 인면 개체는 서양인 대머리 차단용으로 풍성한 장발을 창작하지 않고 `sparse wispy damp black hair clinging faintly to nearly bare scalps, zero long flowing hair, zero Western facial features`로 절제(장발·수염은 `bai-ze` 등 원전 명시 개체 한정).
- **특수 비발광 물리 현상**
  - 정전기(`kui`): `faint hairline cold-blue electrostatic arcs clinging tightly to wet hair with zero lens flare or glowing aura`
  - 신령한 입김(`cheonma`): `thin cold condensation vapor drifting naturally upward into damp twilight air`
  - 잔불·불티: `faint dim orange smoldering embers in ash crevices and faint dying sparks`
  - 도깨비불·부유 냉광(`dokkaebi`, `will-o-the-wisp`, `hitodama` 등): `a few faint dim pale blue-cyan amorphous cold-light wisps suspended 1 to 2m in mid-air well above the ground, strictly detached from the soil with zero ground-level burner flame, zero lens flare, zero bright neon halo`

---

## 3장 · 개체 유형별 특수 해부학 & 질감 사전 (무손실)

### A. 성격별 톤·질감 분기 & 특수 현상
- **야생 크립티드·포식 괴수 (`chupacabra`, `manticore`, `jersey-devil` 등)**: `gaunt hunched wild animal physique`, `Komodo-monitor-like rough cracked dry grey-green hide`, `mange-patchy fur`, `rough cracked dry hide`, `emaciated rib contours`, `bristling bony dorsal spines`. 해골화(`skull-like`/`skeletal`) 금지 → `gaunt dark-skinned elongated head with intact dark wet hide`.
- **신격·벽사 수호·서수 (`tutu`, `bai-ze`, `fenghuang`, `yinglong`, `wadjet` 등)**: 옴·굶주림·공포 송곳니 배제, 실물 질감과 암부/안개 반은폐 유지.
- **장신 괴이·자연 정령·민속 난쟁이/악귀 (`redcap`, `leshy`, `brownie` 등)**: `D1`·`D2b-tight`에서도 거친 백발·수염·비정형 찢어진 중세 누더기·이끼/나무껍질·부식 철제 장화 등 원전 표식 보존(대머리 크리피파스타·현대 니트 비니·RPG 코스튬 차단).
- **유령·악령 (`ghost`, `wraith`, `yuki-onna` 등)**: `human` 생략(`tall slender motionless female/male figure`) + `unnaturally stark snow-white / chalk-pale skin (zero warm flesh tone)`(노출 시 `bare snow-white / chalk-pale feet/hands`) + 시대 수의/침의. `L5`/`L6` 순수 냉색광 고정. `pitch-black hollow eyes`·`E2`·얼굴 절반 가림은 `D2a`/`D2b` 전용(`D1`에서 머리카락·그림자로 얼굴 전체 덮기 금지).
- **인공 피조물·토우 (`golem`, `talos`)**: `unfinished roughly hand-molded clay/wood/stone effigy with smooth featureless barrel torso, no navel, no nipples, no muscle definition, crude thumb-pressed unformed face with blank sunken sockets` (`D2b` 표정 생략, 부적 문자는 무발광 음각).
- **부유·승천 개체 (`cheonma` 등)**: `L3` 황혼/새벽 우선 + `floating high in mid-air 4 to 6 meters above the treetops/mound in a calm level drifting gait with relaxed hanging legs, strictly no jumping or rearing posture` + `drifting low twilight mist wisps wrapping across its lower legs and belly, matching the grim near-black dusk sky brightness with zero crisp cut-out outline`.
- **화염 본체 공중 개체 (`xiuhcoatl` 등)**: `blinding overexposed turquoise-and-orange plasma-fire discharge ribbon whose turbulent leading front barely resolves into a serrated serpentine head silhouette`.
- **천체·기상 응집형 공중 개체 (`skoll-and-hati` 등)**: `colossal`/`giant`/`storm-cloud masses` 금지 → `compact distant dark cloud-shadow wisps` + `shadowed [animal] heads, arched necks, and lunging front shoulders tapering smoothly into narrow trailing dark cloud streams dissolving into the empty dark sky, with zero dangling legs and zero bright eyes` + `asymmetric diagonal offset, no mirrored symmetry`. 입 벌림은 `open-jawed / parted jaws silhouette`만 사용.
- **무외상 사체**: `dead fallen carcasses with stiffly awkward limbs, slack jaw` (탈수 시 `sunken gaunt flanks`).

### B. 키메라 & 특수 해부학 잠금 구문 (원형 유지 필수)
- **개과·유제류 발굽 (`cadejo` 등)**: `long heavy-boned legs and dark cloven goat/cattle hooves (zero dog paws)`.
- **비실존 환상종 실존 종 어휘 해체**:
  - `quetzalcoatl`: `giant dark-green python/rattlesnake body covered in wet tangled clumps of dark muted green tropical bird feathers, blunt real snake head, real rattlesnake rattle tail, zero wings`
  - `griffin`: `tawny African lion hindquarters and tufted tail seamlessly joined to a weathered golden eagle head, hooked beak, dark brown eagle wings, and bird-of-prey talons`
  - `wyvern`: `long blunt Komodo-monitor-like reptile head and neck, huge weathered leathery flying-fox bat wings, strictly two golden-eagle-like hind talons with zero forelegs, long slender tail ending in a dark barbed arrow-shaped tip`
- **복합 키메라 (`tarasque` 등)**: `ridged alligator-snapping-turtle shell`, `dark wet-maned lion head`, `heavy brown bear legs`, `long dark crocodile tail curving up into a dark scorpion stinger tip`. 야외 `D1`은 `lower feet partially broken up by sparse uneven reed stalks or shallow dark water` 병기.
- **유물 원전 반생체·반신상 (`lamassu` 등)**: `dark horned headdress` + `motionless uncanny archaic human head—bloodless dusty ash-pale living skin, vacant heavy-lidded eyes, thick coarse real-hair dark beard with loose stray hairs (not carved or blocky), neither pure stone nor modern human`.
- **인면수 주둥이 차단**: `clean-necked human head ... (zero animal snout or muzzle)` + 시대 고증 두발·관모(`no modern haircut`).
- **수생 반인반어 (`mami-wata`, `ningyo`, `mermaid` 등)**: `strictly no human legs or feet`.
- **조인·반인반조 4지 예외 (`harpy`, `siren`)**:
  `slender human-sized gaunt pale woman's head with wet dark hair, neck, and unadorned upper torso whose shoulders become dark weathered raptor wings folded tightly against its ribs, transitioning at waist into dark-feathered human-proportioned thighs and forward-bending human knees (not short backward-bending bird legs) with tail feathers behind, tapering below calves into crooked bird talons (pale skin limited to head and upper torso, zero pale thighs, four limbs total, zero clothing, cosplay, angel wings, or fish tail)`
  *(※ `zero human arms or hands` 부정어 사용 금지 — 팔 혼입 유발. 비행·탈취 서사에서만 `folded tightly against its ribs` → `spread wide in flight` + `talons clutching a coarse cloth food sack`.)*
- **조류·인간 결합형 4군 분류**:
  - A군(순수 조체 인면조 `ba-bird`, `inmyeonjo`): `bird body with zero human torso or arms`.
  - B군(무복 4지 `harpy`, `siren`): 위 전용 잠금 적용.
  - C군(유완 6지 `kinnara`, `lilith`): `human arms and hands at its sides, large feathered wings sprouting from its upper back` (`unadorned`·4지 잠금 금지).
  - D군(조두인신 `garuda`): `hawk/eagle head with hooked beak on a broad-shouldered bronze-brown human upper torso and bare human arms, huge weathered tawny-golden eagle wings sprouting from its back, feathered bird thighs and crooked raptor talons` + `zero ordinary bird-only silhouette` + 원거리 대기 동화(`heavily flattened into low-contrast wet storm haze matching the distant ridge tone, zero crisp close-up muscle highlights or sharp feather contrast`).
- **다중 관절 입·가시 수생 괴수 (`cipactli` 등)**: `P7-submerged` 반부상(40~50%) + `bloated warty toad-and-fish-mixed crocodilian body (strictly not an ordinary caiman or crocodile)` + `gaping toothed mouths with yellowed jagged fangs embedded directly into its exposed elbow, shoulder, and wrist joints` + `row of sharp black flint-like jagged spikes jutting along its wet mossy spine`.
- **직립 동물형 여성 (`lamashtu` 등)**: `gaunt unheroic female body with narrow female shoulders, clearly readable slender female bust and waist contour, feminine hip silhouette draped in ragged antique linen wrap`.
- **비지배적 부위 선행 & 귀/앞팔 차단 (`ammit`, `cockatrice`, `wyvern`)**: `ammit`은 `long dark-scaled Nile crocodile head` 선행 + `smooth reptilian skull top with zero ears sticking out of the mane` / `cockatrice`·`wyvern`은 `strictly bipedal two bird legs only, zero forelimbs`.
- **사지 치환형 5지화 차단 (`navagunjara` 등 · `quadruped`/부정문 내 `second elephant leg` 금지 · `standing completely motionless` 고정)**:
  `three-legged animal body standing completely motionless on only three straight planted legs total: two hind legs (one striped tiger leg, one slender brown deer leg) and one lone thick wrinkled grey elephant pillar leg planted straight beneath the chest, while the opposite shoulder bears only a raised smooth pale-brown human arm holding a pale pink lotus with completely empty dark open air beneath that arm`.
- **꼬리 대체 이중 꼬리 차단**: `rear rump ending cleanly in a single upright cobra/serpent tail (no hanging tail, no furry tail)`.
- **초복합 원색 콜라주 차단**: `heavily muted desaturated tones` (안개 시 `partially veiled in thick fog`).
- **변신 분출형 (`mahishasura` 등)**: `intact lowered black water buffalo head with sweeping horns remaining in front while an archaic giant human upper torso ruptures vertically out of the split muscular nape directly behind the buffalo's horns, strictly keeping the buffalo's own head intact, no centaur body, no human legs straddling the ribs`.
- **다상반신 동일 횡축·단일 골반·부채꼴 6팔 (`geryon` 등)**: `all three distinct complete archaic human torsos fused side by side in the exact same flat horizontal plane branching like a wide trident from one single shared narrow waist and pelvis with strictly two heavy legs total (zero legs behind), fanned outward in a wide V-shape with clear dark air gaps between the three upper chests—each torso with its own head and two clearly separated arms so all six arms remain readable`.
- **인간형 외다리·신체 결손 & 몽둥이 오인 차단 (`dokkaebi`, `ippondatara`, `saci` 등)**: ① 촬영 순간 외다리가 미목격(사후 흔적만 존재) 시 임의 합체 금지, ② 몽둥이·막대를 지팡이처럼 수직으로 짚지 않음(`gripping a rough plain wooden club held angled well off the ground, strictly never planted vertically like a walking cane or crutch`), ③ 외다리 필수 시 어둠 침식·비인간적 비율로 이물성 구분.
- **사족 기반 외다리 (`kui` 등)**: 원경 `D1` `compact heavy-rumped [color/species] with smooth forechest tilted upward and zero forelegs, weight shifted back onto strictly one thick muscular hind leg angled forward beneath the torso (zero second hind leg)` / `D2` `smooth unbroken cylindrical underbelly with zero amputated leg stumps, ...` + 경사 단차 후경사 버팀(`crouched low in a tense backward-tilted stance on a sloped [rock ledge / embankment] balancing squarely over its single planted hoof`) 또는 물보라 반은폐.
- **다족 5·6·8족 전후 분할 (`lamassu`, `tarasque`, `sleipnir`, `sharabha`)**: `three front, two rear` / `two front, two middle, two rear` / `four forelegs + four hindlegs`. `sharabha` 도약 시 `striding` 금지 → `four distinct clawed forelegs splayed widely apart reaching forward and four distinct clawed hindlegs splayed apart trailing behind`.
- **반신 대비형 팔 노출 (`hel` 등)**: `wearing a sleeveless or torn-sleeve ragged coarse woollen tunic leaving both bare arms and hands exposed—left half of face and bare left arm showing living pale skin while right half of face and bare right arm are livid frostbitten blue-black necrotic flesh` + `O6` + `D2a-detail (10 to 14m)`.
- **피부 결손·기수 합체 (`nuckelavee`)**: `completely skinless dull desaturated dark burgundy-brown matte wet musculature (not bright glossy red) with thick dark veins, heavy sea spray and fog partially obscuring surface sheen`.
- **가시 면 수량 (`bai-ze` 등) & 좌우 비대칭 (`yale` 등)**: 측면 시야에는 보이는 면 개수만 기입; 비대칭 뿔은 `left`/`right` + `strictly two horns total, zero third horn` + `O2`/`O3`.
- **단안 (`hitotsume-kozo`)**: `smooth skin across the upper face with zero nose and zero twin eyes, one single oversized eye dead-center in the forehead, and a faint closed mouth below`.
- **기물 합체·비정상 비율 안면 (`wanyuudo` 등)**: `an abnormally oversized gaunt [bald East Asian monk's] face filling nearly half of the [wheel]'s inner diameter (strictly not a small normal-sized head)` + `real photographic bloodless sallow-grey soot-blackened human skin darkened where the flesh meets the [charred wood/object], deeply sunken hollow dark eye sockets with wide unblinking eyes (zero glowing eyes) and a rigid strained half-open jaw, heavily muted by drifting smoke and flat low-contrast shadow`.
- **용·거대 뱀 (`azhdaha`, `horned-serpent`, `yinglong`, `quetzalcoatl`) — 사룡류 5대 잠금**:
  1. `uniformly slender cylindrical snake body coiling across the rocks (uniform snake-like thickness from neck to tail, no wide torso)`
  2. `four short clawed limbs with front legs near its long sinuous neck and hind legs far back along the coils`
  3. `tough matte dry keeled hide`
  4. `elongated narrow reptilian head with short weathered stubby dark horns, a thick upturned bulbous snout tip, wide flared nostrils, and short fleshy catfish-like barbels` *(`D1-far` 시에만 `barbels` 생략)*
  5. `slithering low pressed flat across the ground/rocks` *(머리 들 때 `lifting only its head slightly`)*
  - 수중 뱀: `broad flat viper/python head with zero crocodile snout and zero deer face` + `P7b`. 동아시아 유익 용: `extremely elongated sinuous serpentine body 3 to 4 times longer than wingspan` + `dense overlapping dark weathered bird-feather wings` (`no bat-like leather wings` 부정어 금지).
- **광학위장·비가시 생체 벽 (`nurikabe` 전용)**: ① `rests a massive wide two-meter-high flat-bottomed armless biological wall-slab`, `blocking the entire trail from left trunk to right trunk`, `smooth unbroken vertical sides`, `heavy flat underside sunk flush into wet mud across its full width with mud-stained bottom edge, zero gap underneath, tiny stubby toes barely peeking at bottom corners`, `zero arms, zero side limbs, zero pig shape`; ② `matte active refractive camouflage, uneven heat-haze-like optical distortion warping dark cedar trunks behind it`, `Zero glossy glass shell, zero specular rim highlight, zero plastic edge`; ③ `barely discernible trace of three round unblinking eyes (two lateral, one center forehead) with dull pale-white eyeshine, subtle narrow nostrils, and parted mouth with dark fangs broken up by warped bark`.

---

## 4장 · 비개체(`phenomenon` / `site`·`remnant` / `artifact`) 1단계 추출 템플릿

> 클린 선명 원본 우선 헌법 적용(생성 단계에서 노이즈·그레인·발광 VFX·인격체 형상 금지).

- **현상 (`phenomenon`)**: `[블루]` 삽화·전승의 모티프(빛·번개·구름·침식·기상 이변)를 현대 관측 장비/카메라에 잡힌 **비정상적 자연·천문·물리 현상**으로 2~3문장 묘사. 사람·괴물 실루엣·SF 레이저 배제, 실제 대기 산란·구름 틈 왜곡·지형/그림자 이상과 3×3 구도 방향 명시.
- **장소·잔해 (`site` / `remnant`)**: 공간·파괴·사망 흔적을 지질 탐사·발굴·항공/수중 채증 사진 속 **기이한 지형·봉인 공간·사후 잔해·붕괴 유구**로 2~3문장 묘사. 지층·흙·얼음·수중의 물리 질감과 주변 척도, 구도 방향 명시.
- **유물 (`artifact`)**: 유물 모티프를 보관고·발굴·압수 증거물 사진 속 **실제 고고학 유물·미회수 이상 사물**로 2~3문장 묘사. 마법 빛·괴물 형상 배제, 금속·석재·유기 침전물·파손 봉인·잔류 얼룩과 현장 배치 명시.

---

## 5장 · 배치 생성 분산 기준 (20~40장 대량 생성 · 신 코드북 통일)

- **장비·광원(`M`+`L`)**: 스마트폰(`M1`+`L3~L6`) ~22% · 핸드헬드/필름 주간(`M2`+`L1`/`L2`) ~22% · 트레일캠(`M4`)·블랙박스(`M3`, 명시 전용) ~15% · 고정 CCTV(`M5`+`A2`/`A3`) ~14% · 틈새/차창/창틀(`A4`) ~11% · 패닉 후퇴(`A1-panic`+`D2b`) ~6% · 수중 ROV(`M7`) ~5% · 예외(`M6`·`M8`·`M9+A8`) ~5%.
- **구도·9등분**: `C1~C3` ~84%(실내 `C2-slit`) · `M9+A8` 부감 ~12% · `C5` ≤4% / 상단 ~35% · 중단 ~55%(정중앙 ≤10%) · 하단 ≤10% / 동일 칸 연속 금지.
- **거리·방향**: `D1`·`D1-indoor`·`D1-split` ~55% · `D1-far`(`S1`) ~12% · `D2a` ~23% · `D2b`·`D2b-tight` ~10% / `O1~O5`+`A8` 부감 ≥82% · `O6` ≤18% / 동일 방향 연속 금지.

---

## 6장 · 정본 예시 5종 (신 직교 코드북 표기 교정)

### ① 야간 화재·대형 중원경 (`M1` + `A1` + `L5` + `W1` | `C1` 우상 + `D1` 24m + `O6` + `P9` + `S2` — `bulgasari`)
> `Underexposed candid night phone photo, slight crooked eye-level tilt, zero flash, lit by dim cold off-camera yard light on near wet concrete and dull uneven orange firelight far back, muted desaturated tones, zero cinematic lighting. Uncomposed low-horizon view across 24m of empty dark abandoned Korean steelworks yard; 24m back in the upper-right third occupying 12% of the frame, 35% of its bulk swallowed by smoke and dark shadow with zero backlit halo—an unruly industrial fire and dark smoke rise from collapsed rusted steel H-beams, where a massive dark bristled bear-bodied beast with a thick elephant trunk, heavy tiger legs, and ox tail crouches above the bent steel pile, dull orange flames clinging across its dark back as it bites a thick steel girder and turns its shadowed head toward the camera. Raw ungraded candid photography, same lens focus across the entire frame, no timestamp.`

### ② 무인 드론 부감·사룡류 5대 잠금 (`M9` + `A8` + `L1` + `W1` | `C3` 우상 + `D1-far` 10% + `P4` + `S1` — `azhdaha`)
> `High-altitude unmanned surveillance drone angled 40 degrees downward across a grim arid rocky canyon in dull overcast gloom and sparse mist, flat cold low-saturation color, zero HUD overlay. Steep downward view across vast empty canyon cliffs with a thin weathered metal pipeline snaking along the narrow floor below. Far back in the upper-right third occupying 10% of the frame—dimmed naturally into overcast shadow with zero bright edge lighting—a 30m dark blue-black uniformly slender cylindrical snake body coiling across the rocks (uniform snake-like thickness from neck to tail, no wide torso), slithering low pressed flat and lifting only its head slightly, leaving heat-scorched rock streaks and thin grey smoke; tough matte dry keeled hide, four short clawed limbs with front legs near its sinuous neck and hind legs far back along the coils, narrow reptilian head with stubby dark horns, thick upturned bulbous snout tip, flared nostrils, and short catfish-like barbels dwarfing the pipeline below. Raw ungraded candid photography, same lens focus across the entire frame, no timestamp.`

### ③ 불 꺼진 실내 문틈 중원경 (`M1` + `A4` + `L6` + `W0` | `C2-slit` 중우 + `D1-indoor` 11m + `O6` + `P9` + `S3` — `gumiho`)
> `Underexposed candid night phone photo, awkward crooked tilt, zero flash, heavily desaturated cold blue-gray and charcoal-black midnight tones with preserved dim shadow detail, zero cinematic lighting. Lens wedged flush in a tight vertical wooden crack, pitch-black wood blocking the left half and a thin dark right border, squeezing a narrow strip 11m deep into an unlit rural Korean wooden farm shed. Windowless solid dark walls and rafters recede into midnight gloom with zero daylight; an empty damp dirt floor stretches 11m to a figure in the middle-right strip occupying 10% of the frame, dimmed into cold slate-gray shadow yet readable—hunched low beside a collapsed livestock carcass pausing mid-feeding, head twisting obliquely toward the crack, zero glowing eyes: a slender young Korean woman in a damp dirt-and-blood-stained plain white cotton nightgown with dark hair, blackish-red blood-stained hands, strictly nine thick bushy dirty-white fox tails sprawling unevenly across the dirt floor. Raw ungraded candid photography, same lens focus across the entire frame, no timestamp.`

### ④ 초대형 `S1` 지상 망원 로우앵글 (`M2` + `A6` + `L1` + `W3` | `C2` 우상 + `D1-mega` + `O2` + `P4` + `S1` — `behemoth`)
> `Candid handheld 135mm telephoto daytime photo from a mountain valley roadside on a heavily overcast rainy afternoon, tilted upward 18 degrees with a low horizon occupying the bottom 28% and a vast pale grey rain-mist sky filling the upper 72%. Along the far left edge, a near-black out-of-focus roadside utility pole and wet pine branches anchor human height. Across the lower band, a dark charcoal conifer ridge runs under thick low rain mist. Rising silently from far behind the treeline in the upper-right third—entire lower body hidden behind the trees—is the colossal upper silhouette of an elephant-and-hippopotamus-like land giant: arched grey-brown hide spine, broad shoulder hump, and blunt downturned head partially swallowed by cloud banks, rear back curving past the right edge. Realistic 3-tier atmospheric fade: near-black foreground pole, dark charcoal midground ridge, and a paler low-contrast haze-lifted dusty-grey giant—zero sharp skin pores, zero eye detail, zero painted outlines, zero cinematic lighting. Raw ungraded candid photography, same lens focus across the entire frame, no timestamp.`

### ⑤ 무광 광학위장 생체 벽 특이케이스 (`M2` + `A1` + `L4` + `W0` | `C2` 중앙 + `D2a` 14m + `P6` + `S2` — `nurikabe` 전용)
> `Candid handheld 35mm camera photo, eye-level crooked handheld tilt, awkward snapshot framing, off-kilter horizon, zero scenic composition, in near-black late dusk gloom lit only by harsh flat on-axis flashlight on surfaces, rapid dark falloff, zero visible light beam in the air, desaturated cold tones. Oblique view past a wet Japanese cedar trunk on the right edge down a narrow muddy Kyushu trail between dense dark cedar trunks, pitch-black foliage backdrop. 14m ahead blocking the entire trail from left trunk to right trunk, rests a massive wide two-meter-high flat-bottomed armless biological wall-slab, softly rounded top corners, smooth unbroken vertical sides, heavy flat underside sunk flush into wet mud across its full width with mud-stained bottom edge, zero gap underneath, tiny stubby toes barely peeking at bottom corners, wide drooping ear-flaps, zero arms, zero side limbs, zero pig shape, zero fur; nearly invisible in matte active refractive camouflage, uneven heat-haze-like optical distortion warping dark cedar trunks behind it, barely discernible trace of three round unblinking eyes (two lateral, one center forehead) with dull pale-white eyeshine, subtle narrow nostrils, and parted mouth with dark fangs broken up by warped bark. Zero glossy glass shell, zero specular rim highlight, zero plastic edge, zero human figures. Raw ungraded candid photography, same lens focus across the entire frame, no timestamp.`
