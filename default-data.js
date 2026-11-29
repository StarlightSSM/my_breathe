/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-11-30T07:25:00+09:00",
  "date_label": "11월 30일 월요일",
  "headline": "2026년 11월 30일 월요일",
  "greeting": "수민 님, 11월 마지막 날 브리핑이에요",
  "message": "오늘 청약 8건이 한꺼번에 열려요. 당일 마감 4건부터 챙기고, 낮 딥워크 시간엔 기말·빅분기 중 골라 보세요.",
  "focus": [
    {
      "label": "당일 마감",
      "value": "5건",
      "tone": "urgent"
    },
    {
      "label": "저녁 강의",
      "value": "19:00",
      "tone": "soon"
    },
    {
      "label": "미세먼지",
      "value": "좋음",
      "tone": "ok"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "🌤️",
      "title": "날씨 & 동네 소식",
      "summary": "큰 추위는 없고 낮엔 14°로 포근해요. 저녁 전철 지연만 유의하세요.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "5° ~ 14°",
          "condition": "구름 많다가 맑음",
          "badges": [
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "종로구 지방세 환급금 11월 신청 오늘(11/30) 마감",
            "강수 확률 0%, 가벼운 외투면 충분해요"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "3° ~ 14°",
          "condition": "구름 많다가 맑음",
          "badges": [
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            },
            {
              "text": "전철 지연 유의",
              "tone": "soon"
            }
          ],
          "bullets": [
            "철도노조 준법투쟁(~12/4)으로 1호선·경의중앙선 지연 지속",
            "경희대 2학기 교외 주거비 'Cheer-up 장학' 신청 중(~12/11)"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘 일정 & 마감",
      "summary": "청약 오픈 8건 중 오늘 끝나는 4건과 책 반납부터 챙겨요.",
      "items": [
        {
          "type": "todo",
          "when": "09:00~17:00",
          "title": "회기역 하트리움 청약 (당일 마감)",
          "detail": "두진 홈페이지 접수 · 동대문구 1순위",
          "badge": {
            "text": "오늘 마감",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "09:00~23:00",
          "title": "연신내 더스튜디오163 · 루미노816",
          "detail": "163은 17A/19B 중 1개만 · 루미노 35C 동시 가능",
          "badge": {
            "text": "오늘 마감",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "09:00~23:00",
          "title": "신대방삼거리역 골드타워",
          "detail": "네이버폼 접수 (2027.03 이후 보증보험 미가입 유의)",
          "badge": {
            "text": "오늘 마감",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "~14:00",
          "title": "종로구 옥류서원(SH) 이메일 마감",
          "detail": "이메일 단독 접수",
          "badge": {
            "text": "오늘 마감",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "09:00 / 10:00",
          "title": "청량리 퀸즈W · 센터스퀘어 · LH 행복주택",
          "detail": "내일~모레 마감 · LH 3곳 중 1곳만 선택",
          "badge": {
            "text": "오픈",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "오늘 중",
          "title": "UX 서적 책 반납 예정일",
          "detail": "도서관 반납 체크",
          "badge": {
            "text": "반납",
            "tone": "muted"
          }
        },
        {
          "type": "todo",
          "when": "10:00~17:30",
          "title": "월요일 딥워크 블록",
          "detail": "네트워크과학 Lec05~07 정리 또는 빅분기 문어CBT 13회 진단",
          "badge": {
            "text": "집중",
            "tone": "ok"
          }
        },
        {
          "type": "todo",
          "when": "19:00~22:00",
          "title": "행동연구방법론 강의",
          "detail": "저녁 수업 (전철 지연 여유 두고 이동)",
          "badge": {
            "text": "수업",
            "tone": "soon"
          }
        }
      ]
    },
    {
      "id": "work",
      "icon": "💼",
      "title": "지원 · 수익화 & 대행 현황",
      "summary": "외주 2건·이빗은 대기 중, 노트북 직접 응시 2건 남았어요.",
      "items": [
        {
          "type": "status",
          "title": "프리모아 #48612 · 위시켓 #159804",
          "detail": "제출 완료 · 클라이언트 회신 대기",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "이빗(EBIT) 한국어 AI 평가",
          "detail": "1차 설문 심사 중 · 1시간마다 메일 확인 중",
          "badge": {
            "text": "심사 중",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "Outlier · Mercor",
          "detail": "1분 한국어 영상 · 33분 AI 인터뷰 노트북 응시 필요",
          "badge": {
            "text": "직접 응시",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "title": "전자책 비밀번호 문의",
          "detail": "상대방 피클 비서에게 문의 전달 · 회신 대기",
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
      "title": "체험단 & 챙길 것",
      "summary": "체험단 10건 발표 대기 중, 오늘 10시 이후 결과도 확인해요.",
      "items": [
        {
          "type": "status",
          "title": "카카오 6건 · 리뷰노트 9건 · 과일나라 1건",
          "detail": "오늘(11/30) 카카오 확인 · 12/7~10 순차 발표",
          "badge": {
            "text": "발표 대기",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "Replit 개인 프로젝트 백업",
          "detail": "12/30 이후 삭제 예정 안내 메일 수신",
          "badge": {
            "text": "참고",
            "tone": "muted"
          }
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
