# ARCHIVE 0 — 이미지 규격 및 생성 프롬프트 가이드

블루 모드 고전 삽화(또는 원전 묘사)와 레드 모드 스토리를 바탕으로, 아날로그 호러 / 파운드 풋티지 톤의 레드 도판을 일관되게 생성하고 미디어 자산을 변환하기 위한 정본 가이드입니다.

> 앱 기획, 서사 작성 규칙, 데이터 스키마는 [HANDOFF.md](HANDOFF.md)에서, 작업 순서와 검증 명령 실행 조건은 [AGENTS.md](AGENTS.md)에서 관리합니다.

---

## 이미지 시각 방향 및 해상도 규격

### 레드 모드 (`resources/raw/red/<id>.png`)
- **시각 방향**: 블루 도판(또는 원전 설정)을 토대로 2D 회화풍·시네마틱 4K 스틸·HDR 다큐멘터리·발광 VFX·CGI 연출을 배제하고, 저사양 장비의 물리적 광학 한계가 드러나는 현장 원본 캡처로 재해석합니다. 세부 광학 열화·샌드위치 어순·금지 항목 정본은 **2단계 `[고정 스타일]`**을 따릅니다. 비개체(`phenomenon`·`site`·`artifact`·`remnant`) 항목은 인격체·괴물 형상을 넣지 않습니다.
- **핵심 구도·고증 원칙**:
  - **기이함 보존 (`Uncanny Anatomy`) & 체급 (`S1~S4`)**: `개체(entity)`의 핵심 해부학 특징을 평범한 야생동물로 순화하지 않고 `D1·D2`에서는 전신(`full-body`) 단위로 읽히게 담습니다(주요 상반신 중심 구도는 `D3·D4` 또는 수면·구덩이 등에 하반신이 가려진 스토리 한정). `거대한/작은` 추상어 대신 현장 구조물 대비 크기 비율과 눈높이로 전승 체급을 고정합니다.
  - **문화권·민속 기반 인종 고증**: 인격체·인면·반인반수 개체는 원전 지역·문화권의 인종·피부 톤·모발 특징을 영문으로 명시하며, 백인 기본값 단독 `pale woman` 직역을 금지합니다(`with ashen / bloodless / pallid [skin tone]` 결합).
  - **동작 강도 (`M1~M3`, 스토리 우선) & 피사체·촬영자 비협응 원칙 (`Uncoordinated Subject & Camera`)**: 엔티티는 스토리대로 얼마든지 역동적으로 자기 행동을 수행하되, 촬영자와 서로 합을 맞추지 않습니다(카메라가 멋진 포즈를 기다리거나 따라가지 않고 각자 따로 움직여 우연히 포착). 동작은 레드 스토리 실제 행동 기준으로 `M1`(정지·잠복) · `M2`(무심한 이동·몰두) · `M3`(급박한 질주·도약·습격 — 영화적 패닝 없이 고정·떨리는 시점)으로 선택합니다.
  - **카메라·조명·구도·전경·거리 선택 (스토리 우선, 중복 검수)**: `카메라·매체(C1~C7)` · `조명·시간대(L1~L4)` · `구도(A~E)` · `전경(F1~F3)` · `거리(D1~D4)` · `방향(O1~O4)`의 비율은 고정 순환 의무가 아닌 **참고 지표**입니다. 본문 스토리에 촬영 장비 언급이 없더라도 장소·상황·화자에 가장 자연스러운 카메라 매체(`C1~C7`)와 조명·시간대(`L1~L4`, 무플래시 환경광 우선 권장)를 명시해 선택하되, 최근 생성 이미지들과 비교해 동일한 카메라·직광 플래시 톤이나 배경 클리셰(차량 앞유리·동굴 정면 아치·전경 가림막 등)가 지나치게 겹치지 않는지 검수합니다. 근접샷(`D3`·`D4`)은 직접 습격·상호작용 스토리에만 조건부 사용합니다.
- **원본 규격**: **`4:3` 비율** 기준 (표준 출력 **`1200×896`** 또는 **`1200×900`**, 실제 PNG 포맷 권장).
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

## 1단계: 관측 유형별 대상·현상 묘사 텍스트 추출

**① 블루 페이지의 고전 삽화**(있는 경우), **② 블루 페이지 개요·전승 속 외형 묘사**(또는 원전 문헌 묘사), **③ 레드 페이지 스토리**를 **함께** 입력해, 먼저 이미지 생성 없이 **현실 물질·기상·지질·생체 변이 기반의 텍스트 묘사만** 뽑아냅니다. (고전 삽화만 넣으면 화풍 때문에 생략된 원전 특징—예: 백택의 옆구리 눈, 베헤모스의 청동빛 뼈·갈비뼈, 혼돈의 여섯 다리·네 날개—이 빠지거나 평범한 동물로 순화되기 쉬우므로, **삽화의 실루엣 + 전승 텍스트의 기괴한 외형 묘사를 반드시 결합**해 추출합니다.)

항목의 **관측 유형**(`개체`, `현상`, `장소`, `유물`, `잔해`)에 맞는 1단계 프롬프트를 선택해 사용합니다.

### ① 개체 (Entity)
괴이·요괴·괴수 및 골렘·인형처럼 혼이 깃들어 자율적으로 움직이는 물리적 개체로 직접 조우·목격되는 항목에 사용합니다.

```text
첨부한 고전 삽화의 형태와 아래 [전승 속 외형 묘사]를 함께 결합해, 이 존재가 현실에 실존하는 기형적인 생물체라면 어떤 모습일지 2D 그림체·자체 발광 마법 VFX(레이저·네온처럼 스스로 빛나는 눈·오라·불꽃; 야간 광원에 반사되는 자연 안광은 허용)·연출된 스튜디오 포즈·제3자 영화 구도를 완전히 빼고 묘사해 줘. 삽화에서 단순화되거나 빠진 전승 고유의 기괴한 해부학적 특징(추가 눈·뼈 융기·체형·얼굴·꼬리·날개·뿔·체형 비율 등)을 놓치지 말고 반영하되, `D1·D2`에서는 신체 일부만 잘라 숨기지 말고 전신(`full-body`)의 '체형·자세·비대칭적인 움직임' 위주로 묘사해 줘(주요 상반신 중심 묘사는 `D3·D4` 또는 수면·구덩이 등에 하반신이 가려진 스토리 한정). **거리별 묘사 해상도 상한선(Detail Ceiling by Distance)을 반드시 지켜 줘: `D1 (원거리)`은 전신 자세·머리/사지 큰 비율·옷자락/털 덩어리·구조물 대비 크기만 묘사하고 얼굴 이목구비·손발가락·피부 결·창문 내부 인물 등 근접 부위를 금지하며, `D2 (원경~중거리)`도 전신 동작·사지/관절 큰 구조·지면 접촉 그림자까지만 허용하고 자동 줌인을 유발하는 질감 단어(`skin/fur/scale texture`)·근접 유도 명사(`knuckles`, `forearms`, `facial details`, `eyes`, `inside window`)·`mid-distance`/`middle ground` 표기를 금지해 줘(세부 피부·털·비늘 질감과 근접 부위 묘사는 `D3·D4` 직접 습격·접촉 스토리에 한해 허용).** **인격체·인면·반인반수 개체라면 반드시 항목의 지역·문화권에 맞는 인종, 피부 톤, 모발 특징을 영문 표기로 명시하고(예: `West/Central African Black`, `Southeast Asian`, `East Asian / Japanese`), 스토리의 '창백한'을 백인 기본값으로 빠지는 `pale woman`으로 직역하지 말고 해당 문화권 인종 명사 위에 `with ashen / bloodless / pallid [skin tone]`을 결합해 써 줘.** **`silhouette`, `jagged`, `figure`(실루엣·들쭉날쭉한·형체/인영) 같은 추상어·합성 연상어는 쓰지 말고, 뒷모습이나 원거리 장면에서도 머리·뿔·관절·다리 등 큰 해부학 구조 명사는 생략하지 마.** 또한 모델이 비슷한 동물의 기본 크기로 크기를 왜곡하지 않도록 '거대한/작은' 같은 추상어 대신 **전승 속 실제 체급을 현장 구조물(소나무 숲·전봇대·2차선 도로·SUV 지붕·문틀·타이어·보도블록 등)과의 직접 크기 비교로 문장 앞쪽에 먼저 못 박고**, 동물 유사 묘사는 그 뒤에 붙여 줘. **엔티티는 스토리대로 자기 목적에 몰두해 역동적으로 움직이되 촬영자와 합을 맞추지 않는 상태(`uncoordinated subject and camera`, 직접 습격이 아니라면 `unaware of the observer`)를 우선**하고, 동작 강도는 아래 [레드 스토리]의 실제 행동을 최우선으로 **M1 정지·잠복 / M2 무심한 이동·몰두 / M3 급박한 질주·도약·습격** 중 하나를 따르되, `M2·M3`에서는 `standing`/`sitting`/`posing` 같은 정지 동사와 카메라를 의식한 합 맞춘 포즈 대신 **각자 따로 움직이다 영상 녹화 중 어색하게 일시정지된 1프레임**처럼 묘사해 줘(`M3`에서도 영화적 패닝 없이 고정·떨리는 카메라 앞에서 피사체만 강한 모션 블러·물보라·눈보라와 함께 프레임 밖으로 튕겨 나가는 찰나로 묘사). 피사체의 방향(앞모습 대치 / 옆모습 횡단 / 고개 숙임·몰두 / 뒷모습), **전경 3단계(F1 개방 시야 / F2 미세 스침 전경 / F3 은폐 훔쳐보기 전경)**, **거리감 4단계(원거리 잠복 / 원경~중거리 조우 / 근거리 대치 / 초근접 덮침)**, **구도 5종(좌측 1/3 / 중앙 소실점 / 상단 로우앵글 / 하단 하이앵글 / 우측 1/3)** 중 아래 [레드 스토리]에 가장 자연스러운 조합을 골라 2~3문장으로 묘사해 줘. 이미지는 생성하지 말고 텍스트만 출력해 줘.

[전승 속 외형 묘사]
(블루 페이지 개요·전승·문화권별 전승에서 외형·신체 특징·크기 문장 발췌)

[레드 스토리]
(레드 페이지 스토리)
```

