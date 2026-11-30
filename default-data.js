/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-01T07:25:00+09:00",
  "date_label": "12월 1일 화요일",
  "headline": "2026년 12월 1일 화요일",
  "greeting": "수민 님, 12월 첫날 브리핑이에요",
  "message": "오늘 오후 4·5시 청약 발표 3건이 떠요! 화요일 연강 날이라 마스크 꼭 챙기시고, 저녁은 가볍게 쉬세요.",
  "focus": [
    {
      "label": "청약 발표",
      "value": "3건",
      "tone": "soon"
    },
    {
      "label": "오늘 연강",
      "value": "10:30~",
      "tone": "wait"
    },
    {
      "label": "초미세먼지",
      "value": "나쁨",
      "tone": "urgent"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "🌤️",
      "title": "날씨 & 동네 소식",
      "summary": "하늘은 맑고 낮엔 12°지만 초미세먼지가 나쁨이에요. 마스크 챙기세요!",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "4° ~ 12°",
          "condition": "맑음",
          "badges": [
            {
              "text": "초미세먼지 나쁨",
              "tone": "urgent"
            }
          ],
          "bullets": [
            "PM10 103 · PM2.5 62 (1시간 등급 나쁨)",
            "서대문형무소역사관 《붉은 벽돌집》 전시 (~12/31)"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "3° ~ 12°",
          "condition": "맑음",
          "badges": [
            {
              "text": "초미세먼지 나쁨",
              "tone": "urgent"
            },
            {
              "text": "주차 통제 예고",
              "tone": "soon"
            }
          ],
          "bullets": [
            "평화의전당 콘서트 대관으로 12/3 부분 · 12/4~7 전면 주차통제",
            "미대 제58회 졸업전시회 내일(12/2) 종료 (KUMA미술관)",
            "19:30~20:30 청량리역 돌계단 일대 집회(500명)"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘 일정 & 발표",
      "summary": "연강 두 개 듣고 나면 오후 4시부터 청약 결과가 나와요.",
      "items": [
        {
          "type": "todo",
          "when": "10:30~13:00",
          "title": "인공지능 강의",
          "detail": "오전 수업 (기말부터 스마트안경·반지 반입도 부정행위 강화 참고)",
          "badge": {
            "text": "수업",
            "tone": "wait"
          }
        },
        {
          "type": "todo",
          "when": "14:00~16:45",
          "title": "네트워크과학및응용 강의",
          "detail": "오후 연강",
          "badge": {
            "text": "수업",
            "tone": "wait"
          }
        },
        {
          "type": "todo",
          "when": "16:00 발표",
          "title": "회기역 하트리움 청약 발표",
          "detail": "16:05에 별서리가 결과 확인해 드려요",
          "badge": {
            "text": "발표",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "17:00 발표",
          "title": "연신내 더스튜디오163 · 루미노816 발표",
          "detail": "17:05에 별서리가 결과 확인해 드려요",
          "badge": {
            "text": "발표",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "~12/2 내일",
          "title": "동계방학 조교 근무 가능 시간 제출",
          "detail": "못 가시는 요일만 알려주시면 메일 표 바로 채워 드려요",
          "badge": {
            "text": "내일 마감",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "선착순 100명",
          "title": "일반대학원 총학생회 12월 간식 지원",
          "detail": "자치회비 납부자 대상 · 마감 12/7 (수령 12/9~10 본관 415호)",
          "badge": {
            "text": "선착순",
            "tone": "ok"
          }
        }
      ]
    },
    {
      "id": "work",
      "icon": "💼",
      "title": "지원 · 외주 & 처리 현황",
      "summary": "회신 대기 건들은 별서리가 계속 지켜보고 있어요.",
      "items": [
        {
          "type": "status",
          "title": "Welo Data (Project Sceptrum)",
          "detail": "티켓·담당자 메일 재지원 회신 2시간마다 감시 중",
          "badge": {
            "text": "감시 중",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "이빗 (EBIT) · 프리모아 · 위시켓",
          "detail": "심사 결과 및 클라이언트 회신 대기",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "Outlier 1분 영상 · Mercor 인터뷰",
          "detail": "여유 있으실 때 직접 진행 필요",
          "badge": {
            "text": "직접",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "title": "개인정보 포털 (itemmania)",
          "detail": "회원탈퇴 완료 결정통지 도착",
          "badge": {
            "text": "완료",
            "tone": "ok"
          }
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
