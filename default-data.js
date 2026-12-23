/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-24T07:24:00+09:00",
  "date_label": "12월 24일 목요일",
  "headline": "2026년 12월 24일 목요일",
  "greeting": "수민 님, 크리스마스 이브 아침이에요",
  "message": "SH 장기안심주택 등기 마감(지원 시)과 위시켓 2건 결과 안내일이에요. 초미세먼지가 나빠서 외출할 때 마스크 챙기세요!",
  "focus": [
    {
      "label": "오늘 마감",
      "value": "1건",
      "tone": "urgent"
    },
    {
      "label": "결과 안내",
      "value": "2건",
      "tone": "wait"
    },
    {
      "label": "내일 기온",
      "value": "-10°",
      "tone": "soon"
    }
  ],
  "sections": [
    {
      "id": "today",
      "icon": "⏰",
      "title": "오늘 마감 & 확인",
      "summary": "12월 24일 목요일(크리스마스 이브)에 먼저 챙길 일이에요.",
      "items": [
        {
          "type": "todo",
          "when": "오늘 중",
          "title": "SH 장기안심주택 등기 서류 제출 마감 (지원 시)",
          "detail": "우체국 소인 12/24(목)까지 유효 · 지원한 경우 전원 제출 대상 · 발표 2027-03-18",
          "badge": {
            "text": "D-DAY",
            "tone": "urgent"
          }
        },
        {
          "type": "status",
          "when": "오늘 안내 예정",
          "title": "위시켓 지원 중 2건 결과 안내 예정",
          "detail": "크레인 기사·사업주 매칭, 개인 카페 사진 지도 커뮤니티 (17:30 감시 시 자동 확인)",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "when": "어젯밤 22:25",
          "title": "Android 새 로그인 알림 확인",
          "detail": "Google·Notion(웹용) Android 새 로그인 · Threads(SM-S938N) — 본인 로그인인지 확인",
          "badge": {
            "text": "보안",
            "tone": "soon"
          }
        }
      ]
    },
    {
      "id": "upcoming",
      "icon": "📌",
      "title": "다가오는 마감 & 주요 소식",
      "summary": "연말~1월 초까지 놓치면 아쉬운 일정들이에요.",
      "items": [
        {
          "type": "todo",
          "when": "내일 12/25",
          "title": "학자금 대출 이자일 & 대학원생 정밀 실태조사 마감",
          "detail": "Khreative U+ 설문(~12/25, 약 10분, 에어팟·배민 1만원권 추첨) · 페이퍼팔/국제논문교정 마감",
          "badge": {
            "text": "D-1",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "12/28(월)",
          "title": "제416회 TEPS 정기접수 시작 & 2학기 성적열람 마감",
          "detail": "10:00 접수 오픈(알림 등록됨) · 2027-02-13 시험 대비",
          "badge": {
            "text": "D-4",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "when": "1/4 ~ 1/11",
          "title": "1월 행복주택 청약 접수 일정 (알림 등록 완료)",
          "detail": "1/4 LH 서울양원S1BL 14형(160호) · 1/11 SH 2026년 3차 행복주택(486호)",
          "badge": {
            "text": "예약",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "title": "교내 공지 · e-Campus AI 만족도 조사",
          "detail": "전산교육실 조교 공지사항 시트(12/23 13:45 수정) · 교수학습개발원 설문(~1/4, 커피 쿠폰 추첨)",
          "badge": {
            "text": "참고",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "title": "회신 대기 스레드",
          "detail": "서울대 UX랩(12/21 발송 이후 회신 대기) · 위시켓 AI 변형 문제 출제(안내 ~12/25)",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        }
      ]
    },
    {
      "id": "weather",
      "icon": "🌤️",
      "title": "날씨 & 동네 소식",
      "summary": "오늘은 구름 많고 초미세먼지가 나빠요. 내일(크리스마스)부터는 -10°C 강추위가 와요!",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "condition": "구름 많음",
          "temp": "-1° ~ 5°",
          "badges": [
            {
              "text": "초미세먼지 나쁨(61)",
              "tone": "urgent"
            },
            {
              "text": "강수확률 0%",
              "tone": "muted"
            }
          ],
          "bullets": [
            "상촌재 무료 전시 <한옥에서 만난, Vánoce> 체코 크리스마스 오너먼트 (~12/31, 09:00~18:00)",
            "내일(12/25) 최저 -10° · 모레(12/26) 최저 -14° 강추위 예고"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "condition": "구름 많음",
          "temp": "-1° ~ 5°",
          "badges": [
            {
              "text": "초미세먼지 나쁨(56)",
              "tone": "urgent"
            },
            {
              "text": "강수확률 0%",
              "tone": "muted"
            }
          ],
          "bullets": [
            "2026 김연우 콘서트로 오늘(12/24) 06:00 ~ 12/26(토) 01:00 평화의전당 광장 주차 전면통제",
            "저녁 시간 회기역·교내 인파 및 차량 혼잡 주의"
          ]
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