### ② 현상 (Phenomenon)
플라잉 더치맨, 백귀야행, 와일드 헌트, 우로보로스처럼 특정 장소에 묶이지 않고 벌어지는 초자연 현상·행렬·징조·순환 이상으로 관측되는 항목에 사용합니다.

```text
첨부한 고전 삽화와 아래 [전승 속 현상·외형 묘사]의 신화적 모티프(빛, 번개, 구름, 침식, 기상 이변 등)를 결합해, 현대의 기상 관측 장비나 현장 카메라에 비정상적인 자연·천문·물리 현상으로 포착된다면 어떤 장면일지 묘사해 줘. 사람·괴물 실루엣이나 SF 레이저·판타지 발광 VFX·그림처럼 덧그린 듯 인위적인 선·형상을 절대 넣지 말고 '실제 대기 산란·렌즈 플레어/과노출 번짐·구름 틈 왜곡·지형과 그림자 이상' 위주로 구도 방향(좌측·원거리 중앙·상단·하단·우측)을 짚어 다음 [레드 스토리]에 맞춰 2~3문장으로 묘사해 줘. 이미지는 생성하지 말고 텍스트만 출력해 줘.

[전승 속 현상·외형 묘사]
(블루 페이지 개요·전승에서 현상·징조 묘사 발췌)

[레드 스토리]
(레드 페이지 스토리)
```

### ③ 장소 · 잔해 (Site / Remnant)
아발론·크노소스 미궁·두아트·아베르누스 호수 같은 **장소(`site`)**와 이미르·바벨탑·아틀란티스·살생석처럼 전승에 파괴·사망·붕괴가 못박힌 **잔해(`remnant`)** 항목에 사용합니다.

```text
첨부한 고전 삽화와 아래 [전승 속 공간·잔해 묘사]를 결합해, 이 공간이나 파괴·사망의 흔적이 현대의 지질 탐사·유적 발굴·항공/수중/현장 채증 사진 속에 '기이한 지형·봉인된 공간·거대한 사후 잔해·붕괴 유구'로 포착된다면 어떤 시각적 모습일지 묘사해 줘. 판타지 괴물이나 완성된 몬스터 포즈를 빼고 '지층·흙·얼음·수중·어둠 속 실제 물리 질감·기이한 규모와 주변 환경 척도' 및 구도 방향을 짚어 다음 [레드 스토리]에 맞춰 2~3문장으로 묘사해 줘. 이미지는 생성하지 말고 텍스트만 출력해 줘.

[전승 속 공간·잔해 묘사]
(블루 페이지 개요·전승에서 장소·지형·파괴·잔해 묘사 발췌)

[레드 스토리]
(레드 페이지 스토리)
```

### ④ 유물 (Artifact)
판도라의 상자, 엑스칼리버, 요도 무라마사, 솔로몬의 반지처럼 물리적 사물·무기·부적·용기 자체가 사건의 매개가 되는 항목에 사용합니다.

```text
첨부한 고전 삽화와 아래 [전승 속 유물 묘사]를 결합해, 이 유물 모티프가 현대의 보관고, 발굴 현장, 또는 압수 증거물 사진 속에서 실제 고고학 유물이나 미회수 이상 사물로 포착된다면 어떤 모습일지 묘사해 줘. 과장된 마법 빛이나 살아있는 괴물 형상을 완전히 빼고 '금속·석재·유기 침전물·파손된 봉인·잔류 얼룩과 현장 배치' 위주로 다음 [레드 스토리]에 맞춰 2~3문장으로 묘사해 줘. 이미지는 생성하지 말고 텍스트만 출력해 줘.

[전승 속 유물 묘사]
(블루 페이지 개요·전승에서 재질·형태·봉인 묘사 발췌)

[레드 스토리]
(레드 페이지 스토리)
```

### 1단계 작성 체크포인트
- **삽화 + 전승 외형 이중 참조 (`illustration form + folklore uncanny details`)**: 고전 삽화에만 의존하면 양식화·생략된 원전 특징이 빠져 평범한 야생동물(하마·야크·악어·독수리 등)처럼 순화되기 쉽습니다. 반드시 **삽화의 전체 체형·구조**에 **블루 전승 텍스트의 구체적 해부학·재질 묘사**(예: 백택의 옆구리 눈, 베헤모스의 뼈 융기, 혼돈의 이목구비 부재·6족 4익)를 합쳐 추출합니다.
- **문화권·민속 기반 인종 고증 원칙**: 인격체·인면·반인반수 개체를 묘사할 때는 반드시 항목의 지역·문화권에 맞는 **인종, 피부 톤, 모발 특징**을 영문 프롬프트에 명시합니다(예: 아프리카 전승은 `West/Central African Black`, 동남아 전승은 `Southeast Asian`, 동아시아는 `East Asian / Japanese`, 남아시아는 `South Asian`, 중동은 `Middle Eastern` 등). 스토리의 `'창백한'` 같은 표현을 영어로 옮길 때 백인 기본값으로 빠지는 **`pale woman` 직역을 금지**하고, 해당 문화권 인종 명사 위에 핏기 없는·잿빛 상태어(`with ashen / bloodless / pallid [skin tone]`, 예: `West African Black woman with ashen dark-brown skin`, `Southeast Asian woman with bloodless olive-brown skin`)를 결합해 작성합니다.
- **뒷모습·원거리에서도 큰 해부학 구조 유지 & 거리별 묘사 해상도 상한선 (`Detail Ceiling by Distance`)**:
  - 뒷모습(`O4`)이나 원거리(`D1`) 장면에서도 평면 검은 덩어리로 무너지지 않도록 **머리(두개골·뿔·귀)·관절·다리·체형 덩어리** 같은 큰 해부학 구조 명사는 유지하되, 카메라 자동 줌인을 유발하는 미세·질감·근접 부위 묘사는 아래 거리 상한선을 엄격히 따릅니다.
  - **`D1 (원거리)`**: 전신 자세, 머리·사지 큰 비율, 옷자락/털 덩어리, 구조물 대비 크기만 묘사합니다. 얼굴 이목구비·손발가락·피부 결·창문 내부 인물 등 근접 부위 묘사는 금지합니다.
  - **`D2 (원경~중거리)`**: 전신 동작, 사지·관절 큰 구조, 지면 접촉 그림자까지만 허용합니다. **`skin/fur/scale texture` 같은 피부·털·비늘 질감 단어**, `knuckles`, `forearms`, `facial details`, `eyes`, `inside window` 등 근접 유도 명사, 그리고 미디엄샷 어텐션을 끄는 `mid-distance`·`middle ground` 표기를 금지합니다. *(백택의 옆구리 눈·외눈박이처럼 원전 핵심 해부학 자체가 '눈'인 예외 항목은 `D2`에서 큰 형태 위주로 두거나 스토리 맥락에 맞게 `D3`로 처리합니다.)*
  - **`D3·D4 (근거리·초근접)`**: 직접 습격·접촉 스토리에 한해 세부 피부·털·비늘 질감과 근접 부위 묘사를 허용합니다.
