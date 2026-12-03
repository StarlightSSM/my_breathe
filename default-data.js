/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-04T07:25:00+09:00",
  "date_label": "12월 4일 금요일",
  "headline": "2026년 12월 4일 금요일",
  "greeting": "수민 님, 금요일 아침 브리핑이에요",
  "message": "오후·야간 조교 근무가 있어서 09:30~12:00 오전 집중 시간이 핵심이에요! 연남동 청약 마감(18시)과 어도비 스톡 W-8BEN 서명은 오전에 챙기시고, 17시 LH수서1 발표는 제가 바로 확인할게요.",
  "focus": [
    {
      "label": "오전 집중",
      "value": "09:30~12:00",
      "tone": "urgent"
    },
    {
      "label": "조교 근무",
      "value": "13~17 · 18~21",
      "tone": "ok"
    },
    {
      "label": "맑음 · 내일 비",
      "value": "1° ~ 10°",
      "tone": "ok"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "☀️",
      "title": "날씨 & 동네 소식",
      "summary": "오늘 맑고 포근해요(1~10°, 미세먼지 보통). 내일(토)은 폭우(97~98%) 예보라 우산 미리 챙겨 두세요.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "1° ~ 10°",
          "condition": "대체로 맑음",
          "badges": [
            {
              "text": "미세먼지 보통",
              "tone": "ok"
            }
          ],
          "bullets": [
            "오늘 07~08시 청운효자동·사랑채 동측 집회로 사직로·통일로 방면 혼잡 가능",
            "상촌재 '체코 크리스마스 오너먼트' 무료 전시 (12/5~31, 09~18시)"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "1° ~ 10°",
          "condition": "대체로 맑음",
          "badges": [
            {
              "text": "미세먼지 보통",
              "tone": "ok"
            },
            {
              "text": "교내 주차통제",
              "tone": "wait"
            }
          ],
          "bullets": [
            "평화의전당 광장 주차 전면통제 (오늘 06:00~12/7 01:00, 오늘 콘서트 2건 예정)",
            "기말시험 12/15~21 · 강의평가 12/1~21 진행 중"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘 일정 & 마감",
      "summary": "오전 집중 시간(09:30~12:00)에 마감 건을 처리하고, 오후 5시 발표는 별서리가 확인해요.",
      "items": [
        {
          "type": "todo",
          "when": "10:05",
          "title": "무료체험단 · SBA 설문 당첨 확인",
          "detail": "파우더룸 3건·SBA 만족도 조사 발표 확인 후 바로 알려드릴게요",
          "badge": {
            "text": "자동확인",
            "tone": "wait"
          }
        },
        {
          "type": "todo",
          "when": "13~17 · 18~21",
          "title": "정보처 조교 오후 · 야간 근무",
          "detail": "어제(12/3) 조교 공지사항 시트 수정분이 있으니 출근 전후 확인 추천",
          "badge": {
            "text": "근무",
            "tone": "ok"
          }
        },
        {
          "type": "todo",
          "when": "오늘 17:00",
          "title": "LH수서1 행복주택 서류대상자 발표",
          "detail": "17:05에 LH청약플러스에서 결과 확인해 바로 보고할게요",
          "badge": {
            "text": "발표",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "오늘 18:00",
          "title": "마포구 연남동 청년 공동체주택 마감",
          "detail": "조교 근무와 겹쳐 오전에 신청 여부 결정·이메일 접수 필요",
          "badge": {
            "text": "D-DAY",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "오늘 중",
          "title": "행동연구방법론 공부 · 학자금 사전신청",
          "detail": "노션 매일 기록지 오늘 마감 등록 항목 · 서울관광 프롬프톤 결과 대기",
          "badge": {
            "text": "D-DAY",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "~12/6 일",
          "title": "연신내 더스튜디오 163 서류 제출 (예비 2번)",
          "detail": "모든 서류를 1개 PDF로 합쳐 구글 폼 제출 (주말 마감)",
          "badge": {
            "text": "D-2",
            "tone": "urgent"
          }
        }
      ]
    },
    {
      "id": "work",
      "icon": "💼",
      "title": "밤사이 소식 & 진행 현황",
      "summary": "오픈소스 이슈 채택과 어도비 스톡 승인 소식이 왔어요! 새 행사 일정도 확인해 보세요.",
      "items": [
        {
          "type": "status",
          "title": "inspect_ai #6686 이슈 수정 완료",
          "detail": "제보하신 Windows 인코딩 버그가 accepted 라벨로 공식 머지·종결됐어요",
          "badge": {
            "text": "성과",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "어도비 스톡 심사 완료 (1건 승인)",
          "detail": "W-8BEN 세금 서류만 전자서명하시면 30% 원천징수 없이 정산 가능해요",
          "badge": {
            "text": "서명필요",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "title": "소이랩 AI. CONNECT 참가확정 (12/9~10)",
          "detail": "12/9 1·2·3부 무료강연 확정 — 캘린더 미등록 상태 (12/9 WYD와 중복)",
          "badge": {
            "text": "캘린더확인",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "title": "바바리안모터스 개인정보 삭제 완료",
          "detail": "시스템 내 복구 불가 삭제 및 수신 동의 철회 완료 회신 수신",
          "badge": {
            "text": "완료",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "어제(12/3) 13:18 새 기기 로그인 알림",
          "detail": "학교 대역 IP Windows 환경 Google·Notion 로그인 — 본인 사용이면 정상",
          "badge": {
            "text": "참고",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "title": "동계방학 조교 근무표 회신 대기",
          "detail": "12/1 발송 메일 5일째 미회신 · 12/10 경영대 손난로 배부 공지(11~13시)",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
