/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-19T07:25:00+09:00",
  "date_label": "12월 19일 토요일",
  "headline": "2026년 12월 19일 토요일",
  "greeting": "토요일 아침 브리핑이에요",
  "message": "새벽에 1~10순위 초안까지 열심히 달리셨죠! 오전 10시 SPAR 재검토 리마인드를 맞춰 두었고, 오늘은 GDGoC 커피챗 기간 마지막 날이자 16시 브릭스 방배 청약 발표가 있어요. 밤 19시부터 경희대 포털·인포21 점검이 있으니 학사 확인은 그전에 챙겨 두세요.",
  "focus": [
    {
      "label": "10:00 리마인드",
      "value": "SPAR 재검토",
      "tone": "ok"
    },
    {
      "label": "16:00 발표",
      "value": "브릭스 방배",
      "tone": "soon"
    },
    {
      "label": "19:00~ 점검",
      "value": "인포21 중지",
      "tone": "urgent"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "⛅",
      "title": "날씨 & 동네 소식",
      "summary": "무악동·회기동 모두 구름 많고 영하권 추위가 이어져요(-5°~1°C). 미세먼지는 '좋음' 수준입니다.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "-5° ~ 0°",
          "condition": "구름 많음 (체감 -6°)",
          "badges": [
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "오늘(12/19) 11:30~19:00 종로 도심 집회 다수 · 덕수궁길(12~18시)·청계천로(14시~) 일부 통제",
            "청계광장~삼일교 '서울빛초롱축제'(18:00~23:00) 및 광화문마켓 무료 진행 중"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "-5° ~ 1°",
          "condition": "구름 많음 (체감 -5°)",
          "badges": [
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "경희대 평화의전당 주차 부분통제(오늘 06~24시, 내일 06시~월 01시 전면통제)",
            "답십리시네마 연말 무료 영화(오늘·내일 10시/14시, 사전신청) 및 DDP 서울라이트 진행 중"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘 일정 & 마감 임박",
      "summary": "오늘 밤 포털 점검과 내일 마감되는 재검수·공모전·청약을 놓치지 않도록 챙겼어요.",
      "items": [
        {
          "type": "todo",
          "when": "10:00",
          "title": "SPAR Spring 2027 신청서 재검토 리마인드",
          "detail": "1~10순위 영문 답변(단어 수·인칭) 최종 점검 및 추가 둘러볼 프로젝트 확인 예정",
          "badge": {
            "text": "예약됨",
            "tone": "ok"
          }
        },
        {
          "type": "todo",
          "when": "16:00 / 오늘까지",
          "title": "브릭스 방배 발표 & GDGoC 커피챗 마감",
          "detail": "16:00 브릭스 방배 청약 발표 예정 · GDGoC KHU Core Team 커피챗 기간 마지막 날(최종 발표 12/23)",
          "badge": {
            "text": "오늘",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "19:00 ~ 내일 08:00",
          "title": "경희대 인포21·포털 긴급 시스템 점검",
          "detail": "12/19 19시~12/20 08시, 12/20 23시~12/21 08시 로그인 불가 (Term Paper·기말 과제 확인은 19시 전 권장)",
          "badge": {
            "text": "시스템 점검",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "내일(12/20) 마감",
          "title": "주말 마감 3건 (서강대 재검수 · 에어스페이스 · 매경 공모전)",
          "detail": "서강대 음원 24개 재검수(~12/21 00:00, 내일 14시 리마인드) · 관악구 에어스페이스 신림 3·4호점(12/20 14:00) · 매경 AladdinX(12/20 23:59)",
          "badge": {
            "text": "주말 마감",
            "tone": "urgent"
          }
        }
      ]
    },
    {
      "id": "status",
      "icon": "📋",
      "title": "새로 온 소식 & 확인 필요",
      "summary": "간밤에 도착한 지원 결과와 계정·저장공간 보안 알림을 확인해 주세요.",
      "items": [
        {
          "type": "status",
          "title": "The Horowitz Andreessen Academy 지원 결과",
          "detail": "오늘 새벽 04:53 메일로 founding class 미선발(최종 결정, 피드백 없음) 통보 도착",
          "badge": {
            "text": "결과 확인",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "title": "카카오계정 새 환경 로그인 & Dropbox 용량 확보 안내",
          "detail": "12/19 01:19 뤼튼(Chrome QR) 로그인 알림(본인 여부 확인) / Dropbox 용량 초과로 일부 파일 삭제·공유폴더 탈퇴(30일 내 복구 가능)",
          "badge": {
            "text": "확인 필요",
            "tone": "urgent"
          }
        },
        {
          "type": "status",
          "title": "동계방학 전산교육실 청소 일정표 & 학내 회신 대기",
          "detail": "12/22~1/22 청운관 화요일 담당 배정 / 총학생회 임원 지원 5일차·연구 문의 9일차 회신 대기",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        }
      ]
    }
  ],
  "footer_note": "날씨 출처: Apple Weather & AirKorea · 동네 소식: 이데일리·경희대 공지·동대문탐탐"
};
