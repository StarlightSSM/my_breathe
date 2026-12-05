/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-06T07:22:00+09:00",
  "date_label": "12월 6일 일요일",
  "headline": "2026년 12월 6일 일요일",
  "greeting": "수민 님, 일요일 아침 브리핑이에요",
  "message": "오늘 오전 10시가 연신내 더스튜디오 163 서류 마감이에요! 아직 구글 폼 제출 전이시라면 꼭 시간 안에 넣어 주세요. 그리고 어젯밤 Neo4j Certified Professional 시험(87.5점) 합격 축하드려요 🎉",
  "focus": [
    {
      "label": "더스튜디오 163",
      "value": "오늘 10시 마감",
      "tone": "urgent"
    },
    {
      "label": "Neo4j 자격증",
      "value": "87.5점 합격 🎉",
      "tone": "ok"
    },
    {
      "label": "흐림·밤 이슬비",
      "value": "9° ~ 12°",
      "tone": "soon"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "☁️",
      "title": "날씨 & 동네 소식",
      "summary": "낮엔 흐리고 포근(12°)하며 미세먼지 좋음이에요. 밤 21시 이후 이슬비가 시작돼 내일(월)~금요일까지 비 예보가 이어져요.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "9° ~ 12°",
          "condition": "흐림 (21시~ 이슬비 73%)",
          "badges": [
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "11:00~13:00 동화면세점 앞 도심 집회 신고(1만 명) → 세종대로·사직로 이동 시 혼잡 가능",
            "북촌마을안내소 '하늘물빛 천연염색 전시' 무료 관람 오늘 마감"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "9° ~ 12°",
          "condition": "흐림 (21시~ 이슬비 22%)",
          "badges": [
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            },
            {
              "text": "경희대로 혼잡",
              "tone": "wait"
            }
          ],
          "bullets": [
            "경희대 평화의전당 패닉 콘서트 마지막 회차(16:00) → 오후 3시 전후 경희대로·주차장 혼잡 예상"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘·이번 주 일정 & 마감",
      "summary": "오늘 10시 서류 마감과 노션 공부 마무리가 핵심이에요.",
      "items": [
        {
          "type": "todo",
          "when": "오늘 10:00",
          "title": "연신내 더스튜디오 163 서류 제출 (예비 2번)",
          "detail": "드라이브 PDF 준비 확인! 아직 구글 폼 미제출 시 10시 전 제출 필수",
          "badge": {
            "text": "D-DAY",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "오늘 중",
          "title": "행동연구방법론 기말고사 시험공부2",
          "detail": "노션 마감 오늘(12/6) · 내일(월) 19:00 강의 전 마무리 추천",
          "badge": {
            "text": "진행중",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "~12/7 10:00",
          "title": "왕십리역 라봄성동 추가모집 접수",
          "detail": "접수 진행 중 (내일 오전 10시 마감)",
          "badge": {
            "text": "접수중",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "~12/7 23:00",
          "title": "돌곶이역 화랑 어반트리움 청약 접수",
          "detail": "접수 진행 중 · 신독산역 센트레빌 웨스트온은 ~12/10 23:00까지",
          "badge": {
            "text": "접수중",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "~12/13(토)",
          "title": "파우더룸 밥스누 파이토100 생식 후기",
          "detail": "체험단 당첨! 후기 마감일 12/13 캘린더 등록 완료",
          "badge": {
            "text": "당첨",
            "tone": "ok"
          }
        }
      ]
    },
    {
      "id": "work",
      "icon": "💼",
      "title": "밤사이 소식 & 대기 중",
      "summary": "Neo4j 자격증 합격과 레진코믹스 보안 안내가 도착했어요.",
      "items": [
        {
          "type": "status",
          "title": "Neo4j Certified Professional 합격 🎉",
          "detail": "87.5/100점(합격선 80점) · 인증서 PDF 및 LinkedIn 추가 안내 메일 수신",
          "badge": {
            "text": "합격",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "레진코믹스 개인정보 유출(의심) 안내",
          "detail": "11/30 이메일 유출 정황(비밀번호 미포함) · 사칭 전화·문자 주의",
          "badge": {
            "text": "보안안내",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "어도비 스톡 검토 완료 알림",
          "detail": "12/5 23:01 결과 메일 수신 · 오후 5시 30분 감시에서 대시보드 상세 확인 예정",
          "badge": {
            "text": "확인예정",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "정보처 동계방학 조교 근무시간 메일",
          "detail": "12/1 발신 후 5일째 회신 대기 중 (필요 시 리마인드 메일 발송 가능)",
          "badge": {
            "text": "회신대기",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "title": "연세대 HCI Lab 인턴·연구 참여 문의",
          "detail": "어젯밤 메일 발송 완료 · 답장 오면 바로 알려 드릴게요",
          "badge": {
            "text": "회신대기",
            "tone": "muted"
          }
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