- **현장 비교 기준물 선행 배치 (`Scale Anchor before animal noun`)**: `거대한 늑대`·`작은 요괴`처럼 쓰면 모델이 동물 기본 크기로 되돌립니다. 반드시 `"2차선 도로 폭을 가로막고 가로등 절반 높이까지 솟은 사족 짐승(늑대형 두개골…)"`, `"자동차 타이어·현관 계단 한 단보다 작은 생물체"`처럼 **구조물 대비 크기 비교를 먼저 선언**하고 동물 유사 묘사는 뒤로 보냅니다.
- **동작 강도 3단계(`M1~M3`, 스토리 우선) & 피사체·촬영자 비협응 원칙 (`Uncoordinated Subject & Camera`)**: 엔티티는 스토리대로 얼마든지 역동적으로 자기 행동을 수행하되, **촬영자와 합을 맞추지 않고 각자 따로 행동**하는 상태(직접 습격이 아니라면 `unaware of the observer`)를 우선합니다. 동작 강도는 반드시 레드 스토리가 묘사하는 실제 행동을 최우선으로 **M1 정지·잠복 / M2 무심한 이동·몰두 / M3 급박한 질주·도약·습격**으로 나누며, `M2·M3`에서는 `standing`/`sitting`/`posing` 같은 정지 동사와 카메라를 향해 합 맞춘 포즈 대신 **각자 움직이다 영상 녹화 중 어색하게 멈춘 1프레임**으로 묘사합니다(`M3`에서도 영화적 패닝 금지, 고정·떨리는 시점 유지).
- **카메라(`C1~C7`)·조명(`L1~L4`)·전경(`F1~F3`)·거리(`D1~D4`)·구도(`A~E`) 선택 (스토리 우선)**: 비율은 고정 순환 의무가 아닌 참고 지표입니다. 레드 본문에서 카메라 표현을 뺐더라도 장소·상황·화자에 가장 자연스러운 촬영 매체(`C1~C7`)와 조명·시간대(`L1~L4`, 무플래시 환경광 우선 권장)를 반드시 지정하며, 최근 생성 이미지들과 지나치게 겹치지 않는지 확인합니다. 일반 목격·관측은 `D1·D2` 중심, `D3·D4`는 직접 습격·상호작용 장면에만 사용합니다(`F3`은 1인칭 목격 조건부·손/신체 노출 엄금).
- **비개체 유형에 인격체·괴물 및 SF/VFX 금지**: `현상`, `장소`, `유물`, `잔해` 항목은 원전 설정을 깨면서 억지로 사람형 신·크리처·레이저 광선·발광 룬/발자국을 끼워 넣지 않습니다.
- **1단계 금지어 (판타지·RPG·평면 합성·정지 포즈·백인 기본값·근접 줌인 유도 배제)**: `드래곤`, `몬스터`, `판타지 뿔`, `마법 빛`, `자체 발광하는 마법/네온 눈`(※ 광원 노출로 반사되는 자연 안광은 허용), **`silhouette`(실루엣)**, **`jagged`(들쭉날쭉한/톱니 같은)**, **`figure`(형체/인영)**, 인종 표기 없는 단독 **`pale woman`**(및 동적 스토리의 **`standing` / `sitting` / `posing`**), 그리고 **`D1·D2`에서의 `mid-distance`/`middle ground` 표기, 질감 줌인 유도어(`skin/fur/scale texture`), 근접 유도 명사(`knuckles`, `forearms`, `facial details`, `eyes`, `inside window`, 손발가락·피부 결)**는 평면 그림자·연출된 마네킹·문화권 불일치·자동 줌인(근경/미디엄샷 당겨짐)을 유발하므로 사용하지 않습니다. 대신 `D1·D2`는 `큰 체형·관절·덩어리·접지 그림자` 위주로, `D3·D4`는 `젖은 털과 거친 가죽`, `창백한 피부와 뒤틀린 근육`(영문은 `East Asian / West African / Southeast Asian ... with ashen / bloodless / pallid [skin tone]`), `기형적 각질·뼈 융기`, `비대칭 움직임`, `탄화된 지층`, `과노출 플레어`, `부식된 청동·응고된 침전물` 등 **실제 자연·해부학·문화권 고증·물리 질감 명사**로 치환합니다.
- **1인칭 현장 시점 유지**: 화면 안에 촬영자 외 다른 사람이 포즈를 취하고 서 있는 3인칭 영화 스틸컷 구도를 쓰지 않습니다.

---

## 2단계: 최종 아날로그/현장 관측 이미지 생성 (`4:3`)

1단계에서 얻은 `[대상/현상 묘사]`와 해당 항목의 `[스토리]`, 아래 선택 가이드에서 스토리·원전에 맞게 고른 `[카메라·매체 지정]`, `[조명·시간대 지정]`, `[구도 지정]`, `[전경 지정]`, `[거리 지정]`, `[동작 강도 지정]`, `[방향·행동 지정]`, `[크기 기준]`, 그리고 정본 `[고정 스타일]`을 결합해 **`4:3` 비율(`1200×896` 또는 `1200×900`)**로 이미지를 생성합니다. *(아래 `%` 수치는 절대 생성 의무가 아닌 참고 비율입니다.)*

