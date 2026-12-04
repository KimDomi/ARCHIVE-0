# ARCHIVE 0 — 레드 / 블루 듀얼 시점 신화·전승 아카이브

`dictionnaire-infernal-app` · `toriyama-sekien-yokai-app` 형제 저장소와 동일한 무번들러 Vanilla ESM + Cloudflare Pages + Capacitor 코어 구조로 정렬된 아카이브 웹앱입니다.

## 빠른 실행 및 검증

```bash
npm run dev      # http://localhost:8080
npm test         # 데이터·백업·네이티브 브리지 테스트
npm run check    # 구문 검사 + 전체 테스트
```

## 새 신화·괴이 추가 방법

1. **블루 모드 고전 삽화 우선 수집**: 해당 신화·괴이를 대표하는 **가장 대중적이고 상징적인 검증 고전 삽화·유물 도판**(위키미디어 공용 PD·CC)을 먼저 신중히 선별해 `resources/raw/blue/<id>.(png|jpg)`에 넣습니다(확인된 고전 삽화가 없으면 비워 둠). 그다음 수집한 블루 삽화의 도상·구도·특징을 토대로 괴리감이 없도록 `resources/raw/red/<id>.png` (`4:3` · `1200×896` 블랙박스·CCTV·트레일캠·바디캠·열화상 등 항목에 어울리는 관측·파운드 풋티지 사진)를 생성합니다.
2. WebP 및 `dist/plate-dims.js`를 자동 생성합니다(Python `Pillow` 필요):
   ```bash
   npm run media
   ```
3. `dist/entries.js`의 `ENTRIES` 배열에 새 항목을 추가합니다(레드: `epigraph`에 실제 전승 요약 1문장 + 본문은 구전·백과 인용 없이 항목 환경에 맞는 촬영·관측 매체와 물증 속에 전승 모티프를 자연스럽게 녹인 연구자 기록 1문단 약 160~210자·코스믹 호러·항목명/날짜/지명 비노출, 블루: 4섹션, 고전 삽화 미확인 시 `blue.image: null` + `blue.missingReason` 사유 표기, 3축 단일 단어 태그 24종).
4. 배포 전 에셋 해시를 갱신하고 테스트를 통과하는지 확인합니다:
   ```bash
   npm run version-assets
   npm run check
   ```
