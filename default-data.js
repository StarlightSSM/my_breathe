/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-11-29T21:12:00+09:00",
  "date_label": "11월 29일 일요일",
  "headline": "2026년 11월 29일 일요일",
  "greeting": "수민 님, 오늘 하루 정리해 왔어요",
  "message": "오늘 23:59에 두 건이 닫혀요. 프롬프톤부터 마무리하고, 내일 09:00 접수는 알림 맞춰뒀어요.",
  "focus": [
    {
      "label": "오늘 마감",
      "value": "2건",
      "tone": "urgent"
    },
    {
      "label": "내일 일정",
      "value": "4건",
      "tone": "soon"
    },
    {
      "label": "결과 대기",
      "value": "5건",
      "tone": "wait"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "🌤️",
      "title": "날씨 & 동네 소식",
      "summary": "맑고 쌀쌀해요. 바람막이 하나면 충분해요.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "-2° ~ 6°",
          "condition": "맑음",
          "badges": [
            {
              "text": "미세먼지 보통~좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "광화문·대한문 일대 집회·행진으로 차량 통제",
            "무계원 전시 진행 중"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "-3° ~ 7°",
          "condition": "맑음",
          "badges": [
            {
              "text": "전철 지연 유의",
              "tone": "soon"
            }
          ],
          "bullets": [
            "철도노조 준법투쟁으로 출근 시간대 전철이 늦을 수 있어요"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘 마감 & 내일 일정",
      "summary": "닫히는 문 두 개, 열리는 창 네 개.",
      "items": [
        {
          "type": "todo",
          "when": "오늘 23:59",
          "title": "서울관광 프롬프톤 신청 마감",
          "detail": "제출 서류와 아이디어 정리 확인",
          "badge": {
            "text": "D-DAY",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "오늘 23:59",
          "title": "AutoRAG 해커톤 마감",
          "detail": "제출 링크 열어 두고 마지막 점검",
          "badge": {
            "text": "D-DAY",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "내일 09:00",
          "title": "회기역 하트리움 · 청량리역 퀸즈W 접수",
          "detail": "11/30 오전 9시 오픈",
          "badge": {
            "text": "내일",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "내일 10:00",
          "title": "LH 행복주택 접수",
          "detail": "11/30 오전 10시 오픈",
          "badge": {
            "text": "내일",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "11/30",
          "title": "연신내 더스튜디오163 · 루미노816 접수",
          "detail": "두 곳 모두 내일 접수 시작",
          "badge": {
            "text": "내일",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "11/30",
          "title": "UX 서적 반납",
          "detail": "대출 반납일",
          "badge": {
            "text": "반납",
            "tone": "muted"
          }
        }
      ]
    },
    {
      "id": "work",
      "icon": "💼",
      "title": "지원 · 수익화 현황",
      "summary": "낸 것 다섯, 기다리는 중.",
      "items": [
        {
          "type": "status",
          "title": "프리모아 #48612",
          "detail": "380만 원 제안 제출",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "위시켓 #159804",
          "detail": "300만 원 제안 제출 · 12/17 결과",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "이빗",
          "detail": "설문 제출 · 심사 대기",
          "badge": {
            "text": "심사 중",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "Outlier",
          "detail": "3단계 노트북 과제 대기",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "Mercor",
          "detail": "AI 인터뷰 대기",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        }
      ]
    },
    {
      "id": "benefits",
      "icon": "🎁",
      "title": "체험단 & 혜택",
      "summary": "만료되는 혜택 하나, 돌아오는 발표 셋.",
      "items": [
        {
          "type": "status",
          "title": "Google AI Plus 1년 무료체험",
          "detail": "2027-11-29 만료",
          "badge": {
            "text": "사용 중",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "예스24 《아기 구독》 리뷰",
          "detail": "약 2주 남음",
          "badge": {
            "text": "작성 중",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "title": "리뷰노트 체험단 4건",
          "detail": "리뷰 작성·정리 진행",
          "badge": {
            "text": "진행",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "네이버 과일나라 체험단",
          "detail": "12/7 · 12/9 · 12/10 발표",
          "badge": {
            "text": "발표 대기",
            "tone": "wait"
          }
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
