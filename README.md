# ARCHIVE 0 — 레드 / 블루 듀얼 시점 신화·전승 아카이브

전 세계의 신화·전승·괴이를 수집·기록하고, 서로 다른 문화권에 존재하는 유사 모티프와 역사적·문화적 관계를 함께 탐색하는 독립형 통합 아카이브 웹앱입니다.

## 듀얼 시점 콘셉트

- **RED MODE (`CASE`)**: 신화적 실체가 현대에 남긴 흔적·현상·접촉을 서술형으로 기록하는 사건 아카이브
- **BLUE MODE (`도감`)**: 고전 문헌·민속학·비교신화학 기반의 설명과 기원·연관 관계를 정리한 객관적 백과사전

## 기술 스택

- **프런트엔드**: 무번들러 Vanilla ESM (`HTML` / `CSS` / `JavaScript`)
- **웹 배포**: Cloudflare Workers Static Assets (`wrangler.jsonc`, `dist/_headers`)
- **모바일 래퍼**: Capacitor Android (`capacitor.config.json`)
- **미디어 파이프라인**: Node.js + Python 3 (`Pillow`) 기반 WebP 및 썸네일·메타 생성

## 설치 및 실행

Node.js(22 권장) 환경에서 실행합니다. 이미지 변환 스크립트(`npm run media`)를 사용할 때는 Python 3와 `Pillow`가 필요합니다.

```bash
npm install         # 배포·네이티브 동기화 도구(wrangler, capacitor) 설치 시
npm run build-data  # data/entries/*.json → dist/entries.js + dist/data/* 빌드
npm run dev         # 로컬 개발 서버 실행 (http://localhost:8080)
npm test            # 데이터·백업·네이티브 브리지 단위 테스트
npm run check       # 전체 JS 구문 검사 + 단위 테스트
npm run deploy      # 데이터 빌드·에셋 캐시 버스팅 후 Cloudflare 배포
npm run android:sync
```

## 주요 디렉터리 및 파일 구조

- `data/` — 항목 데이터 정본(SSOT)
  - `schema.mjs` — 태그·권역·5대 관측 유형·관계·기원 상수 및 `LEGACY_ENTRY_ID_MAP`
  - `load-entries.mjs` — 항목 JSON 로더
  - `entries/<id>.json` — 항목별 개별 원본 JSON (레드/블루 본문, 메타, 참고 문헌)
- `dist/` — 웹앱 실행 및 배포 번들
  - `index.html`, `style.css`, `app.js`, `_headers` — 셸 DOM, 테마·레이아웃 스타일, 화면·탐색·지연 로딩 로직, 캐시·보안 헤더
  - `entries.js` — `npm run build-data`로 자동 생성되는 경량 인덱스 및 검색·필터 런타임 모듈
  - `data/entries/<id>.json`, `data/search-body.json` — 항목별 지연 로딩 상세 JSON 및 본문 검색 색인
  - `settings.js`, `backup.js`, `native.js` — 설정·백업·Capacitor 브리지 모듈
  - `icons.js`, `plate-dims.js`, `fonts/`, `media/` — 내장 아이콘, 도판 치수 메타, 원어 보조 폰트(Devanagari·Arabic WOFF2), WebP 이미지·썸네일
- `resources/raw/` — `red/`, `blue/` 원본 이미지 저장소
- `scripts/` — `scripts-build-data.mjs`, `scripts-media.mjs`, `scripts-stats.mjs`, `scripts-versions.mjs`, `serve.mjs` (데이터 분할 빌드, WebP 변환, 통계, 에셋 해시 갱신, 로컬 서버)
- `tests/` — `test.mjs`, `test-backup.mjs`, `test-native.mjs` (엔트리·백업·네이티브 브리지 검증 테스트)
- `docs/` — `HANDOFF.md`, `PROMPTS.md`, `PROMPTS_REF.md`, `SUMMARY.md` (기획·편집 정본 및 이미지 프롬프트 문서)

## 문서 안내

- **[docs/HANDOFF.md](docs/HANDOFF.md)**: 확정된 기획, RED/BLUE 모드 규칙, UI·코어 아키텍처, 데이터 스키마, 용어 정의, 수록 항목 현황
- **[AGENTS.md](AGENTS.md)**: AI 에이전트·작업자 필수 준수 원칙, 신규 항목 추가 절차, 작업 유형별 테스트·검증 명령
- **[docs/PROMPTS.md](docs/PROMPTS.md)** · **[docs/PROMPTS_REF.md](docs/PROMPTS_REF.md)**: 순수 이미지 생성 프롬프트 코어(상시·직교 코드북) 및 온디맨드 레퍼런스(특수 함정·해부학 사전·비개체 추출·정본 예시)
