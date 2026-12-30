/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-31T07:24:00+09:00",
  "date_label": "12월 31일 목요일",
  "headline": "2026년 12월 31일 목요일",
  "greeting": "오후 2~4시 눈(최대 54%) 뒤 밤부터 -9°, 내일 아침 -13° 강추위!",
  "message": "2026년 마지막 날이에요. 어젯밤 구글 비밀번호 변경 알림 확인, 오늘 마감되는 연말 신청 2건(채무자신고·자격증 지원 17:00), 오전 10~11시 예약 일정을 먼저 챙겨 두었어요.",
  "focus": [
    {
      "label": "오후 눈",
      "value": "54%",
      "tone": "soon"
    },
    {
      "label": "내일 아침",
      "value": "-13°",
      "tone": "urgent"
    },
    {
      "label": "오늘 마감",
      "value": "2건",
      "tone": "urgent"
    }
  ],
  "sections": [
    {
      "id": "today",
      "icon": "⏰",
      "title": "오늘(12/31) 챙길 것",
      "summary": "보안 경고 확인과 오늘 마감 2건이 최우선이에요. 예약 발송과 알림은 시간 맞춰 돌아가요.",
      "items": [
        {
          "type": "todo",
          "when": "보안",
          "title": "Google 계정 로그인·비밀번호 변경 알림 확인",
          "detail": "12/30 밤 23:35~23:37 새 로그인 및 비밀번호 변경 알림 도착 · 본인 변경 여부 확인 후 재연결 필요(이빗 감시는 일시정지)",
          "badge": {
            "text": "확인",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "오늘 마감",
          "title": "학자금대출 정기 채무자신고 (~12/31)",
          "detail": "어제(12/30) 대출정보 변경 알림도 도착 · 오늘 자정 전 신고 완료 여부 확인 권장",
          "badge": {
            "text": "D-Day",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "17:00",
          "title": "대학원 총학생회 자격증 취득 지원 마감",
          "detail": "12/29 결제한 사회조사분석사 2급 교재(27,550원) 영수증·신청서 제출 여부 체크",
          "badge": {
            "text": "D-Day",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "10:00~14:00",
          "title": "오늘 예약 일정 3건",
          "detail": "10:00 탈퇴 메일 발송 · 11:00 BlueDot 그랜트/펠로우십 이어하기 알림 · 14:00 동물 쇼츠 EP.3 제작",
          "badge": {
            "text": "예약",
            "tone": "ok"
          }
        }
      ]
    },
    {
      "id": "upcoming",
      "icon": "📌",
      "title": "어제 완료 & 다가오는 마감",
      "summary": "노션 기록지와 GitHub 연구 저장소에 어제 작업이 깔끔하게 반영됐어요.",
      "items": [
        {
          "type": "status",
          "when": "완료",
          "title": "연구 펠로우십 2건 제출 & 학점교류 초안",
          "detail": "ISAIL EOI · AIGT 1차 제출 완료, 인지과학전공 학점교류 초안·알림 등록 완료(노션 반영)",
          "badge": {
            "text": "완료",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "when": "GitHub",
          "title": "분실물 연구 PR #9 머지 완료",
          "detail": "해외 데이터 사용 방침 정리 — 일본 find 다국어 채팅 사례 반영(온라인 사례 수집·정보공개청구 준비)",
          "badge": {
            "text": "반영",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "when": "1/5~1/8",
          "title": "연초 주요 마감",
          "detail": "1/5 서울대 개설과목 확인 · 1/7 18:00 학점교류 제출 · 1/8 PRISM 지원 마감",
          "badge": {
            "text": "예정",
            "tone": "soon"
          }
        }
      ]
    },
    {
      "id": "weather",
      "icon": "🌨️",
      "title": "날씨 & 동네 소식",
      "summary": "지금 -1~-2° 흐림, 오후 2~4시 눈 예보(46~54%). 밤부터 급강하해 1/1(금) 아침 -13° 강추위!",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "condition": "흐림→오후 눈→밤 강추위",
          "temp": "-9° ~ 3°",
          "badges": [
            {
              "text": "오후 눈",
              "tone": "soon"
            },
            {
              "text": "1/1 -13°",
              "tone": "urgent"
            },
            {
              "text": "미세먼지 보통",
              "tone": "ok"
            }
          ],
          "bullets": [
            "보신각 제야의 종 타종행사: 오늘 18:00~1/1 07:00 종로·청계천로·우정국로 전면 통제, 버스 56개 노선 우회",
            "1호선 종각역 23:00~ 무정차 통과 · 지하철·버스 44개 노선 새벽 2시까지 연장 운행 · 따릉이 15곳 폐쇄"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "condition": "흐림→오후 눈→밤 강추위",
          "temp": "-9° ~ 3°",
          "badges": [
            {
              "text": "오후 눈",
              "tone": "soon"
            },
            {
              "text": "1/1 -13°",
              "tone": "urgent"
            },
            {
              "text": "미세먼지 보통",
              "tone": "ok"
            }
          ],
          "bullets": [
            "동대문 DDP 서울라이트 카운트다운: 오늘 21:00~1/1 01:00 을지로6가~청계6가 통제·버스 17개 노선 임시 우회",
            "미세먼지(PM10 31 / PM2.5 27) 보통 · 오후 외출 시 우산·방한 준비 권장"
          ]
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
