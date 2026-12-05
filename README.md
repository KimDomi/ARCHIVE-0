# ARCHIVE 0 — 레드 / 블루 듀얼 시점 신화·전승 아카이브

`dictionnaire-infernal-app` · `toriyama-sekien-yokai-app` 형제 저장소와 동일한 무번들러 Vanilla ESM + Cloudflare Pages + Capacitor 코어 구조로 정렬된 아카이브 웹앱입니다.

## 필독 문서

- **[AGENTS.md](AGENTS.md)**: AI 에이전트·작업자 필수 사전 규칙 요약
- **[HANDOFF.md](HANDOFF.md)**: 확정된 기획(4대 관측 유형, 레드/블루 규칙), UI·형제 저장소 계약, 태그·수록 항목 명세서
- **[PROMPTS.md](PROMPTS.md)**: 레드 모드 관측 사진(`4:3` · `1200×896`) 생성을 위한 **2단계 프롬프트 레시피**

## 빠른 실행 및 검증

```bash
npm run dev      # http://localhost:8080
npm test         # 데이터·백업·네이티브 브리지 테스트
npm run check    # 구문 검사 + 전체 테스트
```

## 새 신화·괴이 추가 방법

> 항목을 추가·수정하기 전에 반드시 **[HANDOFF.md](HANDOFF.md)**의 선별 기준·서사 규칙과 **[PROMPTS.md](PROMPTS.md)**의 프롬프트 레시피를 먼저 확인하세요.

1. **관측 유형 판별 & 블루 도판 우선 수집**: 항목의 `caseType`(`entity` · `phenomenon` · `remnant` · `artifact`)을 먼저 정한 뒤, 대표 고전·역사 삽화(위키미디어 공용 PD·CC)를 `resources/raw/blue/<id>.(png|jpg)`에 넣습니다(확인된 고전 삽화가 없으면 비워 둠). 그다음 **[PROMPTS.md](PROMPTS.md)**의 2단계 프롬프트 레시피를 사용해 `resources/raw/red/<id>.png` (`4:3` · `1200×896`)를 생성합니다.
2. WebP 및 `dist/plate-dims.js`를 자동 생성합니다(Python `Pillow` 필요):
   ```bash
   npm run media
   ```
3. `dist/entries.js`의 `ENTRIES` 배열에 새 항목을 추가하고([HANDOFF.md](HANDOFF.md) 5절 표에도 반영), `caseType` · `REGIONS` · 3축 단일 단어 태그 26종·레드/블루 규격을 맞춥니다.
   - 레드: `epigraph` 과거 시제 요약 1문장(`~였다`/`~었다`) + 연구자 관측 기록 1문단(약 `160~210자`·코스믹 호러·항목명/날짜/지명/백과 인용 비노출·이미지와 촬영 매체 일치)
   - 블루: 4섹션 + `culture` · `origin` · `relations` 비교민속학 메타, 고전 삽화 미확인 시 `blue.image: null` + `blue.missingReason` 표기
4. 배포 전 에셋 해시를 갱신하고 테스트를 통과하는지 확인합니다:
   ```bash
   npm run version-assets
   npm run check
   ```