- **카메라·매체 선택 가이드 (`[카메라·매체 지정]`에 아래 7종 중 스토리의 장소·상황·화자에 가장 자연스러운 1종 명시 — 본문에 장비 언급이 없더라도 반드시 1종을 골라 카메라 획일화를 방지한다)**
  - **C1. 1인칭 야간 스마트폰 / 구형 디지털카메라 (`handheld digicam / night smartphone`, 이동형·컬러)**: *보행 목격·산행·골목·해변·실내 탐사.* `2000년대 구형 디지털카메라 또는 저사양 스마트폰의 핸드헬드 캡처. 거친 고감도 색 노이즈, 초점 이탈, 어설픈 디지털 줌 뭉개짐, 손떨림 블러와 좁은 다이내믹 레인지로 현장감을 낸다(low-end 2000s handheld digicam / smartphone capture, coarse chroma noise, missed autofocus, grainy digital zoom mush, nervous handheld motion blur, poor dynamic range).`
  - **C2. 구형 핸드헬드 캠코더 / 35mm·일회용 필름 (`vintage camcorder / disposable 35mm film`, 이동형·아날로그 컬러)**: *유품 필름·과거 탐사·숲길·어선·등대·사원 조사.* `구형 아날로그 캠코더 테이프 또는 일회용 35mm 필름 인화 컷. 굵은 필름 그레인, 바랜 저채도 색감, 미세한 아날로그 색 번짐을 적용한다(vintage handheld VHS/MiniDV camcorder frame or expired disposable 35mm film print, thick film grain, faded muted analog color cast; ※ 직광 플래시는 L4 선택 시에만 적용).`
  - **C3. 바디캠 / 헬멧 액션캠 (`bodycam / helmet action cam`, 이동형·컬러)**: *구조대·소방·순찰·동굴·폐광·발굴 현장 투입.* `가슴·헬멧 높이의 초광각 바디캠/액션캠 시점. 미세한 어안 배럴 왜곡, 급박한 이동에 따른 흔들림을 적용한다(chest- or helmet-mounted bodycam / rugged action cam footage, wide-angle barrel distortion, urgent unsteady movement; ※ 헤드램프/손전등 직광은 L4 선택 시에만 적용).`
  - **C4. 차량 블랙박스 (`car dashcam`, 이동형·컬러 · 도로/차량 한정)**: *도로·임도·교량·해안도로·광장 주차 차량(남용 금지).* `낮은 대시보드 고정 시점의 구형 차량 블랙박스 영상. 앞유리 빗물·얼룩·미세한 내부 반사, 전조등 원뿔형 과노출과 가로등 할레이션을 적용한다(low dashboard-mounted old car dashcam footage through a rain-streaked or smudged windshield, subtle glass glare, blown-out headlight cones, heavy streetlight halation).`
  - **C5. 고정형 방범 CCTV (`mounted security CCTV`, 고정형·저채도 컬러 또는 흑백)**: *골목·상가·항만·유적 출입구·복도·야적장.* `높은 벽면·기둥에 고정된 구형 감시 카메라 시점. 카메라 흔들림 없이 짙은 주변부 비네팅, 미세한 광각 배럴 왜곡, 기존 현장광 기반 암부 압축을 적용한다(high-mounted static security CCTV footage, muted desaturated color or monochrome, NO camera motion blur, heavy dark peripheral vignetting, subtle barrel distortion, crushed blacks).`
  - **C6. 무인 야간 적외선 트레일캠 (`unmanned IR trail camera`, 고정형·IR 무채색)**: *숲속 빈터·임도·습지·묘지·야생 관찰 구역.* `나무·말뚝에 고정된 무인 야간 적외선 트레일캠 컷. 약한 내장 IR 플래시가 가까운 지면·풀숲만 하얗게 날리고 너머는 깊은 암부로 떨어지는 회갈색/흑백 톤으로 처리하되, 피사체 표면의 IR 반사광과 접지 그림자를 유지한다(static tree-mounted unmanned infrared trail camera shot, monochrome/grey-brown IR tone, weak built-in IR flash blowing out nearest foreground ground into clipped white while far background drops into crushed blacks, IR surface sheen and grounded shadow on subject).`
  - **C7. 항공/수중/열화상 특수 관측 장비 (`aerial drone / underwater ROV / industrial FLIR`, 조건부 특수)**: *드론은 지상·고정 시점으로 담기 어려운 거대 호러 개체·초거대 현상(해상·화산·고산·대형 괴수 등) 관측 한정(일반 체급 개체·근접 조우·단순 수색에는 사용 금지); ROV·열화상은 심해·빙하·온도 대비 핵심 항목 한정.* `스토리에 맞춰 저화질 정찰 드론 하향 컷, 수중 ROV 탐조등 탁류 컷, 또는 구형 저해상도 산업용 열화상 컷(SF HUD·네온 금지) 중 하나를 선택한다(conditional specialist capture: low-res recon drone overhead/telephoto frame for colossal/giant horror subjects only, murky underwater ROV spotlight frame, or coarse low-res industrial FLIR thermal footage with NO sci-fi HUD).`

- **조명·시간대 선택 가이드 (`[조명·시간대 지정]`에 아래 4종 중 스토리에 가장 자연스러운 1종 명시 — `L1~L3` 무플래시 환경광을 우선 권장해 모든 사진이 '칠흑 밤 + 직광 플래시'로 획일화되는 것을 방지한다)**
  - **L1. 흐린 주간·폭우·안개 (`overcast daylight / storm / fog`, 무플래시 · 참고 ~25%)**: *우림·산악·해안·유적·설원·대형 개체(`S1·S2`) 목격에 적극 권장.* `카메라 플래시 없이 흐린 낮의 회색빛·비안개·눈보라 속 저채도 확산광으로 촬영한다. 어두운 밤 대신 칙칙한 구름·안개 대비 저하·저화질 센서 뭉개짐만으로 불길한 현장감을 형성한다(camera flash OFF, overcast daylight / heavy rain / dense fog, flat washed-out muted colors, hazy low contrast, coarse low-res sensor grain, NO artificial flash or spotlight).`
  - **L2. 새벽·황혼 박명 (`blue-hour twilight / overcast dusk`, 무플래시 · 참고 ~25%)**: *야외 원경(`D1·D2`)·빙하·습지·목초지·은밀한 목격에 적극 권장.* `해 뜨기 직전이나 해 진 직후의 어스름한 푸른·회색 박명만으로 촬영한다. 촬영자가 불을 켜서 위치를 드러내지 않고도 피사체 전신 윤곽과 지면 그림자가 어슴푸레 읽힌다(camera flash OFF, dim blue-hour twilight / overcast dusk, natural fading sky light only, NO camera flash, NO artificial spotlight, subject half-swallowed by gloom and coarse grain).`
  - **L3. 기존 현장 인공광 (`existing ambient practical light only`, 무플래시 · 참고 ~30%)**: *폐병원 복도·골목·부두·주차장·마을 외곽·실내.* `카메라 플래시를 끄고 그 자리에 원래 켜져 있던 희미한 빛(복도 끝 천장등, 먼 가로등, 항만 투광기, 창문 불빛, 차량 전조등 끝자락)만으로 촬영한다(camera flash OFF, existing dim ambient practical light only — flickering hallway ceiling bulb, distant streetlight, or lit window — NO on-camera flash, observer remains hidden in shadow).`
  - **L4. 카메라 직광 플래시 / 손전등 (`on-camera flash / flashlight`, 선택적 사용 · 참고 ~20%)**: *동굴·지하·폐가·야간 수로·`S3·S4` 근거리 돌발 조우 등 빛이 전혀 없는 폐쇄 공간이나 스토리에 자연스러울 때만 선택.* `구형 카메라 직광 플래시 또는 손전등이 가까운 피사체와 바닥만 거칠게 밝히고 그 너머는 깊은 암부로 급격히 떨어지게 처리한다(harsh direct on-camera flash or handheld flashlight beam in total darkness, strong light falloff into crushed blacks beyond the foreground).`

- **구도 선택 가이드 (`[구도 지정]`에 아래 5종 중 스토리·환경에 맞는 1종 명시)**
  - **A. 좌측 배치**: `피사체는 화면 왼쪽 1/3 지점에 두고, 오른쪽은 빈 공간(어둠·안개·길·수면)으로 열어 둔다.`
  - **B. 중앙 소실점**: `길·복도·숲길·계곡이 모이는 화면 중앙 소실점 축에 배치하고, 주변 공간과 어둠이 자연스럽게 이어지게 둔다.`
  - **C. 상단 로우앵글**: `카메라가 낮은 지면에서 위를 올려다보며, 피사체는 화면 상단~좌상단(지붕·능선·전신주·하늘)에 걸치고 아래쪽은 현장 지면·하늘·안개로 둔다.`
  - **D. 하단 하이앵글**: `높은 곳에서 아래를 내려다보는 각도로, 피사체는 화면 하단~좌하단(수면·구덩이·골목·계단 아래)에 두고 위쪽은 어두운 지면·물결·현장 구조로 둔다.`
  - **E. 우측 배치**: `피사체는 화면 오른쪽 1/3 지점에 두고, 왼쪽은 빈 도로·숲·어둠으로 열어 둔다.`

