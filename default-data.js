/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-12T07:28:00+09:00",
  "date_label": "12월 12일 토요일",
  "headline": "2026년 12월 12일 토요일",
  "greeting": "토요일 아침 브리핑이에요",
  "message": "오늘은 이화여대 모두콘 2026 날이에요! 09:30 등록이라 입장 QR 챙기시고 따뜻하게 입고 나오세요. 어제 오후 Meta·Muse 연동이 본인이 맞는지 한 번만 확인해 주세요.",
  "focus": [
    {
      "label": "오늘 행사",
      "value": "모두콘 10시",
      "tone": "soon"
    },
    {
      "label": "오늘 확인",
      "value": "Meta·Muse 보안",
      "tone": "urgent"
    },
    {
      "label": "맑음·쌀쌀",
      "value": "-1° ~ 5°",
      "tone": "ok"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "☀️",
      "title": "날씨 & 동네 소식",
      "summary": "무악동·회기동·이화여대 모두 대체로 맑고 비 소식 없어요(-1°~5°C). 미세먼지는 보통이에요.",
      "items": [
        {
          "type": "place",
          "name": "무악동 · 이화여대",
          "temp": "-1° ~ 5°",
          "condition": "대체로 맑음",
          "badges": [
            {
              "text": "미세먼지 보통",
              "tone": "ok"
            }
          ],
          "bullets": [
            "오늘(12/12) 14시 보신각 집회·청와대 행진, 17:30 광화문마켓·18시 서울윈터페스티벌 개막식, 청계천 차 없는 거리(14시~)로 오후~저녁 종로·광화문 교통 혼잡 예상"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "-1° ~ 5°",
          "condition": "대체로 맑음",
          "badges": [
            {
              "text": "미세먼지 보통",
              "tone": "ok"
            }
          ],
          "bullets": [
            "12/12~13 경희대 평화의전당 콘서트(정승환 10주년)로 주말 캠퍼스·회기역 일대 혼잡 예상"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘 일정 & 자동 확인",
      "summary": "모두콘은 점심·세션 모두 현장 선착순이고, 끝난 뒤 홍대 WYD 팝업 홍보관 동선도 가까워요.",
      "items": [
        {
          "type": "todo",
          "when": "10:00~18:00",
          "title": "이화여대 모두콘 2026 (ECC)",
          "detail": "09:30 ECC 3번 출입구 등록 시작 · 입장 QR(12/9 발송) 지참 · 점심/세션 선착순",
          "badge": {
            "text": "오늘",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "10:00~20:00",
          "title": "[WYD] 홍대 팝업 홍보관 (~12/14)",
          "detail": "홍대 청년문화공간 JU · 모두콘 종료 후 동선이 가까워 들르기 좋아요",
          "badge": {
            "text": "~12/14",
            "tone": "ok"
          }
        },
        {
          "type": "todo",
          "when": "10:05 / 20:00",
          "title": "자동 확인 및 리마인드 2건",
          "detail": "10:05 파우더룸 닥터포헤어 당첨 재확인 · 20:00 총학생회 지원 및 자격증 지원 알림",
          "badge": {
            "text": "자동",
            "tone": "ok"
          }
        }
      ]
    },
    {
      "id": "work",
      "icon": "🔍",
      "title": "어제 오후 변동 & 다가오는 마감",
      "summary": "어제 16시대 Meta·Muse 연동 확인과 월요일(12/14) 기말·청약 러시 대비가 필요해요.",
      "items": [
        {
          "type": "status",
          "title": "Google 'Muse' 연동 & Meta 프로필 통합",
          "detail": "어제 16:45 Meta 7개 프로필 통합, 16:51 Muse Google 데이터 허용 알림 · 본인 작업 여부 확인 필요",
          "badge": {
            "text": "확인필요",
            "tone": "urgent"
          }
        },
        {
          "type": "status",
          "title": "총학생회 지원 메일 발송 예약",
          "detail": "국제캠 착오 건 정정 완료 · 서울캠 앞으로 12/14(월) 10:00 발송 예약됨",
          "badge": {
            "text": "예약됨",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "조교 공지사항 · 주간회의록 시트 수정",
          "detail": "어제 17:00·20:28 수정 감지 (API 할당량 제한으로 내용은 직접 확인 필요)",
          "badge": {
            "text": "참고",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "주말~월요일 주요 마감",
          "detail": "12/13 밥스누 생식 후기 마감 · 12/14 행동연구방법론 기말 & 청년주택 7곳 접수 오픈",
          "badge": {
            "text": "다가옴",
            "tone": "soon"
          }
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
