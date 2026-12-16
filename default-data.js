/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-17T07:32:00+09:00",
  "date_label": "12월 17일 목요일",
  "headline": "2026년 12월 17일 목요일",
  "greeting": "목요일 아침 브리핑이에요",
  "message": "오늘은 정보처 조교 오전(08:45~11:45)·오후(13:00~17:00) 근무가 있는 날이에요. SPAR Spring 2027 지원이 드디어 열렸고, 밤에는 마장역 한영스테이 청약(23:00)과 서강대 음원 검수(23:59)가 마감됩니다. 오전 9시 전후로 이슬비가 그치니 점심시간(11:45~13:00)을 틈새 확인 시간으로 쓰시면 좋아요!",
  "focus": [
    {
      "label": "조교 근무",
      "value": "08:45 · 13:00",
      "tone": "soon"
    },
    {
      "label": "오늘 마감",
      "value": "청약 · 음원검수",
      "tone": "urgent"
    },
    {
      "label": "오전 이슬비",
      "value": "3° ~ 5°",
      "tone": "ok"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "🌦️",
      "title": "날씨 & 동네 소식",
      "summary": "무악동·회기동 모두 오전 9시 전후까지 이슬비가 조금 내린 뒤 낮에는 흐리고 최고 5°C까지 올라요. 미세먼지는 '좋음'입니다.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "3° ~ 5°",
          "condition": "오전 이슬비 후 흐림",
          "badges": [
            {
              "text": "초미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "오늘(12/17)부터 연말까지 종로2가 등 11개 주요 지점 시내버스 87개 노선 막차 새벽 1시 연장",
            "화~토 새벽 1~2시 올빼미버스 14개 노선 증차 및 서울광장 스케이트장 12/18 개장 예정"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "3° ~ 5°",
          "condition": "오전 이슬비 후 흐림",
          "badges": [
            {
              "text": "초미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "정보처 긴급 시스템 점검: 12/16~18 매일 23:00~익일 08:00 포털·인포21 중단",
            "동대문디자인플라자(DDP) '서울라이트 DDP 2026 겨울' 오늘(12/17)~12/31 개막"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘 일정 & 마감",
      "summary": "조교 근무 사이 점심시간(11:45~13:00)에 브리핑·지원 후보를 살피고, 퇴근 후 저녁 마감 2건을 챙기시면 딱 맞아요.",
      "items": [
        {
          "type": "todo",
          "when": "08:45~11:45 / 13:00~17:00",
          "title": "정보처 전산교육실 조교 근무",
          "detail": "조교 공지 시트 고장수리대장 37번(호관대 401 25번 PC 재부팅 조치 완료) 어제 추가됨",
          "badge": {
            "text": "조교 근무",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "오늘 23:00 마감",
          "title": "마장역 한영스테이 청약 접수 마감",
          "detail": "8호 18㎡대 청년(8,800만/35만~8,900만/36만) · 발표는 내일(12/18) 17:00",
          "badge": {
            "text": "오늘 23시",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "오늘 23:59 마감",
          "title": "서강대 NLP&ISDS 음원 검수 최종 마감",
          "detail": "검수 완료 및 서류 제출·보완까지 포함 (50개 12,500원~, 물량 소진 시 조기 마감)",
          "badge": {
            "text": "오늘 23:59",
            "tone": "urgent"
          }
        }
      ]
    },
    {
      "id": "status",
      "icon": "📋",
      "title": "새로 온 소식 & 대기 현황",
      "summary": "SPAR Spring 2027 지원이 오픈됐고, OpenTrain 새 AI Agent 평가 공고도 도착했어요.",
      "items": [
        {
          "type": "status",
          "title": "SPAR Spring 2027 펠로우 지원 오픈 (~1/13 AoE)",
          "detail": "186개 프로젝트 열림 · 자유서술 AI 작성·윤문 금지 규정에 맞춰 직접 작성 필요",
          "badge": {
            "text": "지원 오픈",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "OpenTrain 'AI Agent Evaluator (Korean)' 공고 ($26/hr)",
          "detail": "16주 · 개인 Gmail/Naver/Kakao/캘린더 연결 및 마스킹 화면녹화 조건 확인 후 지원 여부 판단",
          "badge": {
            "text": "조건 확인",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "원준 님 LinkedIn 1촌 수락 · 학내 공지 2건",
          "detail": "오늘 새벽 1촌 수락 확인 / 일반대학원 페이퍼팔 만족도 조사(~12/31) · 총학생회 임원 지원 회신 대기",
          "badge": {
            "text": "참고",
            "tone": "ok"
          }
        }
      ]
    }
  ],
  "footer_note": "날씨 출처: Apple Weather & AirKorea · 동네 소식: 서울특별시·관광안내소"
};
