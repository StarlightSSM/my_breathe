/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-11T07:24:00+09:00",
  "date_label": "12월 11일 금요일",
  "headline": "2026년 12월 11일 금요일",
  "greeting": "금요일 아침 브리핑이에요",
  "message": "새벽에 promptfoo PR #12527이 머지됐어요 🎉 어제 pynguin에 이어 연속 머지네요! 오늘은 09시 브릭스 방배 청약이 열리고, 13시~21시 조교 근무가 있어요.",
  "focus": [
    {
      "label": "오픈소스",
      "value": "promptfoo 머지",
      "tone": "ok"
    },
    {
      "label": "오늘 일정",
      "value": "조교 13~21시",
      "tone": "soon"
    },
    {
      "label": "구름·밤 비",
      "value": "2° ~ 8°",
      "tone": "ok"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "⛅",
      "title": "날씨 & 동네 소식",
      "summary": "낮엔 구름 조금(7~8°C)이고 밤늦게 이슬비(52~56%) 가능성이 있어요. 미세먼지는 좋음이에요.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "2° ~ 7°",
          "condition": "구름 조금 · 밤 이슬비 가능",
          "badges": [
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "오늘(12/11)부터 광화문광장 '서울라이트 광화문'(18:00~23:00, 무료) & '광화문마켓'(17:30~22:30) 개막",
            "주말 무료 전시: 아트 스페이스 보안1 손희민 개인전 <키르카>(~12/13)"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "3° ~ 8°",
          "condition": "구름 조금 · 밤 이슬비 가능",
          "badges": [
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "오늘(12/11)~13일 경희대 평화의전당 콘서트(오늘 20:00)로 저녁 캠퍼스·회기역 일대 혼잡 예상"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘 핵심 일정 & 자동 확인",
      "summary": "오전 집중 시간(09:30~12:00)에 과제·마감 준비하시고, 13시부터 조교 오후·야간 근무가 이어져요.",
      "items": [
        {
          "type": "todo",
          "when": "09:00~",
          "title": "이수역 브릭스 방배 청약 접수 시작",
          "detail": "최초모집 79호 · 민간 일반공급 소득·자산 무관 (~12/14)",
          "badge": {
            "text": "오늘오픈",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "10:00~10:35",
          "title": "오전 자동 브리핑 4건 예정",
          "detail": "10:00 청년주택·논문 리뷰 / 10:05 파우더룸 닥터포헤어 발표 / 10:35 개발·해커톤 확인",
          "badge": {
            "text": "자동확인",
            "tone": "ok"
          }
        },
        {
          "type": "todo",
          "when": "13:00~21:00",
          "title": "정보처 조교 오후·야간 근무",
          "detail": "13:00~17:00 오후 근무 · 18:00~21:00 야간 근무 (LH수서1은 미선정이라 제출 대상 아님)",
          "badge": {
            "text": "근무",
            "tone": "muted"
          }
        }
      ]
    },
    {
      "id": "work",
      "icon": "💼",
      "title": "메일 & 대외 진행 상황",
      "summary": "promptfoo PR 머지 완료! Adobe Stock 1건 거절과 어제 오후 학교 IP 로그인 여부를 확인해 주세요.",
      "items": [
        {
          "type": "status",
          "title": "GitHub promptfoo PR #12527 머지",
          "detail": "오늘 새벽 02:29 main 머지 및 이슈 #12525 완료 종료 (pynguin #160에 이어 연속 머지)",
          "badge": {
            "text": "머지완료",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "Adobe Stock 제출물 1건 거절",
          "detail": "어젯밤 23:01 검토 완료 메일(수락 0 / 대기 0 / 거절 1) · 사유는 대시보드 확인 필요",
          "badge": {
            "text": "확인필요",
            "tone": "urgent"
          }
        },
        {
          "type": "status",
          "title": "서울대 연구실 후속 과제 메일",
          "detail": "어제 13:11 2~3월 가능 일정 회신 발송 완료 · 12/15경 교수님 답신 대기",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "Dropbox·Notion 새 기기 로그인 & 용량",
          "detail": "어제 14:58 학교 대역(Windows Chrome) 로그인 알림 · Dropbox는 12/16 전 용량 정리 필요",
          "badge": {
            "text": "보안확인",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "title": "Outlier 개인정보 삭제 (#5377158)",
          "detail": "계정 미조회 회신 상태 · 재접수 여부 결정 대기",
          "badge": {
            "text": "보류",
            "tone": "muted"
          }
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
