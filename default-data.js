/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-27T07:28:00+09:00",
  "date_label": "12월 27일 일요일",
  "headline": "2026년 12월 27일 일요일",
  "greeting": "아침 -12°, 오후엔 눈 소식이 있는 일요일이에요 ❄️",
  "message": "무악동·회기동 모두 영하 12도 한파로 시작하고 오후~저녁에 눈(50~54%)이 예보돼 있어요. 어제 신청하신 웨비나·컨퍼런스 3건은 아직 캘린더 전이고, 내일(12/28) 마감·접수 시작이 몰려 있어요.",
  "focus": [
    {
      "label": "오늘 날씨",
      "value": "눈 54%",
      "tone": "soon"
    },
    {
      "label": "캘린더 대기",
      "value": "3건",
      "tone": "wait"
    },
    {
      "label": "내일 마감",
      "value": "12/28",
      "tone": "urgent"
    }
  ],
  "sections": [
    {
      "id": "today",
      "icon": "⏰",
      "title": "어제 신청 & 확인된 소식",
      "summary": "12월 27일 일요일 · 오늘 고정 일정은 없고, 어제 신청하신 행사 3건이 캘린더 등록 전이에요.",
      "items": [
        {
          "type": "todo",
          "when": "1/12(화)",
          "title": "Air Governance 웨비나 (15:00~16:00)",
          "detail": "Zoom 등록 완료 · 녹화본 제공 · 아직 캘린더 미등록",
          "badge": {
            "text": "미등록",
            "tone": "wait"
          }
        },
        {
          "type": "todo",
          "when": "1/14(목)",
          "title": "AgentOps 2027 (14:00~16:40)",
          "detail": "온라인 접수 완료 · 아직 캘린더 미등록",
          "badge": {
            "text": "미등록",
            "tone": "wait"
          }
        },
        {
          "type": "todo",
          "when": "1/20(수)",
          "title": "ACE 2027 KOREA (09:30~18:00 · 코엑스)",
          "detail": "오전 기조연설·오후 Hands-on 모두 참가대기(호스트 승인 대기) · 캘린더 미등록",
          "badge": {
            "text": "승인대기",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "when": "1/7(목)",
          "title": "XBOW AI 취약점 점검 웨비나 (14:00~14:40)",
          "detail": "어제 캘린더 등록 완료",
          "badge": {
            "text": "등록됨",
            "tone": "muted"
          }
        }
      ]
    },
    {
      "id": "upcoming",
      "icon": "📌",
      "title": "내일(12/28) & 신규 알림",
      "summary": "새로 온 사람 메일은 없어요. 내일(월) 중요한 시작·마감이 겹쳐요.",
      "items": [
        {
          "type": "todo",
          "when": "12/28(월)",
          "title": "2학기 성적열람 마지막날 · TEPS 416회 접수 시작 · 파이브스팟 쿠폰 기한",
          "detail": "10:00 TEPS 접수(알림 등록됨) · 무제한 1개월권 쿠폰 사용 기한 내일까지",
          "badge": {
            "text": "D-1",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "12/28(월)",
          "title": "청년안심주택 7곳 접수 시작",
          "detail": "회기역 휘경제이스카이시티(1호) 등 7곳 접수 시작 (오전 9시 알림 미등록)",
          "badge": {
            "text": "D-1",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "when": "노션",
          "title": "GenRank.com 공모전 기획서 자동 등록 완료",
          "detail": "마감 2027-01-11 · 장하렴 박사님 미팅 자료에 '10초 일반화 테스트' 체크리스트 직접 추가 확인",
          "badge": {
            "text": "진행중",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "when": "메일·알림",
          "title": "서울대 연구실 메일 6일째 미회신 · 신한은행 약관 개정(2/10 시행)",
          "detail": "후속 과제는 1월 중순 결정 예정이라 대기 중 · 약관은 공정위 시정요청 반영(급한 조치 불필요)",
          "badge": {
            "text": "참고",
            "tone": "muted"
          }
        }
      ]
    },
    {
      "id": "weather",
      "icon": "❄️",
      "title": "날씨 & 동네 소식",
      "summary": "맑음(-12°~-1°)으로 시작해 오후 4~6시 무렵 눈 소식(50~54%)이 있어요. 미세먼지는 좋음이에요.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "condition": "맑음 → 오후 눈(54%)",
          "temp": "-12° ~ -1°",
          "badges": [
            {
              "text": "16시 눈",
              "tone": "soon"
            },
            {
              "text": "미세먼지 좋음",
              "tone": "muted"
            }
          ],
          "bullets": [
            "행촌동 딜쿠샤 《딜쿠샤 앳 홈》 무료 전시 (독립문역 3번 출구 도보 10분, 일 09~18시 · 12월 한정 티타임 14~15시 선착순 10명)",
            "서울오르락 무악동 인왕산가는길(83-2) 15인승 경사형 EV 추진 현황 업데이트(12/24)"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "condition": "맑음 → 저녁 눈(50%)",
          "temp": "-12° ~ -1°",
          "badges": [
            {
              "text": "18시 눈",
              "tone": "soon"
            },
            {
              "text": "미세먼지 좋음",
              "tone": "muted"
            }
          ],
          "bullets": [
            "답십리영화미디어아트센터 무료 전시 《익숙한 세계, 낯선 감각》 (09~18시, ~2027-01-17)"
          ]
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
