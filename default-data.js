/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-10T07:25:00+09:00",
  "date_label": "12월 10일 목요일",
  "headline": "2026년 12월 10일 목요일",
  "greeting": "목요일 아침 브리핑이에요",
  "message": "아침부터 비가 오고 있어요 ☔ 우산 꼭 챙기시고요! 오늘은 조교 풀근무 뒤 저녁 6시 30분 n8n 밋업이 있고, LH수서1 서류 마감이 내일 오후 5시라 오늘 미리 챙겨두시면 마음이 편해요.",
  "focus": [
    {
      "label": "LH수서1 서류",
      "value": "내일 17시 마감",
      "tone": "urgent"
    },
    {
      "label": "오늘 일정",
      "value": "조교 + n8n 밋업",
      "tone": "soon"
    },
    {
      "label": "비 · 쌀쌀함",
      "value": "3° ~ 5°",
      "tone": "ok"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "☔",
      "title": "날씨 & 동네 소식",
      "summary": "무악동·회기동 모두 종일 비·이슬비(3~5°C)가 내려요. 미세먼지는 좋음이에요.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "3° ~ 5°",
          "condition": "오전 비(79~83%) · 오후 이슬비",
          "badges": [
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "오늘(12/10) 종로구립합창단 크리스마스 콘서트 — JCC재능문화센터(무료)",
            "내일(12/11)부터 광화문광장 '서울라이트 광화문'(18:00~23:00) 개막",
            "행촌동 딜쿠샤 개관 5주년 무료 전시 <딜쿠샤 앳 홈> 진행 중"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "3° ~ 5°",
          "condition": "오전 비(76~83%) · 오후 이슬비",
          "badges": [
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "오늘(12/10)부터 경희대 평화의전당 광장 부분 주차통제 (12/11~14 전면 통제)",
            "홍릉 김희수아트센터 한예종 학위전 <Memory Index> 무료 관람(~12/19)"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘 핵심 일정 & 마감",
      "summary": "조교 근무(08:45~17:00) 뒤 신논현 n8n 밋업이 있어요. 내일 마감인 LH수서1 서류와 오늘 밤 청약 마감도 확인하세요.",
      "items": [
        {
          "type": "todo",
          "when": "08:45~17:00",
          "title": "정보처 조교 오전·오후 근무",
          "detail": "점심시간(11:45~13:00)에 브리핑·체험단 결과 확인 추천",
          "badge": {
            "text": "근무",
            "tone": "muted"
          }
        },
        {
          "type": "todo",
          "when": "18:30~21:00",
          "title": "n8n Meetup Seoul · Year-End Meetup",
          "detail": "패스트파이브 신논현 1호점 6층(신논현역 5번 출구) · 저녁 제공",
          "badge": {
            "text": "오늘저녁",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "내일 17:00",
          "title": "LH수서1 행복주택 서류제출 마감",
          "detail": "내일 오후 근무와 겹쳐 오늘 제출 권장 · 11/19 이후 발급분만 유효",
          "badge": {
            "text": "마감임박",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "오늘 23:00",
          "title": "신독산역 센트레빌 웨스트온 청약 마감",
          "detail": "청년 25타입 예비자 500명 모집(소득·지역 순위 적용) / 내일 브릭스 방배 시작",
          "badge": {
            "text": "오늘마감",
            "tone": "urgent"
          }
        }
      ]
    },
    {
      "id": "work",
      "icon": "💼",
      "title": "메일 & 대외 진행 상황",
      "summary": "Dropbox 12/16 삭제 예고 메일이 왔고, promptfoo PR은 유지보수자 통합 커밋이 올라왔어요.",
      "items": [
        {
          "type": "status",
          "title": "Dropbox 용량 초과 — 12/16 파일 삭제 예고",
          "detail": "오늘 새벽 메일 수신 · 12/16까지 정리하지 않으면 파일 삭제 진행",
          "badge": {
            "text": "조치필요",
            "tone": "urgent"
          }
        },
        {
          "type": "status",
          "title": "GitHub promptfoo PR #12527",
          "detail": "유지보수자가 main 통합 커밋 푸시(01:53) · 리뷰·테스트 통과 후 머지 대기",
          "badge": {
            "text": "순항",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "Outlier 개인정보 삭제 요청 회신",
          "detail": "계정 이미 삭제로 이메일 매칭 불가 회신 · 서면 확인 필요 시 별도 문의",
          "badge": {
            "text": "확인",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "노션 기말고사 공부4 · 네이버페이 결제",
          "detail": "12/12 기말 공부4(30%) 진행 중 · 어젯밤 크림 3만 원 포인트 전액 결제 완료",
          "badge": {
            "text": "참고",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "title": "리뷰노트 체험단 4건 발표 확인 예정",
          "detail": "오늘 10:05에 12/9 발표분 4건 당첨 여부 대신 확인 후 안내 예정",
          "badge": {
            "text": "자동확인",
            "tone": "soon"
          }
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