- **전경 선택 가이드 (`[전경 지정]`에 아래 3단계 중 스토리·시점에 맞는 1종 명시 — 고정 순환 금지, 데마이 클리셰 과잉만 경계)**
  - **F1. 개방 시야 (`open`, 참고 ~50%)**: `전경 오브젝트나 가림막 없이 탁 트인 여백으로 시야를 완전히 열어 두고, 의도적 저노출·디지털 줌 뭉개짐·손떨림 블러만으로 공포감을 형성한다(completely open unobstructed view with NO foreground framing objects, dread driven purely by low-light underexposure, grainy digital zoom mush, and camera shake).`
  - **F2. 미세 스침 전경 (`grazing`, 참고 ~30%)**: `화면 모서리 5~10% 이내에만 풀잎·솔가지·뱃전·난간 귀퉁이가 아웃포커싱으로 살짝 걸리는 수준으로만 둔다(minimal out-of-focus grazing edge element like grass tips, pine needles, boat gunwale, or railing corner occupying at most 5–10% of frame edge, NOT a heavy framing mask).`
  - **F3. 은폐 훔쳐보기 전경 (`peeking`, 참고 ~20% · 조건부 사용)**: **※ 1인칭 현장 목격 스토리에만 조건부 사용, 전경에 촬영자의 손·신체 노출 엄금.** `화면 가장자리 18~28%를 어두운 나무 줄기·기둥·문틀·차량 A필러로 가리고 그 뒤에서 몰래 훔쳐보는 구도로 잡는다(clandestine peeking view behind a dark tree trunk, pillar, doorframe, or car A-pillar covering 18–28% of one frame edge; strictly first-person field sightings only, STRICTLY NO observer hands or body parts in foreground).`
    - **※ `F3 + D1·D2` 거리 분리 및 광원 낙차 보강**: 전경 가림막과 피사체 사이의 넓은 빈 지면 거리를 명시하고, 약한 손전등/IR 광원이 가까운 전경 바닥·갈대만 과노출시키고 피사체에는 멀리서 희미하게 닿도록 지정한다: `A long, wide stretch of empty foreground terrain lies between the dark foreground tree/pillar and the distant subject. Weak flashlight or built-in IR lamp blows out only the nearest foreground ground/reeds into clipped white while reaching the subject dimly from afar.`

- **거리감 선택 가이드 (`[거리 지정]`에 아래 4단계 중 1종 명시 — 일반 목격은 D1·D2 중심, D3·D4는 직접 습격·상호작용 스토리에만 조건부 사용 / `D1·D2`는 추상 미터 수치·질감 단어·`NO medium shot` 같은 부정문 대신 `24mm 초광각 + 하단 절반 빈 지면 + 비발광 개입 기준물 + 상단~중앙 멀리 작은 전신` 긍정 구도 토큰으로 원근을 강제한다)**
  - **D1. 원거리 잠복·감시 (`far`, 세로 신장 8~12% · 참고 ~40%)**: `24mm 초광각 원경 구도로 화면 하단 2/3를 광활한 빈 지형·어둠·안개·수면으로 채우고, 바위·나무·능선·전봇대 등 비발광 기준물이 원근으로 멀어지는 저편 상단~중앙 원경에 아주 작은 전신으로 숨어 있거나 스쳐 지나간다(24mm ultra-wide establishing landscape shot, vast empty dark terrain/fog/water filling the lower two-thirds of the frame, multiple distant trees/boulders/fences/landmarks receding into the background, tiny full-body physical creature standing far back near the horizon or upper-middle distance, dimly lit physical bulk partially swallowed by fog and ambient shadow with a faint grounded contact shadow, NOT a flat black cutout).`
  - **D2. 원경~중거리 조우 (`wide-mid`, 세로 신장 18~25% · 참고 ~40%)**: `24mm 초광각으로 뒤로 물러선 환경 샷으로, 화면 하단 절반 전체를 빈 도로·진흙·설원·지면으로 채우고 카메라와 피사체 사이에 배경에 맞는 비발광 개입 기준물(야생·빙하·숲은 rocks, boulders, snowbanks, fallen logs, bushes, tree trunks / 도로·도심은 utility poles, guardrails, fences, parked cars; 조명이 없는 자연 배경에 streetlights 기재 지양)을 끼워 원근 깊이를 강제한다. 피사체는 화면 상단~중앙 1/3 지점에 작은 전신과 바닥 접지 그림자 위주로 배치한다(24mm ultra-wide pulled-back environmental shot, vast empty dark road/ground/mud/snow filling the entire lower half of the frame, intervening non-luminous landmarks like boulders, bushes, tree trunks, fences, or parked cars receding into depth, small full-body physical creature positioned far back in the upper-middle third of the frame with a grounded contact shadow, dimly lit physical form half-swallowed by darkness and coarse grain, NOT a flat dark cutout).`
  - **D3. 근거리 대치·습격 (`near`, ~2~5m · 면적 35~50% · 조건부 참고 ~15%)**: **※ 스토리상 촬영자가 직접 습격·추격당하거나 가까이 대치·상호작용하는 경우에만 사용(단순 목격·원격 CCTV·트레일캠 관측에는 자제).** `피사체는 바로 앞 수풀·골목 모퉁이·문틀·차창 너머 등 근거리(화면 면적 35~50%)에 가까이 붙어 촬영자와 직접 대치·접촉하는 긴박한 거리다. 손전등·플래시 과노출과 심한 초점 이탈·강한 손떨림 블러로 황급히 찍힌 현장감을 살린다(close-range direct encounter or attack, harsh flashlight falloff, rushed handheld framing, heavy motion blur).`
  - **D4. 초근접 덮침·충돌 (`imminent`, ~0.8~2m · 면적 50~70% · 조건부 참고 ~5%)**: **※ 스토리상 개체가 촬영자·렌즈를 향해 직접 덮쳐 들거나 물리적 습격·접촉이 벌어지는 찰나에만 예외적으로 사용(일반 목격 스토리 금지).** `피사체가 카메라 코앞을 덮치거나 프레임 안으로 급격히 들이닥치는 습격의 찰나다(화면 면적 50~70%). 정면 대칭 포즈가 아니라 심하게 기울어진 카메라 각도(dutch tilt), 프레임 가장자리 치우침, 강한 플래시 백화·심한 모션 블러와 아웃포커싱으로 도망치거나 덮침당하는 순간 셔터가 눌린 듯 포착한다(imminent attack/contact right next to the lens, tilted chaotic handheld angle, blown-out flash, heavy motion blur, NOT a centered posed portrait).`

- **동작 강도 지정표 (`[동작 강도 지정]` — 스토리 우선 원칙 필수: 반드시 해당 항목의 레드 스토리가 묘사하는 실제 행동을 최우선으로 따른다)**
  - **M1. 정지·잠복 (`static / lurking`)**: *스토리가 '묵묵히 지켜봄·매달림·웅크림' 등 정지 위주일 때만 사용.* `정지 자세를 유지하되, 의도적 저노출·비대칭 여백·짙은 비네팅으로 정지된 압박감을 형성한다(static lurking/watchful presence held in deliberately underexposed low-light, asymmetric negative space, and heavy dark vignetting).`
  - **M2. 무심한 이동·몰두 (`casual motion / absorbed`)**: *스토리가 '배회·물러남·물속으로 미끄러짐·사체 끌기' 등 중간 동세일 때 사용.* `standing`/`sitting`/`posing` 같은 정지 동사와 연출된 포즈를 금지하고, `혼란스러운 영상 녹화 중 중간 움직임 한가운데서 어색하게 일시정지된 1프레임으로 처리한다(accidental single frame paused mid-motion from a chaotic video recording — awkward, uncomposed, NOT a composed photograph, NO standing/sitting/posing verbs).`
  - **M3. 급박한 질주·도약·습격 (`violent burst / lunge / flight`)**: *스토리가 '질주·이륙·도주·직접 습격' 등 과격한 움직임을 묘사할 때 사용.*
    - **※ M3 비협응 포착 규칙 (`Uncoordinated Burst`)**: 피사체의 동작 자체를 정적으로 위축시키지 않고 스토리대로 격렬하게 움직이게 두되, **카메라가 그 움직임과 합을 맞춰 따라가는 영화적 패닝**을 쓰지 않는다. `카메라는 고정되거나 겁에 질려 떨리는 1인칭 시점(또는 무인 CCTV·블랙박스 시점)으로 자기 할 일을 할 뿐 피사체를 매끄럽게 추적하지 않으며, 그 앞을 피사체가 강한 모션 블러·물보라·눈보라와 함께 급격히 가로지르거나 프레임 밖으로 반쯤 튕겨 나가는 찰나를 어색하게 일시정지된 1프레임으로 포착한다(uncoordinated subject and camera — camera stays fixed or nervously trembling without tracking or framing the creature's peak pose, STRICTLY NO cinematic tracking pan or shared choreography; the creature itself moves dynamically and violently on its own agenda with heavy motion blur, water spray, or blowing snow as it bolts or lunges partially out of frame in an accidental paused video frame).`

