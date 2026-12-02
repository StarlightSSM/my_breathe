/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-03T08:44:00+09:00",
  "date_label": "12월 3일 목요일",
  "headline": "2026년 12월 3일 목요일",
  "greeting": "수민 님, 목요일 아침 브리핑이에요",
  "message": "오전엔 이슬비 조금 내리다 오후엔 맑아져요! 조교 근무일이라 점심시간(11:45~13:00)에 브리핑 챙기시기 좋아요.",
  "focus": [
    {
      "label": "조교 근무",
      "value": "08:45~17:00",
      "tone": "ok"
    },
    {
      "label": "총학·더스튜디오",
      "value": "12/4 · 12/6",
      "tone": "urgent"
    },
    {
      "label": "오전 이슬비",
      "value": "9~11°",
      "tone": "wait"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "🌦️",
      "title": "날씨 & 동네 소식",
      "summary": "10시까지 이슬비 조금 뒤 오후엔 맑고 선선해요(9~11°). 미세먼지는 좋음~보통.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "4° ~ 11°",
          "condition": "오전 이슬비 · 오후 맑음",
          "badges": [
            {
              "text": "미세먼지 좋음~보통",
              "tone": "ok"
            }
          ],
          "bullets": [
            "종로 인사동 아리수갤러리 '2026 종로 경공방 특별전' (~12/7, 무료)",
            "12/31까지 보신각 등 서울 12월 연말 행사 순차 진행"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "4° ~ 11°",
          "condition": "오전 이슬비 · 오후 맑음",
          "badges": [
            {
              "text": "미세먼지 좋음~보통",
              "tone": "ok"
            },
            {
              "text": "교내 주차통제",
              "tone": "wait"
            }
          ],
          "bullets": [
            "평화의전당 콘서트 대관으로 오늘(12/3) 부분 · 12/4~7 전면 주차통제",
            "12/5(토) 07:00~18:00 미원관 삼거리~미대관 위험수목 정비공사"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘 일정 & 이번 주 마감",
      "summary": "오전·오후 조교 근무가 있고, 내일·주말 마감 일정이 다가오고 있어요.",
      "items": [
        {
          "type": "todo",
          "when": "08:45~17:00",
          "title": "정보처 조교 근무 (오전/오후)",
          "detail": "점심시간 11:45~13:00 사이 브리핑·논문 확인 추천",
          "badge": {
            "text": "근무",
            "tone": "ok"
          }
        },
        {
          "type": "todo",
          "when": "오늘 10:05~",
          "title": "무료체험단 · 퀸즈W 발표 확인",
          "detail": "10:05 체험단 당첨 확인 및 청량리역 퀸즈W 공홈 재확인",
          "badge": {
            "text": "확인",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "~12/4 금",
          "title": "일반대학원 총학생회 임원 지원",
          "detail": "노션에 등록된 내일 마감 일정",
          "badge": {
            "text": "D-1",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "~12/6 일",
          "title": "연신내 더스튜디오 163 서류 제출",
          "detail": "예비당첨 2번 · 모든 서류를 1개 PDF로 합쳐 구글 폼 제출",
          "badge": {
            "text": "D-3",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "~12/6 일",
          "title": "네이버 동계 인턴십 지원",
          "detail": "노션에 등록된 마감 일정",
          "badge": {
            "text": "D-3",
            "tone": "soon"
          }
        }
      ]
    },
    {
      "id": "work",
      "icon": "💼",
      "title": "밤사이 소식 & 진행 현황",
      "summary": "e2e-oracle-lab PR #3 머지 확인! 구글 연동 일시 장애로 지메일·캘린더는 복구 후 추가 반영 예정이에요.",
      "items": [
        {
          "type": "status",
          "title": "e2e-oracle-lab PR #3 머지",
          "detail": "Stage 2 평가·집계·사람 검증 파이프라인 반영 완료",
          "badge": {
            "text": "완료",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "구글 로그인 보안 알림 (12/2 16:52)",
          "detail": "SM-S938N 기기 새 로그인 안내 — 본인 기기 여부만 확인",
          "badge": {
            "text": "확인",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "title": "Daum 검색 API 종료 공지",
          "detail": "2027-01-02 신규 중단 · 04-02 종료 (school-eodiga 참고)",
          "badge": {
            "text": "참고",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "title": "어도비 스톡 AI 이미지 2장",
          "detail": "심사 중(In review) · W-8BEN 세금 서류 서명 남음",
          "badge": {
            "text": "심사중",
            "tone": "wait"
          }
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
