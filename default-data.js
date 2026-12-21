/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-22T07:29:00+09:00",
  "date_label": "12월 22일 화요일",
  "headline": "2026년 12월 22일 화요일",
  "greeting": "화요일 아침 브리핑이에요",
  "message": "오늘은 청운관 조교실 화요일 청소 당번 날이고, 오후 5시에 소프트웨어 구독 지원(선착순)과 국민연금 전자문서 열람 기한(17:17)이 마감돼요! 초미세먼지가 나쁨이라 마스크 챙기세요.",
  "focus": [
    {
      "label": "오늘 담당",
      "value": "청운관 청소",
      "tone": "soon"
    },
    {
      "label": "오늘 17시",
      "value": "SW지원·전자문서",
      "tone": "urgent"
    },
    {
      "label": "오늘 14시",
      "value": "SH 화곡 발표",
      "tone": "wait"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "😷",
      "title": "날씨 & 동네 소식",
      "summary": "0°~6°C 구름 조금, 비 소식은 없지만 오전 초미세먼지(PM2.5)가 1시간 기준 나쁨이에요.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "0° ~ 6°",
          "condition": "구름 조금 · 강수 0%",
          "badges": [
            {
              "text": "초미세먼지 나쁨(41)",
              "tone": "urgent"
            }
          ],
          "bullets": [
            "종로구, 무악동 등 4곳 골목형상점가 신규 지정(12/21)"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "-1° ~ 6°",
          "condition": "구름 조금 · 강수 0%",
          "badges": [
            {
              "text": "초미세먼지 나쁨(44)",
              "tone": "urgent"
            }
          ],
          "bullets": [
            "경희대 서울캠 중앙도서관 1·3층 환경개선공사(~2/28)로 일부 이용 제한"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘 할 일 & 마감",
      "summary": "오전 중 학교 기기에서 SPAR 지원서 확인과 청소를 마치고, 17시 전 마감 건들을 챙기면 좋아요.",
      "items": [
        {
          "type": "todo",
          "when": "오늘 중",
          "title": "청운관 전산교육실 동계방학 청소 담당",
          "detail": "12/21 수정된 일정표 기준 화요일 청운관 담당에 포함됨",
          "badge": {
            "text": "오늘 당번",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "오늘 17:00",
          "title": "총학생회 소프트웨어 구독 지원 마감",
          "detail": "2026-2학기 선착순 50명, 최대 10만 원 지원",
          "badge": {
            "text": "마감",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "오늘 17:17",
          "title": "국민연금 자격변동확인통지서 열람 기한",
          "detail": "네이버앱 '마이 전자문서'에서 본인인증 후 열람 필요 (미열람 시 종이우편 발송 가능)",
          "badge": {
            "text": "기한",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "14:00 / 23:00",
          "title": "청약 발표·서류제출 및 마감",
          "detail": "SH 화곡 발표(14:00) · LH 서울가좌·휘경 서류제출(12/22~24) · 성북펠릭스·루체스테이션 마감(~23:00)",
          "badge": {
            "text": "청약",
            "tone": "wait"
          }
        }
      ]
    },
    {
      "id": "status",
      "icon": "🔍",
      "title": "계정 알림 & 진행 현황",
      "summary": "어젯밤 보안 알림과 주요 진행 건 요약이에요.",
      "items": [
        {
          "type": "status",
          "title": "Scribd Google 로그인 공유 알림",
          "detail": "12/21 21:06 로그인 기록. 본인 이용이면 별도 조치 불필요",
          "badge": {
            "text": "확인",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "SPAR Spring 2027 지원서 확인",
          "detail": "대화 기록 원문 45개 블록 복구본 준비 완료 · 학교 기기 브라우저 확인 예정",
          "badge": {
            "text": "백업 완료",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "내일(12/23) 예정",
          "detail": "미아 헤리츠타워 청약 알림(00:00) · GDGoC Core Team 최종 발표 · 책 Grit 반납일",
          "badge": {
            "text": "D-1",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "서울대 리마인드 메일 & JetBrains 안내",
          "detail": "어제 발송한 메일은 회신 대기 중 · JetBrains 비상업용 AI Free tier 2027-01-21 종료 예정",
          "badge": {
            "text": "참고",
            "tone": "muted"
          }
        }
      ]
    }
  ],
  "footer_note": "날씨 출처: Apple Weather & AirKorea · 동네 소식: 서울진·경희대 대학주보"
};
