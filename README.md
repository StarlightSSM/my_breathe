# 별서리 브리핑

별서리(AI 비서)가 수민 님에게 오늘 하루를 브리핑하는 모바일 대시보드입니다.
안드로이드 크롬에서 주소를 연 뒤 **⋮ → 홈 화면에 추가**를 누르면 앱처럼 전체 화면으로 열립니다(PWA).

- 배포 주소: <https://starlightssm.github.io/my_breathe/>
- 구성: 순수 HTML/CSS/JS (빌드 단계 없음, 외부 라이브러리·폰트·추적 없음)
- 개인정보 없음: 이 저장소는 공개되어 있고, 화면에는 동네 이름·일정·프로젝트 진행 상황 요약만 담깁니다.

## 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 화면 뼈대, 헤더의 `ㅂ` 캐릭터 SVG |
| `styles.css` | 모바일 퍼스트 스타일, 라이트/다크 테마 |
| `app.js` | `data.json` 로드·렌더링, 테마 전환, 새로 고침, 설치 안내, 서비스 워커 등록 |
| `data.json` | **브리핑 데이터 — 매일 아침 이 파일만 갈아끼우면 됩니다** |
| `default-data.js` | `data.json` 을 못 읽을 때의 폴백(같은 내용) |
| `manifest.json` | PWA 매니페스트(이름·아이콘·standalone) |
| `sw.js` | 오프라인용 서비스 워커(껍데기 캐시 우선, `data.json` 네트워크 우선) |
| `icons/` | 앱 아이콘(192·512·maskable, SVG) |
| `tools/make_icons.py` | 아이콘 PNG 생성기 |
| `tools/build-default.py` | `data.json` → `default-data.js` 동기화 |
| `tools/publish.sh` | 폴백 동기화 + 커밋 + 푸시(아침 갱신용 한 줄 명령) |

## data.json 형식

```json
{
  "generated_at": "2026-11-29T21:12:00+09:00",
  "date_label": "11월 29일 일요일",
  "headline": "2026년 11월 29일 일요일",
  "greeting": "수민 님, 오늘 하루 정리해 왔어요",
  "message": "오늘 23:59에 두 건이 닫혀요. 프롬프톤부터 마무리하고, 내일 09:00 접수는 알림 맞춰뒀어요.",
  "focus": [
    { "label": "오늘 마감", "value": "2건", "tone": "urgent" }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "🌤️",
      "title": "날씨 & 동네 소식",
      "summary": "맑고 쌀쌀해요. 바람막이 하나면 충분해요.",
      "items": []
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
}
```

- `generated_at`: 브리핑을 만든 시각(ISO 8601, `+09:00`). 헤더의 "마지막 업데이트"에 그대로 표시됩니다.
- `headline`: 상단 날짜 줄. 없으면 `date`/`date_label` 로 대체됩니다.
- `message`: 캐릭터 말풍선의 오늘 한마디(2줄 안쪽이 보기 좋습니다).
- `focus`: 헤더 아래 3칸 요약(최대 3개). `tone`: `urgent` | `soon` | `wait` | `ok` | `muted`.
- `sections[]`: 카드 하나 = 섹션 하나. `icon` 은 이모지, `title` 은 카드 제목, `summary` 는 한 줄 설명(선택).

### items — 세 가지 타입

**`place`** (날씨·동네)

```json
{
  "type": "place",
  "name": "무악동",
  "condition": "맑음",
  "temp": "-2° ~ 6°",
  "badges": [{ "text": "미세먼지 보통~좋음", "tone": "ok" }],
  "bullets": ["광화문·대한문 일대 집회·행진으로 차량 통제"]
}
```

**`todo`** (마감·일정)

```json
{
  "type": "todo",
  "when": "오늘 23:59",
  "title": "서울관광 프롬프톤 신청 마감",
  "detail": "제출 서류와 아이디어 정리 확인",
  "badge": { "text": "D-DAY", "tone": "urgent" }
}
```

`when` 은 왼쪽 시각 칸, `badge.tone` 이 `urgent` 면 시각이 빨갛게 표시됩니다.

**`status`** (진행 상황)

```json
{
  "type": "status",
  "title": "프리모아 #48612",
  "detail": "380만 원 제안 제출",
  "badge": { "text": "대기", "tone": "wait" }
}
```

`badge`/`detail`/`bullets` 는 모두 선택 사항이고, `type` 이 없으면 `status` 로 그립니다.

## 매일 아침 갱신하는 방법

```bash
# 1) data.json 편집 (generated_at 도 그 시각으로)
# 2) 한 번에 폴백 동기화 + 커밋 + 푸시
./tools/publish.sh
```

Pages 반영은 보통 30~60초, 서비스 워커는 다음 접속에서 새 파일을 받아 갑니다.
`data.json` 만 바꿨다면 사이트를 새로 고침(또는 앱의 새로 고침 버튼)하면 바로 반영됩니다.
`data.json` 은 서비스 워커가 네트워크 우선으로 받아 오므로, Pages 반영(30~60초) 뒤에는
머지않아 새 브리핑이 보입니다.

### CSS·JS·HTML 을 고칠 때

브라우저와 서비스 워커가 정적 파일을 오래 들고 있으므로, 스타일·스크립트를 바꾸면
`index.html` 의 `?v=N`(styles.css, app.js, default-data.js)과 `sw.js` 의 `CACHE` 이름을
함께 올려 주세요(지금은 `v=4` / `byeolseori-v4`). `data.json` 만 바꿀 때는 필요 없습니다.

## 로컬에서 보기

```bash
python3 -m http.server 8000
# http://localhost:8000
```

`file://` 로 열면 `data.json` fetch가 막히지만, `default-data.js` 폴백으로 화면은 정상적으로 그려집니다.
