# ARCHIVE 0 — 기획 정리 및 GitHub 이관·인수인계 문서

다른 채팅방이나 로컬 개발 환경에서 바로 작업을 이어갈 수 있도록 현재까지 확정된 기획, UI/UX 규칙, 태그 체계, 저장소 구조, GitHub 업로드 절차를 정리했습니다.

---

## 1. 프로젝트 개요

- **프로젝트명**: **ARCHIVE 0** (`font-weight: 900` 헤비 고딕 워드마크)
- **핵심 콘셉트**: 세계 각국의 신화·민속·괴이를 **레드 모드(V/H/S 파운드 푸티지 몰입)**와 **블루 모드(객관 아카이브 도감)** 두 가지 시점으로 교차 열람하는 모바일·PC 반응형(최대 960px, 지옥사전 스케일) 웹앱
- **레퍼런스 아키텍처**: [지옥사전 — Dictionnaire Infernal](https://dictionnaire-infernal-app.pages.dev/)
- **기술 스택**: 제로 번들러 Vanilla ES Modules (`dist/`), Cloudflare Pages (`wrangler.jsonc`), Capacitor Android (`capacitor.config.json`), WebP 자동 변환(`scripts-media.mjs`), SHA-256 캐시 버스팅(`scripts-versions.mjs`)

---

## 2. 확정된 듀얼 시점 기획 (Red / Blue)

### 레드 모드 (`data-pill="red"`, 몰입 / V/H/S 아카이브)
- **비주얼**: 딥 블랙(`#050607`), 은은한 VHS 스캔라인, 채도를 낮춘 4:3 비율의 1990년대 VHS 파운드 풋티지 목격 사진, 절제된 240ms 트래킹 바 전환
- **라벨 규칙**: 넘버링 없이 **`CASE // 영문 표제어 // REGION`** 형식을 사용(단일 국가는 `KOREA`·`JAPAN`, 다지역 전승은 `EAST ASIA`·`NORTH AMERICA` 등 광역 표기)
- **서사**: 구전·원전 전승을 현대 목격담·아카이브 기록 톤의 순수 산문 **최대 2문단(항목명 미노출)**으로 압축 구성
- **삭제된 기능**: 테이프 노이즈 오디오(Web Audio API) 및 스피커 버튼 삭제 완료

### 블루 모드 (`data-pill="blue"`, 객관 아카이브 도감)
- **비주얼**: 고전 동판화·목판화 스타일 도판, 설정에서 **페이퍼 라이트 / 미드나잇 다크(`#0d1321`) / 시스템** 테마 전환 지원
- **구성**: `NO.XX` + 한글/원어 표제어 + 통합 태그 → 도판 → **개요 / 어원과 유래 / 전승 / 현대 미디어에서의 변주** 4섹션 → 연관 항목 칩 → 검증된 외부 참고 문헌 링크

---

## 3. 확정된 UI/UX 규칙

- **초미니멀 상단 바 (50px)**
  - 좌측: `< ARCHIVE 0` (헤비 고딕 900)
  - 중앙: 알약 형태를 제거한 **미니멀 레드/블루 원형 도트 슬라이드 토글**
  - 우측(상세 페이지 전용): 자동 열람 체크 아이콘(`IntersectionObserver`로 조용히 반영) + 책갈피 아이콘 (공유 버튼 및 항목 열람 시 이름 토스트 팝업 제거 완료)
- **5개 하단 탭**: `사전 탐색`, `삽화 도감`, `무작위 열람`, `나의 서재`, `설정`
- **삽화 도감 연동**: 상단 레드/블루 토글을 누르면 도감 화면을 벗어나지 않고 제자리에서 TAPE 사진 ↔ 고전 도판으로 즉시 전환
- **상세 페이지 내비게이션 (지옥사전 구조 이식)**
  - 하단 2단 이전/다음 카드 푸터(`.detail-prev-next` — 레드 모드에서는 `TAPE XX`, 블루 모드에서는 `NO.XX + 표제어`)
  - 우측 하단 3버튼 스택(`.detail-fab-stack`: `목록으로` · `맨 위로` · `맨 아래로`) — 스크롤 시에만 나타났다가 1.2초 뒤 서서히 페이드아웃
- **설정 페이지 (지옥사전 애니메이션 이식)**
  - FLIP 슬라이드 세그먼트 컨트롤, 글라이드 토글 스위치, 부드러운 테마 크로스페이드, 화면 꺼짐 방지(Wake Lock), JSON 백업/복원

---

## 4. 확정된 3축 단일 단어 태그 체계 (`dist/entries.js`)

모든 항목의 `tags`는 아래 닫힌 목록에서만 조합합니다.

- **문화권 (`CULTURE_TAGS`, 8종)**: `한국`, `일본`, `중국`, `그리스`, `북유럽`, `유럽`, `중동`, `아메리카`
- **유형 (`TYPE_TAGS`, 13종)**: `신격`, `악마`, `괴수`, `드래곤`, `거인`, `키메라`, `괴조`, `수생`, `요정`, `언데드`, `유령`, `유물`, `장소`
- **성질 (`TRAIT_TAGS`, 4종)**: `자연`, `변신`, `금기`, `괴담`

---

## 5. 현재 수록된 항목 (5종 완성)

| 번호 | ID | 표제어 | 지역 코드 | 태그 | 주요 참고 출처 |
|---|---|---|---|---|---|
| 01 | `zeus` | 제우스 | `GREECE` | `그리스`, `신격`, `변신`, `자연` | [위키백과](https://ko.wikipedia.org/wiki/%EC%A0%9C%EC%9A%B0%EC%8A%A4), [나무위키(제우스)](https://namu.wiki/w/%EC%A0%9C%EC%9A%B0%EC%8A%A4), [나무위키(세멜레)](https://namu.wiki/w/%EC%84%B8%EB%A9%9C%EB%A0%88) |
| 02 | `gumiho` | 구미호 | `KOREA` | `한국`, `괴수`, `변신`, `괴담` | [한국민속대백과사전](https://folkency.nfm.go.kr/topic/detail/5909), [위키백과](https://ko.wikipedia.org/wiki/%EA%B5%AC%EB%AF%B8%ED%98%B8), [국립아시아문화전당 아카이브](http://archive.acc.go.kr/infoResManage/infoResManageView.do?ifmrsId=917642) |
| 03 | `eoduksini` | 어둑시니 | `KOREA` | `한국`, `유령`, `금기`, `괴담` | [나무위키](https://namu.wiki/w/%EC%96%B4%EB%91%91%EC%8B%9C%EB%8B%88), [Folklore Bestiary](https://folklore-bestiary.vercel.app/ko/creatures/kr-eoduksini) |
| 15 | `amaterasu` | 아마테라스 | `JAPAN` | `일본`, `신격`, `장소`, `자연` | [위키백과](https://ko.wikipedia.org/wiki/%EC%95%84%EB%A7%88%ED%85%8C%EB%9D%BC%EC%8A%A4_%EC%98%A4%EB%AF%B8%EC%B9%B4%EB%AF%B8), [아마노이와토 신사](https://ko-62123.site-translation.com/sightseeing/6/) |
| 16 | `wendigo` | 웬디고 | `NORTH AMERICA` | `아메리카`, `괴수`, `금기`, `괴담` | [위키백과](https://ko.wikipedia.org/wiki/%EC%9B%AC%EB%94%94%EA%B3%A0), [나무위키](https://namu.wiki/w/%EC%9B%AC%EB%94%94%EA%B3%A0) |

---

## 6. GitHub으로 옮길 파일 목록 (`archive-0-starter.zip`)

`archive-0-starter.zip`을 압축 해제하면 아래 구조가 그대로 들어 있으며, **전체 폴더를 그대로 GitHub 새 리포지토리에 올리면 됩니다.**

```text
archive-0-starter/
├── .gitignore
├── HANDOFF.md                 # 이 인수인계 문서
├── README.md
├── package.json               # dev, media, version-assets, check, deploy, android:sync
├── wrangler.jsonc             # Cloudflare Pages 배포 설정
├── capacitor.config.json      # Android 앱 래핑 설정
├── serve.mjs                  # 로컬 개발 서버
├── scripts-media.mjs          # resources/raw -> dist/media WebP + 썸네일 + plate-dims.js 생성
├── scripts-versions.mjs       # dist/ 자산 SHA-256 캐시 버스팅
├── dist/                      # 실제 배포되는 정적 앱
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   ├── entries.js
│   ├── settings.js
│   ├── backup.js
│   ├── native.js
│   ├── icons.js
│   ├── plate-dims.js
│   └── media/
│       ├── red/               # zeus.webp, gumiho.webp, eoduksini.webp
│       ├── blue/              # zeus.webp, gumiho.webp, eoduksini.webp
│       └── thumbs/            # 6종 썸네일 WebP
└── resources/
    └── raw/                   # 원본 고해상도 PNG 6장 (재인코딩·백업용)
        ├── red/               # zeus.png, gumiho.png, eoduksini.png
        └── blue/              # zeus.png, gumiho.png, eoduksini.png
```

> **참고**: `folklore_archive_preview.html`은 채팅 내 미리보기 전용 단일 파일 번들이므로 GitHub 리포지토리에는 넣지 않아도 됩니다.

---

## 7. GitHub 업로드 및 로컬 실행 절차

1. `archive-0-starter.zip` 압축 해제 후 폴더로 이동합니다.
2. GitHub에서 새 리포지토리(예: `archive-0-app`)를 생성합니다.
3. 터미널에서 아래 명령어로 초기 푸시를 진행합니다.

```bash
cd archive-0-starter
git init
git add .
git commit -m "Initial ARCHIVE 0 starter app"
git branch -M main
git remote add origin https://github.com/<내-아이디>/<리포지토리명>.git
git push -u origin main
```

4. 로컬 확인 및 배포 명령어:
   - 로컬 미리보기: `npm run dev`
   - 새 이미지 WebP 변환: `resources/raw/red/<id>.png`, `resources/raw/blue/<id>.png` 추가 후 `npm run media`
   - 문법 점검: `npm run check`
   - Cloudflare Pages 배포: `npm run deploy` (또는 GitHub 리포지토리를 Cloudflare Pages에 직접 연동하고 출력 디렉터리를 `dist`로 지정)

---

## 8. 새 채팅방에서 이어가기용 프롬프트

새 채팅방을 열 때 GitHub 리포지토리(또는 `HANDOFF.md`)를 연결한 뒤 아래 문구를 그대로 붙여넣으면 됩니다.

```text
내 GitHub 리포지토리(archive-0)의 HANDOFF.md와 dist/ 코드를 먼저 확인해 줘.
기존 기획 규칙(레드 모드 이름 비공개·오디오 없음, 블루 모드 4섹션 객관 도감, 3축 단일 단어 태그 체계, 제로 번들러 Vanilla ESM 구조)을 그대로 유지하면서 다음 작업을 이어가고 싶어:
- [여기에 다음 작업 입력: 예) 북유럽·일본·그리스 신규 항목 5개 추가 / 사전 탐색 필터 개선 / 배포 점검]
```
