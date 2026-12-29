/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-30T07:27:00+09:00",
  "date_label": "12월 30일 수요일",
  "headline": "2026년 12월 30일 수요일",
  "greeting": "아침 -4~-5°, 낮엔 4°까지 오르고 맑은 수요일이에요!",
  "message": "오늘은 고정 일정 없는 자유일이라 집중하기 딱 좋아요. 정오 청약 발표(장한평역 유니트125), 오후 2시 동물 쇼츠 첫 루틴, Google One 결제수단 확인만 챙기시면 돼요.",
  "focus": [
    {
      "label": "낮 기온",
      "value": "4°",
      "tone": "ok"
    },
    {
      "label": "12시 발표",
      "value": "유니트",
      "tone": "soon"
    },
    {
      "label": "12/31 눈",
      "value": "55%",
      "tone": "wait"
    }
  ],
  "sections": [
    {
      "id": "today",
      "icon": "⏰",
      "title": "오늘(12/30) 챙길 것",
      "summary": "캘린더 일정은 비어 있어요. 정오 청약 발표와 오후 2시 쇼츠 루틴이 핵심이에요.",
      "items": [
        {
          "type": "todo",
          "when": "12:00",
          "title": "장한평역 유니트125 당첨 발표",
          "detail": "정오 알림 등록 완료 · 결과 확인 후 후속 일정 챙길 예정",
          "badge": {
            "text": "발표",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "14:00",
          "title": "동물 감성 쇼츠 매일 제작 첫 실행 (EP.2)",
          "detail": "다람쥐·반딧불이 외 새 동물 스토리보드 + 100자 이내 설명 초안 자동 준비",
          "badge": {
            "text": "루틴",
            "tone": "ok"
          }
        },
        {
          "type": "todo",
          "when": "결제",
          "title": "Google One(AI Plus 400GB) 결제수단 오류 확인",
          "detail": "연결 계좌(Woori-6744) 이용 불가 안내 도착(이미 열람됨) · 구독 유지 원하면 수단 업데이트 필요",
          "badge": {
            "text": "확인",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "내일 마감",
          "title": "총학생회 자격증 취득 지원 마감 (12/31 17:00)",
          "detail": "어젯밤 사회조사분석사 2급 교재 주문 완료(27,550원) · 영수증·신청서 제출 여부 체크",
          "badge": {
            "text": "D-1",
            "tone": "soon"
          }
        }
      ]
    },
    {
      "id": "upcoming",
      "icon": "📌",
      "title": "진행·대기 현황",
      "summary": "어제 보낸 이력서 회신을 기다리는 중이고, 다가오는 주요 일정은 1/4부터예요.",
      "items": [
        {
          "type": "status",
          "when": "대기",
          "title": "교수님 이력서 회신 대기",
          "detail": "12/29 17:31 양식 작성본 발송 완료 · 아직 회신 없음(약 14시간 경과)",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "when": "공유 문서",
          "title": "WCAG 2.2 스터디 시트 12/29 밤 수정됨",
          "detail": "공유 드라이브에 업데이트 반영(마지막 열람 2025-09)",
          "badge": {
            "text": "참고",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "when": "1/4~",
          "title": "다음 주 주요 일정",
          "detail": "1/4(월) 10시 AI 문해력 경진대회 오픈 · 1/5(화) 의학 저널 웨비나 · 1/6(수) 스터디",
          "badge": {
            "text": "예정",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "when": "참고",
          "title": "대학원 지원사업 마감 예정",
          "detail": "페이퍼팔 구독(~1/15) · 영어논문교정(~1/20)",
          "badge": {
            "text": "기한",
            "tone": "muted"
          }
        }
      ]
    },
    {
      "id": "weather",
      "icon": "❄️",
      "title": "날씨 & 동네 소식",
      "summary": "오늘은 맑고 낮 최고 4°로 비교적 포근해요. 내일(12/31) 눈(55%), 1/1(금) 아침 -13° 강추위 예고!",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "condition": "맑음→구름",
          "temp": "-4° ~ 4°",
          "badges": [
            {
              "text": "12/31 눈",
              "tone": "wait"
            },
            {
              "text": "1/1 -13°",
              "tone": "urgent"
            },
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "12/31(목) 밤 보신각 제야의 종 타종행사: 종로·청계천로·우정국로 통제(18:00~07:00), 버스 50개 노선 임시 우회",
            "고희동미술관 「만고상청: 군자의 품격」 무료 전시 진행 중(~1/10)"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "condition": "맑음→구름",
          "temp": "-5° ~ 4°",
          "badges": [
            {
              "text": "12/31 눈",
              "tone": "wait"
            },
            {
              "text": "1/1 -13°",
              "tone": "urgent"
            },
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "경희대 서울캠 중앙도서관 1·3층 환경개선공사 진행 중(~2027-02-28) · 일부 시설·복도 이용 제한",
            "전산교육실 조교 공지사항 시트 12/28 수정본 확인 권장"
          ]
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