- **방향·행동 선택 가이드 (`[방향·행동 지정]` — '피사체·촬영자 비협응' 원칙 우선 적용)**
  - **'피사체·촬영자 비협응' 원칙 (`uncoordinated subject and camera` / `unaware of the observer` 우선)**: 엔티티는 스토리대로 자기 목적에 몰두해 자연스럽고 역동적으로 행동하고, 촬영자(카메라)는 그와 합을 맞추지 않은 채 각자 따로 움직이거나 고정되어 우연히 포착하는 구도를 우선한다. (직접 습격·대치 스토리가 아니라면 촬영자의 존재를 모른 채 자기 행동에 몰두한 상태를 유지한다.)
  - **O1. 앞모습·대치 (`front / three-quarter facing`, 직접 습격·불시 대치 위주 참고 ~20%)**: `피사체가 촬영자 방향(정면 또는 비스듬한 3/4 앞모습)으로 다가오거나 불시에 시선이 마주친다. 연출된 포즈가 아니라 현장 조명과 흔들림 속에 어색하게 포착된다(front or three-quarter view caught abruptly in the field, uncomposed candid moment, NOT a posed portrait).`
  - **O2. 옆모습·횡단 (`side profile`, 참고 ~30%)**: `피사체는 촬영자를 의식하지 않은 채 옆모습(측면)으로 길·수면·숲·복도를 가로질러 이동하거나 스쳐 지나간다(unaware of the observer, candid side profile caught mid-stride across the frame).`
  - **O3. 고개 숙임·몰두 (`looking away / absorbed`, 참고 ~30%)**: `피사체는 촬영자의 존재를 모른 채 땅·물·벽·사냥감 등을 향해 고개를 숙이거나 자기만의 기괴한 행동에 몰두해 있다(unaware of the observer, head turned away or lowered toward ground/water/object, absorbed in its own eerie behavior).`
  - **O4. 뒷모습·멀어짐 (`back / three-quarter rear`, 참고 ~20%)**: `피사체는 촬영자를 의식하지 않은 채 등과 뒤통수·해부학적 특징을 보이며 어둠·안개·숲·복도 안쪽으로 멀어져 간다(unaware of the observer, seen from behind or three-quarter rear view moving away into darkness/fog, clear anatomical head/skin/limbs still readable).`

- **크기 기준표 (`[크기 기준]`에 전승 체급에 맞는 1종을 선택하고, 현장의 실제 비교 사물을 괄호 안에 구체화 — 동물 기본 크기로의 축소·확대 방지)**
  - **S1. 초대형 (`colossal`, 10m+ · 건물·숲·선박급)**: `피사체의 실제 체급은 소나무 숲 꼭대기·송전탑·2층 건물 지붕·어선 선체를 압도하는 초대형 규모다. 지면 낮은 눈높이에서 올려다보며, 하단에 작은 나무·전봇대·차량·방파제 같은 비교 기준물이 함께 걸려 압도적인 실물 크기가 즉시 체감된다(colossal scale towering over pine trees/utility poles/two-story roofs/fishing boat, human ground-level upward perspective with visible small everyday landmarks for true scale, NOT normal animal size).`
  - **S2. 대형 (`large`, 3~6m · 차량·도로급)**: `피사체의 실제 체급은 어깨 높이가 SUV 지붕·단층 처마·가로등 기둥 절반에 닿고 2차선 도로 폭을 가로막는 대형 규모다. 현장 구조물(주차된 차·도로 차선·표지판·문틀)과의 비율 차이가 뚜렷하게 드러난다(massive creature as tall as an SUV roof or single-story eaves and spanning a two-lane road, clear size contrast against road markings/signs/vehicles, NOT normal wildlife size).`
  - **S3. 인간급 (`human-scale`, 1.5~2.2m)**: `피사체의 실제 체급은 성인 키와 비슷하거나 현관 문틀·복도 천장에 머리가 닿을 정도의 인간 규모다. 문틀·가로등·벽면 스위치·주차 차량과의 비율이 실제 사람 크기에 맞는다(human-sized scale matching a doorway frame or standing adult height against nearby walls/cars).`
  - **S4. 소형 (`small`, 20~80cm · 무릎·신발급)**: `피사체의 실제 체급은 자동차 타이어·현관 계단 한 단·보도블록 두 장 폭보다 작은 소형 생물이다. 서 있는 성인의 눈높이(약 1.6m)에서 바닥을 내려다보는 각도로 촬영해, 주변 풀잎·자갈·신발·타이어·계단 대비 작고 앙증맞으면서도 기괴한 실물 크기가 분명히 드러난다(small creature smaller than a car tire or a single concrete stair step, photographed from standing adult eye-level looking down so pavement tiles/gravel/grass blades clearly show its small true scale, NOT zoomed-in giant monster).`

- **영문 프롬프트 조립 규칙 — 고화질 보정 억제 & 거리감 잠금 (샌드위치 어순 고정)**
  - 세부 고증·구도 묘사가 길어지면 이미지 생성기가 **4K 시네마틱 호러 영화 스틸·스튜디오 필라이트**로 자동 보정하거나 피사체를 근경으로 당겨 버린다. 최종 영문 프롬프트는 반드시 아래 **3단 샌드위치 어순**으로 조립해 고화질 보정과 자동 줌인을 원천 차단한다:
    1. **맨 앞 (오프닝 — 매체 한계·초광각 화각·광학 결함 최우선 선언)**: `144p–360p low-resolution compressed frame`과 매체 선언 직후에 **`24mm ultra-wide establishing landscape shot`**(`D1`) 또는 **`24mm ultra-wide pulled-back environmental shot`**(`D2`)을 선행 배치하고, 이동형 매체의 강한 모션 블러·초점 이탈·디지털 줌 뭉개짐(또는 고정형 매체의 짙은 비네팅·미세한 배럴 왜곡)과 극단적 저노출(`deliberately underexposed low-light`)을 이어 선언한다.
    2. **중간 (본문 — 하단 빈 지면 + 비발광 개입 사물 선행 후 핵심 명사구 압축 배치)**: `D1·D2`에서는 피사체 묘사보다 **`vast empty dark road/ground filling the entire lower half of the frame` + 배경에 맞는 비발광 개입 기준물(`beyond boulders / tree trunks / bushes / fences / parked cars`)**을 먼저 배치해 원근 깊이를 고정한 뒤, 화면 상단~중앙 1/3의 작은 전신(`small full-body creature in the upper-middle third`)과 인종·체급(`S1~S4`)·동작 강도(`M1~M3`)·전경(`F1~F3`)·구도(`A~E`)·방향(`O1~O4`)을 **간결한 핵심 명사구**로 압축해 넣는다.
    3. **맨 뒤 (클로징 — 암부 잠식·고화질 배제 & 긍정 원근 재강조; 할레이션은 실제 광원 컷 한정)**: 피사체 절반 이상이 어둠과 거친 노이즈에 잠식되는 암부 압축(`over half of subject swallowed by crushed shadow and coarse grain`), 시네마틱/4K/스튜디오 필라이트·선명함 배제(`NO 4K sharpness, NO cinematic horror movie still, NO studio fill light`)와 함께, **`D1·D2`에서는 긍정 원근 문구(`vast empty environmental depth, small distant physical bulk`)**를 마지막에 다시 못 박는다. *(※ `strong lens halation`은 가로등·전조등·창불 등 실제 광원이 화면에 존재하는 컷에서만 포함하고, 광원이 없는 빙하·야생·동굴·유적 컷의 영문 프롬프트에서는 생략해 가짜 스포트라이트 생성을 방지한다.)*
  - **미시 디테일 과잉 묘사 금지**: 피부 결(모공·주름), 깃털 가닥 디테일, 옷 주름, 물방울 반사 등 고화질 선명도를 유도하는 미시 수식어를 길게 늘어놓지 않고, **어둠·블러·압축 노이즈에 반쯤 뭉개진 윤곽과 거친 질감** 위주로 짧게 작성한다(`D1·D2`에서는 `skin/fur/scale texture` 자체도 생략).

