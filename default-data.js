/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-07T07:22:00+09:00",
  "date_label": "12월 7일 월요일",
  "headline": "2026년 12월 7일 월요일",
  "greeting": "월요일 아침 브리핑이에요",
  "message": "오늘 밤 23:59가 Dopamine Seoul 24 해커톤 예선 기획안 마감이에요! 오전 10시~오후 5시 30분 집중 시간대에 1순위로 챙기시면 좋겠어요. 하루 종일 비가 오니 저녁 수업 가실 때 우산 꼭 챙기세요 ☔",
  "focus": [
    {
      "label": "해커톤 예선 마감",
      "value": "오늘 23:59",
      "tone": "urgent"
    },
    {
      "label": "남영역 롯데캐슬",
      "value": "오늘 하루 접수",
      "tone": "soon"
    },
    {
      "label": "종일 비·대기 좋음",
      "value": "9° ~ 11°",
      "tone": "soon"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "☔",
      "title": "날씨 & 동네 소식",
      "summary": "무악동·회기동 모두 최저 9~10° / 최고 11°로 하루 종일 비(강수확률 100%)가 내려요. 미세먼지는 좋음이에요.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "10° ~ 11°",
          "condition": "종일 비 (강수확률 100%)",
          "badges": [
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "인사동 아리수갤러리 '2026 종로 경공방 특별전' 오늘(12/7) 마지막 날 (무료)",
            "북촌마을안내소 '동림매듭공방 매듭공예 전시' 오늘 개막 (~12/13, 무료)",
            "18:30~20:00 태평로 대경빌딩 앞 집회 신고(500명) · 무악동 직접 통제 없음"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "9° ~ 11°",
          "condition": "오전 이슬비 · 오후 비 (84~86%)",
          "badges": [
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "청량리동 주민센터 동네배움터 '비니 만들기(손뜨개)' 신청 오늘 18:00 마감",
            "경희대 평화의전당 12/11~13 정승환 콘서트 예정(금~일 저녁 혼잡 예고)"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘·이번 주 핵심 일정",
      "summary": "월요일(10:00~17:30) 깊은 작업 시간대에 해커톤 기획안을 마무리하기 좋아요.",
      "items": [
        {
          "type": "todo",
          "when": "오늘 23:59",
          "title": "Dopamine Seoul 24 해커톤 예선 기획안 마감",
          "detail": "팀 병합(one1more) 및 참가 접수 완료 · 본선 12/18~19 성수(총상금 1,500만 원)",
          "badge": {
            "text": "D-DAY",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "오늘 09:00~",
          "title": "남영역 롯데캐슬 헤리티지 청약 접수",
          "detail": "공실 청년 1세대 전산 추첨 · 엘리스 회원가입 후 접수 (오전 9시 알림 예정)",
          "badge": {
            "text": "오늘접수",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "오늘 19:00~22:00",
          "title": "행동연구방법론 강의",
          "detail": "오후 내내 비 예보라 우산 지참 필수 · 노션 시험공부 #3은 12/12 마감",
          "badge": {
            "text": "수업",
            "tone": "muted"
          }
        },
        {
          "type": "todo",
          "when": "~12/7 23:00",
          "title": "돌곶이역 화랑 어반트리움 · 라봄성동 추가모집",
          "detail": "왕십리역 라봄성동 추가모집은 오늘 10:00 마감 · 화랑 어반트리움은 23:00 마감",
          "badge": {
            "text": "마감임박",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "내일(12/8) 09:00",
          "title": "용산 원효 루미니 · 서울역 어반허브 접수 시작",
          "detail": "내일 오전 9시 알림 예약 완료 · 화요일은 연강(10:30~16:45)이라 아침 챙기기",
          "badge": {
            "text": "내일",
            "tone": "muted"
          }
        }
      ]
    },
    {
      "id": "work",
      "icon": "💼",
      "title": "밤사이 소식 & 대기 중",
      "summary": "GitHub 협업 초대가 새로 왔고, LH수서1 서류는 안 내셔도 돼요.",
      "items": [
        {
          "type": "status",
          "title": "GitHub CocoRoF/star-relay 협업 초대",
          "detail": "어제(12/6) 17:11 초대 메일 도착 (7일 내 수락 필요, ~12/13)",
          "badge": {
            "text": "초대수락",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "title": "LH수서1 행복주택 서류제출 기간(12/7~12/11)",
          "detail": "12/4 서류제출 대상자 명단 미선정이라 제출 불필요 · 캘린더 정리 여부 확인",
          "badge": {
            "text": "제출안함",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "Outlier·Mercor 탈퇴 및 개인정보 파기",
          "detail": "Outlier 티켓 #5377158 검토 중 · Mercor 최대 7일 내 완료 메일 대기 (매일 17:30 감시)",
          "badge": {
            "text": "감시중",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "title": "동계방학 조교 근무시간 메일 회신 대기",
          "detail": "12/1 발송 후 6일째 미회신 · 필요 시 정중한 리마인드 메일 초안 준비 가능",
          "badge": {
            "text": "리마인드?",
            "tone": "wait"
          }
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
