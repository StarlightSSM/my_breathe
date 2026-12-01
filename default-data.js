/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-02T07:20:00+09:00",
  "date_label": "12월 2일 수요일",
  "headline": "2026년 12월 2일 수요일",
  "greeting": "수민 님, 수요일 아침 브리핑이에요",
  "message": "오늘은 종일 비어 있는 집중 날! 오후 1시·5시 청약 발표 2건은 제가 바로 확인해서 알려드릴게요.",
  "focus": [
    {
      "label": "청약 발표",
      "value": "2건",
      "tone": "soon"
    },
    {
      "label": "서류 마감",
      "value": "12/6",
      "tone": "urgent"
    },
    {
      "label": "밤부터 비",
      "value": "75%",
      "tone": "wait"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "🌧️",
      "title": "날씨 & 동네 소식",
      "summary": "낮엔 12~13°로 포근하지만 자정부터 비가 오고, 1호선·경의중앙선 지연이 잦아요.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "3° ~ 12°",
          "condition": "흐림 · 밤 비",
          "badges": [
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "10:30~12:00 당주동 KB국민카드 앞 집회(300명)",
            "서울광장 스케이트장 12/18 개장 (1시간 1,000원)"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "3° ~ 13°",
          "condition": "흐림 · 밤 비",
          "badges": [
            {
              "text": "미세먼지 좋음~보통",
              "tone": "ok"
            },
            {
              "text": "열차 지연 주의",
              "tone": "urgent"
            }
          ],
          "bullets": [
            "철도노조 준법투쟁 7일차(~12/4)로 1호선·경의중앙선 20분 이상 지연 잦음",
            "경희대 미대 제58회 졸업전시 오늘(12/2) 마지막 날 (KUMA미술관)",
            "평화의전당 콘서트 대관으로 12/3 부분 · 12/4~7 전면 주차통제"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘 일정 & 이번 주 마감",
      "summary": "고정 수업·근무 없는 수요일이에요. 발표 확인과 서류 준비에 딱 좋아요.",
      "items": [
        {
          "type": "todo",
          "when": "13:00 발표",
          "title": "왕십리역 라봄성동 청약 발표",
          "detail": "13:05에 별서리가 결과 확인해 드려요",
          "badge": {
            "text": "발표",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "17:00 발표",
          "title": "청량리역 퀸즈W 청약 발표",
          "detail": "17:05에 별서리가 결과 확인해 드려요",
          "badge": {
            "text": "발표",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "12/2~12/6",
          "title": "[WYD] 2027 성수 팝업 홍보관",
          "detail": "성수동 카페 517랩 (11:00~21:00)",
          "badge": {
            "text": "전시",
            "tone": "ok"
          }
        },
        {
          "type": "todo",
          "when": "~12/6 일",
          "title": "연신내 더스튜디오 163 서류 제출",
          "detail": "17A(803호) 예비당첨 2번 · 구글 폼 제출 마감",
          "badge": {
            "text": "D-4",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "~12/16",
          "title": "Dropbox 용량 초과 정리",
          "detail": "기한 내 미조치 시 파일 삭제 안내 도착",
          "badge": {
            "text": "주의",
            "tone": "urgent"
          }
        }
      ]
    },
    {
      "id": "work",
      "icon": "💼",
      "title": "프로젝트 · 지원 현황",
      "summary": "밤사이 school-eodiga 운영 서버가 열렸고, 지원·체험단 건들은 대기 중이에요.",
      "items": [
        {
          "type": "status",
          "title": "school-eodiga 운영 서버 & GEO 진단",
          "detail": "school-eodiga.duckdns.org 가동 확인 · GEO 진단 보고서(.docx) 수신",
          "badge": {
            "text": "오픈",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "Welo Data · 이빗 · 프리모아 · 위시켓",
          "detail": "심사 결과 및 클라이언트 회신 감시 중",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "파우더룸 · 스타일씨 · 리뷰노트 체험단",
          "detail": "내일(12/3)부터 순차 발표 확인 예정",
          "badge": {
            "text": "12/3~",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "title": "Alignerr Zara · Mercor · Outlier",
          "detail": "여유 있으실 때 직접 인터뷰/영상 진행",
          "badge": {
            "text": "직접",
            "tone": "soon"
          }
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