```text
[대상/현상 묘사]
(1단계 과정을 통해 나온 프롬프트)

[스토리]
(레드 페이지 스토리)

[카메라·매체 지정]
(위 C1~C7 중 스토리의 장소·상황·화자에 가장 자연스러운 1종 명시 — 본문에 장비 언급이 없더라도 반드시 1종 선택)

[조명·시간대 지정]
(위 L1~L4 중 스토리에 가장 자연스러운 1종 명시 — L1~L3 무플래시 환경광 우선 권장, L4 직광 플래시/손전등은 빛 없는 폐쇄 공간·돌발 조우에 선택적 사용)

[구도 지정]
(위 A~E 5종 구도 중 하나)

[전경 지정]
(위 F1~F3 중 스토리·시점에 맞는 1종 선택; F3는 1인칭 현장 목격에만 조건부 사용, 손/신체 노출 엄금)

[거리 지정]
(일반 목격·관측은 위 D1·D2 중 선택 / 스토리상 직접 습격·접촉·상호작용이 있을 때만 D3·D4 사용)

[동작 강도 지정]
(스토리 우선 원칙에 따라 레드 스토리의 실제 행동 기준으로 위 M1·M2·M3 중 하나를 선택 — M3는 영화적 패닝 금지, 고정·떨리는 시점 유지 / 비개체 항목은 생략)

[방향·행동 지정]
(개체 항목은 위 O1~O4 중 하나를 선택 — 직접 습격이 아니라면 unaware of the observer 우선 / 비개체 항목은 생략)

[크기 기준]
(개체 항목은 전승 체급에 맞춰 위 S1~S4 중 하나를 선택하고 현장 비교 사물을 명시 / 비개체 항목은 생략)

위 [스토리]에서 장소·건축 구조·기상·빛·촬영 시점만 추출하고(촬영 장비나 카메라 본체·촬영자 손/신체는 화면 안에 노출하지 않음), [대상/현상 묘사]의 장면을 반드시 [카메라·매체 지정], [조명·시간대 지정], [구도 지정], [전경 지정], [거리 지정], [동작 강도 지정], [방향·행동 지정], [크기 기준], 그리고 [고정 스타일]로 생성해 줘.

[고정 스타일]
[샌드위치 어순 & 미시 디테일 억제] 최종 영문 프롬프트는 반드시 **① 오프닝(144p–360p 저해상도·`[카메라·매체 지정]`(`C1~C7`)·`[조명·시간대 지정]`(`L1~L4`, `L1~L3`은 `camera flash OFF` 명시) 선언 직후 `24mm ultra-wide establishing/pulled-back environmental shot`[D1·D2]·광학 결함) → ② 본문(`vast empty dark road/ground filling the entire lower half of the frame` + 비발광 개입 기준물[D1·D2] 선행 후 상단~중앙 1/3의 작은 전신과 인종·체급·M1~M3·F1~F3·A~E 핵심 명사구 압축) → ③ 클로징(어둠·안개·거친 노이즈 잠식·4K/시네마틱/스튜디오 필라이트 배제 + D1·D2 컷은 긍정 원근 문구 `vast empty environmental depth, small distant physical bulk` 재강조; 할레이션은 실제 광원이 있는 컷에서만 추가)** 3단 순서로 조립한다. 피부 결·깃털 가닥·옷 주름·물방울 반사 같은 미시 디테일 과잉 수식을 금지(`D1·D2`는 `skin/fur/scale texture` 자체도 생략)하고, 어둠·안개·블러·압축 노이즈에 반쯤 뭉개진 윤곽과 거친 형태 위주로 짧게 작성한다(assemble English prompt in strict 3-part sandwich order: Opening low-res media [C1–C7] + lighting/time [L1–L4, explicitly state camera flash OFF for L1–L3] + 24mm ultra-wide establishing/pulled-back shot [D1/D2] + optical degradation -> Compact body starting with vast empty lower-half ground and receding non-luminous landmarks [D1/D2] before small upper-middle-third full-body subject noun phrases -> Closing subject half-swallowed by shadow/fog/coarse grain, NO 4K sharpness, NO cinematic horror movie still, NO studio fill light, NO hyper-crisp micro-details like skin pores, feather strands, fabric folds, or crisp water droplets; add strong lens halation ONLY when a real light source like streetlights/headlights/window exists in the story, and omit halation in unlit wilderness/glacier/cave/ruin shots so the model does not invent fake spotlights; for D1/D2 cuts reinforce vast empty environmental depth, small distant physical bulk).
[최우선 광학 한계] 2000년대 구형 디지털카메라·저사양 스마트폰·구형 캠코더·일회용 필름·바디캠·블랙박스·무인 CCTV로 찍힌 **실제 열화 원본 캡처**. 좁은 다이내믹 레인지(poor dynamic range), 거친 고감도 입자(coarse grain), 암부 색 노이즈(chroma noise), 저화질 JPEG/VHS 압축 뭉개짐을 기본 적용한다. **`L2~L4`(박명·야간)에서는 의도적 저노출과 깊은 암부(`deliberately underexposed low-light, crushed blacks`)를 적용하고, `L1`(흐린 주간·안개)에서는 억지 암부 대신 흐린 저채도·안개 대비 저하(`flat washed-out muted colors, hazy low contrast`)**로 처리한다. **※ 하이라이트 클리핑(`clipped white highlights`)과 강한 렌즈 할레이션·역광 번짐(`strong lens halation, hazy backlight bloom`)은 화면에 가로등·전조등·창불·카메라 플래시 같은 실제 광원이 존재하는 컷에만 조건부 적용**하고, 광원이 없는 빙하·야생·동굴·유적 컷에서는 영문 프롬프트에서 생략한다(가짜 투광기·스포트라이트 생성 방지).
[매체별 광학 열화 이원화 — `[카메라·매체 지정]`(`C1~C7`)에 따라 아래 둘 중 하나를 반드시 선택 적용]
- 이동형 매체(`C1~C4`, 및 이동형 `C7` 드론/ROV): 화면 전체(배경+피사체 공통)를 덮는 **강한 방향성/방사형 모션 블러·떨리는 손떨림·심한 초점 이탈·어설픈 디지털 줌 뭉개짐·기울어진 수평**을 적용한다(heavy directional/radial or nervous trembling motion blur across entire frame, severe missed autofocus, grainy digital zoom mush, off-level horizon, 144p–360p captured-frame feel).
- 고정형 매체(`C5~C6`, 및 고정형 타임랩스): 불필요한 카메라 모션 블러 대신 **짙은 주변부 비네팅·미세한 광각 배럴 왜곡·저노출 암부 압축**을 적용한다. 인공 조명이 있는 도심·시설(`C5` CCTV)에 한해 `underexposed single practical light`를 쓰고, 야생·빙하·야외(`C6`·자연 고정)에서는 인공 조명 기둥 없이 **자연 확산광(달빛·눈 반사광·흐린 박명) 또는 내장 IR**만 사용한다(static mounted camera, heavy dark peripheral vignetting, subtle barrel distortion, crushed dark perimeter; use `underexposed single practical light` ONLY for lit urban/facility C5 CCTV, and natural ambient moonlight/overcast gloom or built-in IR for unlit wilderness).
[절대 금지] 자체 발광 마법·SF VFX(레이저·네온처럼 스스로 빛나는 눈·발광 발자국·마법 오라·레이저 광선; ※ 야간 전조등·손전등·IR 노출에 반사되는 자연스러운 물리 안광 `eyeshine`은 허용), 영화 스틸컷·시네마틱 색보정(teal-and-orange), 선명한 HDR 다큐멘터리 사진, 연출된 사진·카메라와 합을 맞춘 포즈(composed photograph, choreographed pose toward camera; ※ 피사체 자체의 역동적 행동은 허용), 3D 게임·점토/고무 같은 매끈한 CGI 생물 피부, 제3자가 옆에서 찍은 영화 구도, 카메라 본체 및 전경의 촬영자 손·신체 노출, 스튜디오 화보 조명, 배경 공기층과 어긋난 합성 외곽선·평면 검은 종이 오려내기(flat black cutout), 모서리 워터마크(별·로고·타임스탬프)는 일절 금지한다(STRICTLY NO self-luminous magic/neon eyes, NO glowing aura/footprints/lasers — subtle natural light-reflected animal eyeshine is allowed — NO cinematic lighting/HDR, NO sharp documentary photography, NO composed photograph, NO choreographed pose toward camera, NO smooth 3D clay/plastic creature skin, NO flat black cutout, NO third-person movie framing, NO camera body or observer hands/body parts in foreground, NO studio photoshoot lighting, NO corner watermark).
[초점·피사체 피부 직접 열화] 블러와 노이즈를 화면 전체 필터로만 얹지 말고 **피사체의 실제 피부·털·비늘·가죽 명사에 직접 수식**해(예: `motion-blurred wet fur`, `grain-mushed ashen skin`, `soft out-of-focus dark scales`, `noisy shadowed hide`), 피사체 표면이 DSLR·영화 카메라처럼 또렷하게 뜨지 않고 **배경과 동일한 광학적 뭉개짐·거친 센서 노이즈·저노출 암부 잠김**을 공유하게 한다(apply optical blur and coarse grain directly to the creature's flesh/skin/fur/scale surfaces — motion-blurred wet fur, grain-mushed ashen skin, soft out-of-focus hide — never crisp/sharp DSLR detail on the creature, subject half-swallowed by shadow and coarse grain, edge bleeding into darkness/fog).
[광원·그림자 접지 (Light & Shadow Grounding)] 컬러 컷뿐 아니라 **야간 적외선(IR)·구형 흑백 CCTV 컷에서도** 피사체를 검은 평면 덩어리로 띄워 두지 말고, 해당 장면의 자연·현장 광원(흐린 하늘 확산광·박명·원거리 가로등·항만 투광기·달빛·또는 `L4` 근거리 손전등/IR)이 피사체 표면에 맺히는 **표면 반사광(surface sheen)**과, 발·몸통이 닿는 지면·수면에 뚜렷하게 떨어지는 **바닥 접촉 그림자 및 투영 그림자(contact shadow & cast shadow)**를 반드시 묘사한다(even in overcast twilight or monochrome IR/B&W footage, ambient sky light, distant practical light, or IR sheen catching the creature's wet skin/fur/horns/joints, firm contact shadow and cast shadow anchoring its feet/body physically to the ground or water, NEVER a floating pitch-black cutout).
[문화권·민속 인종 고증] 인격체·인면·반인반수 개체는 반드시 원전 지역·문화권에 맞는 인종, 피부 톤, 모발 특징을 영문으로 명시한다(예: `West/Central African Black`, `Southeast Asian`, `East Asian / Japanese` 등). 백인 기본값으로 빠지는 단독 `pale woman` 직역을 금지하고, 해당 문화권 인종 명사 위에 `with ashen / bloodless / pallid [skin tone]`을 결합해 묘사한다(authentic region-specific ethnicity, skin tone, and hair traits for any humanoid/human-faced entity; NEVER default to generic white `pale woman` — always pair cultural ethnicity with `with ashen / bloodless / pallid [skin tone]`).

[매체별 색감·조명 분기 — 전부 흑백으로 고정하지 않음]
- 현대 컬러 매체(야간 스마트폰, 구형 캠코더·필름 카메라, 차량 블랙박스, 바디캠, 주간·황혼 현장 촬영 등): 가로등 주황빛·전조등·손전등·흐린 폭풍우·차가운 빙하·젖은 숲 등 실제 현장 색온도를 유지하되, 저사양 센서 특유의 탁하고 뭉개진 저채도 컬러와 색 노이즈로 처리(할레이션 플레어는 실제 광원이 있는 컷에만 적용).
- 야간 적외선·구형 흑백 매체(야간 투시 캠코더, 무인 적외선 트레일캠, 구형 야간 CCTV 등): 약한 내장 IR 플래시가 바로 앞 지면만 하얗게 날려버리고 너머 배경은 깊은 암부(crushed blacks)로 떨어지는 칙칙한 회갈색·무채색 톤으로 처리하되, 피사체 표면의 IR 반사광과 지면 접촉 그림자(Light & Shadow Grounding)는 반드시 유지.
- 적외선 열화상 매체(휴대용·드론 FLIR 열화상 카메라 — **제한적 허용**): 외형 묘사가 모호하거나 가시광선으로 포착하기 어렵고 **온도 대비·열원 자체가 원전의 핵심 연출인 항목**(예: `hel`의 좌우 반신 체온 대조, `avalon`의 안개 속 인체 열원과 차가운 그림자)에 한해서만 사용한다. 일반 시각 조우 항목에는 남용하지 않으며, 사용 시에도 SF HUD·과장된 네온 그래픽이 아닌 **구형 저해상도 산업용 열화상 센서 특유의 거친 픽셀 뭉개짐·블러·낮은 계조의 암청색/탁한 주황·회백색 열분포**로 처리한다(coarse low-res industrial thermal sensor footage, muted cold indigo/navy to muddy amber-white heat gradient, heavy sensor noise and blur, NO crisp sci-fi HUD or neon glow).
```

