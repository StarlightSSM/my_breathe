/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-05T07:30:00+09:00",
  "date_label": "12월 5일 토요일",
  "headline": "2026년 12월 5일 토요일",
  "greeting": "수민 님, 토요일 아침 브리핑이에요",
  "message": "기분 좋은 당첨 소식 2건(SBA 커피 기프티콘·파우더룸 생식 체험단)이 도착했어요! 오늘은 11시부터 비가 많이 오니 고해성사 외출 때 우산 꼭 챙기시고, 내일(12/6) 마감인 더스튜디오 163 서류와 부산 Steam 로그인 보안만 확인해 주세요.",
  "focus": [
    {
      "label": "당첨 소식",
      "value": "SBA · 파우더룸",
      "tone": "ok"
    },
    {
      "label": "더스튜디오 163",
      "value": "내일 마감",
      "tone": "urgent"
    },
    {
      "label": "폭우(99%)",
      "value": "4° ~ 10°",
      "tone": "wait"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "🌧️",
      "title": "날씨 & 동네 소식",
      "summary": "무악동·회기동 모두 11시 이후 비, 오후 3시 전후 폭우(99%) 예보예요. 미세먼지는 보통입니다.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "5° ~ 10°",
          "condition": "폭우 (11시~ 비)",
          "badges": [
            {
              "text": "미세먼지 보통",
              "tone": "ok"
            }
          ],
          "bullets": [
            "무악동 자체 도로통제·집회 없음 (외출 시 우산 필수)",
            "상촌재 '체코 크리스마스 오너먼트' 워크숍(무료) · 낙원악기상가 종로 문화사업 성과공유회"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "4° ~ 10°",
          "condition": "폭우 (11시~ 비)",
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
            "경희대 평화의전당 패닉 콘서트(17:00) · 광장 주차 전면통제 (~12/7 01:00)",
            "오후~저녁 정문·후문·회기역 일대 혼잡 / 인근 성북구청 마켓 교통통제(11:00~)"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘·주말 일정 & 마감",
      "summary": "오늘 돌곶이역 청약이 시작되고, 내일(일)은 더스튜디오 163 서류 마감이에요.",
      "items": [
        {
          "type": "todo",
          "when": "오늘 중",
          "title": "고해성사 · 11시 이후 비",
          "detail": "오후 3시 무렵 비가 가장 강하니 우산 챙겨 다녀오세요",
          "badge": {
            "text": "일정",
            "tone": "ok"
          }
        },
        {
          "type": "todo",
          "when": "12/5 ~ 12/7",
          "title": "돌곶이역 화랑 어반트리움 청약 접수",
          "detail": "오늘 00:00 시작 ~ 월요일 23:00 마감 (주말 중 여유 있게 진행)",
          "badge": {
            "text": "접수중",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "오늘 마감",
          "title": "노션: 12/6 네이버 동계 인턴십 지원하기",
          "detail": "매일 기록지 기준 마감일이 오늘(12/5)로 잡혀 있어요",
          "badge": {
            "text": "D-DAY",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "~12/6(일)",
          "title": "연신내 더스튜디오 163 서류 제출 (예비 2번)",
          "detail": "모든 서류를 1개 PDF로 합쳐 구글 폼 제출 (기한 내 미제출 시 지위 상실)",
          "badge": {
            "text": "D-1",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "~12/13(토)",
          "title": "파우더룸 밥스누 파이토100 생식 후기",
          "detail": "당첨 확정! 미션 마감일 12/13 캘린더에 등록해 두었어요",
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
      "title": "결과 발표 & 확인 필요",
      "summary": "SBA·파우더룸 당첨에 이어 어도비 스톡 W-8BEN도 최종 승인됐어요.",
      "items": [
        {
          "type": "status",
          "title": "SBA SNS 만족도 조사 당첨 🎉",
          "detail": "어제(12/4 16:45) 블로그 댓글 발표 확인 · 메가커피 아메리카노 30일 내 발송 예정",
          "badge": {
            "text": "당첨",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "LH수서1 서류제출 대상자 미선정",
          "detail": "14A(150명) 명단 미포함 → 12/7~11 서류제출 대상 아님 (예비 발표 2027-03-26)",
          "badge": {
            "text": "미선정",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "title": "어도비 스톡 W-8BEN 승인 완료",
          "detail": "조세협약 감면 적용 완료! 저장된 시안 2·3번은 말씀 주시면 바로 제출해요",
          "badge": {
            "text": "완료",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "Steam 부산 로그인 보안 확인",
          "detail": "12/4 13:55 부산 Steam Guard 로그인 · 17:56 Windows Google 로그인 — 본인 아닐 시 비번 변경 필요",
          "badge": {
            "text": "보안확인",
            "tone": "urgent"
          }
        },
        {
          "type": "status",
          "title": "전산교육실 조교 공지사항 시트 수정됨",
          "detail": "어제 17:23 동료 수정분 있음 (12/2 이후 미열람)",
          "badge": {
            "text": "참고",
            "tone": "wait"
          }
        }
      ]
    }
  ],
  "footer_note": "매일 아침 07:16에 이 화면을 새로 채워요."
};
