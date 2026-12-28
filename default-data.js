/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-29T07:22:00+09:00",
  "date_label": "12월 29일 화요일",
  "headline": "2026년 12월 29일 화요일",
  "greeting": "아침 -6~-7°, 맑지만 꽤 추운 화요일이에요!",
  "message": "오늘은 캘린더 고정 일정이 없지만 동계방학 전산교육실 화요일 청소(청운관 405호)와 청년주택 마감·서류 대기를 챙기시면 좋아요. 미세먼지·초미세먼지 모두 좋음이에요.",
  "focus": [
    {
      "label": "아침 기온",
      "value": "-7°",
      "tone": "soon"
    },
    {
      "label": "청소 담당",
      "value": "청405",
      "tone": "urgent"
    },
    {
      "label": "미세먼지",
      "value": "좋음",
      "tone": "ok"
    }
  ],
  "sections": [
    {
      "id": "today",
      "icon": "⏰",
      "title": "오늘(12/29) 챙길 것",
      "summary": "캘린더 고정 일정은 없고, 학교 청소와 진행 중인 주거·연구 대기 건이 있어요.",
      "items": [
        {
          "type": "todo",
          "when": "화요일",
          "title": "동계방학 전산교육실 청소 담당 (청운관 405호)",
          "detail": "12/22~1/22 일정표 기준 화요일 담당 · 청운관 410호 조교실 매일 아침 청소",
          "badge": {
            "text": "오늘",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "대기",
          "title": "화랑어반트리움 예비 연락 후속 문자 확인",
          "detail": "서류·기한 안내 문자 오면 잔금 기한과 대출 심사 기간(3주~1개월)부터 체크",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        },
        {
          "type": "todo",
          "when": "12/29~30",
          "title": "진행 중 청년안심주택 마감 체크",
          "detail": "장한평역 유니트125 · 상봉생활 · 가좌역 스타타워 · 천호한강 · 화랑대역 에이트플레이스",
          "badge": {
            "text": "진행중",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "1/11 예정",
          "title": "회기역 에드가 휘경 1/11 오전 9시 알림 등록됨",
          "detail": "SH 3차 행복주택과 같은 날 09:00 동시 알림 예정",
          "badge": {
            "text": "OK",
            "tone": "ok"
          }
        }
      ]
    },
    {
      "id": "upcoming",
      "icon": "📌",
      "title": "새로 온 소식 & 확인 사항",
      "summary": "대학원 지원사업 2건, 건국대 Builderthon, API·부스트코스 공지가 도착했어요.",
      "items": [
        {
          "type": "status",
          "when": "지원사업",
          "title": "경희대 대학원 혁신기획팀 지원사업 2건",
          "detail": "페이퍼팔 구독(~1/15, 연구·AI윤리 수강증 필수) · 영어논문교정(~1/20, 편당 최대 40만원)",
          "badge": {
            "text": "기한",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "when": "1/5 18시",
          "title": "GDGoC Konkuk Builderthon – Kickoff",
          "detail": "건국대 · GCP·Gemini 3주간 프로젝트형 대회 (미열람 메일)",
          "badge": {
            "text": "신규",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "when": "공지",
          "title": "네이버 검색 API 개편(1/25) · 부스트코스 종료(2/5)",
          "detail": "검색 API 일 5,000건/sort:date 미제공 · 부스트코스 수료증 2/4까지 백업 필요",
          "badge": {
            "text": "참고",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "when": "계정",
          "title": "어제(12/28) 07:51~08:00 로그인·복구 알림 확인",
          "detail": "카카오(피클 QR로그인)·Google 복구·Notion Windows · 본인 아니면 꼭 확인",
          "badge": {
            "text": "확인",
            "tone": "wait"
          }
        }
      ]
    },
    {
      "id": "weather",
      "icon": "❄️",
      "title": "날씨 & 동네 소식",
      "summary": "아침 -6~-7° 강추위, 낮 맑고 최고 2°. 미세먼지·초미세먼지 모두 좋음! 목요일(12/31) 눈 소식.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "condition": "맑음",
          "temp": "-7° ~ 2°",
          "badges": [
            {
              "text": "1/1 -12°",
              "tone": "urgent"
            },
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "12/31(목) 밤 보신각 제야의 종 타종행사: 경찰 2,614명 배치 · 종로/청계천로/우정국로 전면 통제(18:00~07:00), 종각역 23시~ 무정차, 대중교통 새벽 2시 연장(종착역 기준)",
            "광화문광장 서울라이트·광화문마켓 무료 진행 중 (~1/10)"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "condition": "맑음",
          "temp": "-7° ~ 2°",
          "badges": [
            {
              "text": "1/1 -12°",
              "tone": "urgent"
            },
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "전산교육실 조교 공지사항 시트 12/28 13:27 수정됨 (미열람 상태)",
            "DDP 서울라이트 겨울 12/31 카운트다운(22:20~01:00) · 주변 도로 통제(21~01시)"
          ]
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