### 2단계 생성 및 반영 체크포인트
- **광학 열화·고화질 억제**: `[고정 스타일]` 정본(매체별 열화 이원화·저노출·미시 디테일 억제·`Light & Shadow Grounding`)이 살아 있으며, 4K 시네마틱 스틸·스튜디오 필라이트·광원 없는 배경에 억지로 생성된 가짜 스포트라이트/투광기 기둥이 없는지 확인합니다.
- **거리감 실측 검증 (`D1·D2`)**:
  - `D1·D2` 컷에서 화면 하단 1/3~절반에 카메라와 피사체 사이를 띄워 주는 빈 지면·수면·설원 여백과 비발광 원근 개입 기준물(바위·나무·수풀·울타리·차량 등)이 확보되었는지 확인합니다.
  - `D2` 컷에서 피사체 신장이 화면 세로의 35~40%를 넘어가면 질감·근접 부위 단어(`skin/fur/scale texture`, `middle ground`, `NO medium shot` 등)를 전부 제거하고, `24mm ultra-wide pulled-back environmental shot` + 구체적 비발광 개입 사물(`beyond boulders / tree trunks / fence posts`) + `small full-body creature in the upper-middle third`로 보강해 재생성합니다.
- **스토리·카메라·조명·비협응 동작 일치**: `[카메라·매체 지정]`(`C1~C7`)·`[조명·시간대 지정]`(`L1~L4`, 무플래시 환경광이 자연스러운 장면에서 불필요한 직광 플래시가 터지지 않았는지)·`[동작 강도 지정]`(`M1~M3`, `M3` 비패닝)이 레드 스토리와 자연스럽게 어울리며, **엔티티와 촬영자가 서로 합을 맞춘 듯한 포즈가 아니라 각자 따로 행동하다 우연히 찍힌 느낌**(`uncoordinated subject and camera`)인지 확인합니다.
- **고증·체급·식별성**: ① 인격체·인면 개체가 원전 문화권 인종·피부 톤·모발과 일치하는지(**불일치 시 재생성**), ② 기준물 대비 전승 체급(`S1~S4`)과 원전 고유의 기괴한 해부학적 특징이 평범한 야생동물로 순화되지 않았는지 확인합니다.
- **최근 도판 비교 & 금지 요소**: 최근 생성 이미지들과 카메라 매체(`C1~C7`)·조명·시간대(`L1~L4`, 칠흑 밤 + 직광 플래시 쏠림 여부)·구도·배경 클리셰가 지나치게 겹치지 않는지(단, 다양성을 위해 스토리와 어긋나는 부자연스러운 설정을 억지로 만들지 않음), 3인칭 인물 포즈·`F3` 전경 손/신체·카메라 본체·모서리 ✦ 워터마크/타임스탬프가 없는지 확인하고 어긋나면 재생성합니다.
- **저장 및 반영**: `resources/raw/red/<id>.png`에 저장한 뒤, [AGENTS.md](AGENTS.md) 3절의 이미지 변경 검증 명령을 실행합니다.
