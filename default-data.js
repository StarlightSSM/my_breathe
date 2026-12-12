/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-13T07:32:00+09:00",
  "date_label": "12월 13일 일요일",
  "headline": "2026년 12월 13일 일요일",
  "greeting": "일요일 아침 브리핑이에요",
  "message": "오늘은 밥스누 생식 체험단 후기 마감 날이에요! 내일(12/14)은 기말고사와 청년주택 7곳 접수가 한꺼번에 몰리니 오늘 안에 진행 방식만 정해 두면 한결 수월할 거예요.",
  "focus": [
    {
      "label": "오늘 마감",
      "value": "밥스누 후기",
      "tone": "urgent"
    },
    {
      "label": "내일 러시",
      "value": "기말·청약 7곳",
      "tone": "soon"
    },
    {
      "label": "흐림·선선",
      "value": "2° ~ 8°",
      "tone": "ok"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "☁️",
      "title": "날씨 & 동네 소식",
      "summary": "무악동·회기동 모두 종일 흐리고 낮까지 비 소식은 없어요(2°~8°C). 미세먼지는 좋음~보통이에요.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "2° ~ 7°",
          "condition": "흐림",
          "badges": [
            {
              "text": "초미세먼지 보통",
              "tone": "ok"
            }
          ],
          "bullets": [
            "청계천로(청계광장~삼일교) 오늘 22시까지 차 없는 거리 통제, 17:30 광화문 마켓·18:00 빛초롱축제 운영",
            "오전~오후 안국역·동화면세점·효자동 일대 집회로 종로·광화문 방면은 지하철 이동 권장"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "2° ~ 8°",
          "condition": "흐림",
          "badges": [
            {
              "text": "초미세먼지 보통",
              "tone": "ok"
            }
          ],
          "bullets": [
            "경희대 평화의전당 정승환 콘서트 마지막 날(17:00 공연)로 오후~저녁 회기역·캠퍼스 일대 혼잡 예상"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘 마감 & 일정",
      "summary": "밥스누 생식 후기(블로그·파우더룸 2곳)가 오늘 마감이고, 브릭스 방배 청약은 내일 밤까지 열려 있어요.",
      "items": [
        {
          "type": "todo",
          "when": "오늘 중",
          "title": "파우더룸 밥스누 파이토100 생식 후기 마감",
          "detail": "네이버 블로그 + 파우더룸 카페 2곳 등록 · 공정위 배너·#파우더룸체험단·사진 5장 이상 필요",
          "badge": {
            "text": "D-DAY",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "10:00~20:00",
          "title": "[WYD] 홍대 팝업 홍보관 (~12/14)",
          "detail": "홍대 청년문화공간 JU · 주말 중 마지막 날이에요",
          "badge": {
            "text": "~12/14",
            "tone": "ok"
          }
        },
        {
          "type": "todo",
          "when": "10:30",
          "title": "서강대 음원 검수 리마인드 (자동)",
          "detail": "50개 12,500원 · 12/17 마감 전 참여 여부 안내 예정",
          "badge": {
            "text": "자동",
            "tone": "ok"
          }
        },
        {
          "type": "todo",
          "when": "접수 중",
          "title": "이수역 브릭스 방배 청년주택 청약 (~12/14 23:00)",
          "detail": "청년 일반공급 40세대 무작위 추첨 · 내일 밤 마감",
          "badge": {
            "text": "D-1",
            "tone": "soon"
          }
        }
      ]
    },
    {
      "id": "work",
      "icon": "🔍",
      "title": "새로 확인된 소식 & 내일(12/14) 대비",
      "summary": "조교 공지 시트는 변동이 없었고, 내일 기말고사·청약 7곳·총학생회 메일 발송이 한 번에 이어져요.",
      "items": [
        {
          "type": "status",
          "title": "내일(12/14) 행동연구방법론 기말 & 청약 7곳 오픈",
          "detail": "09시 5곳(와이엔타워·퀸즈W·리마크빌 마포·맹그로브창천·SH화곡) + 10시 LH 4차·SH 보증금지원형 · 접수 방식 확정 필요",
          "badge": {
            "text": "D-1",
            "tone": "urgent"
          }
        },
        {
          "type": "status",
          "title": "총학생회 임원 지원 메일 발송 예약",
          "detail": "서울캠 총학생회 앞으로 12/14(월) 10:00 자동 발송 대기 중",
          "badge": {
            "text": "예약됨",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "OpenTrain 'Mobile AI Rater (Korean)' 공고",
          "detail": "$24/hr(주 20시간) · Android 17 이상 기기 및 SMS/메시지 데이터 평가 조건",
          "badge": {
            "text": "조건확인",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "조교 공지 시트 확인 완료 & 보안 확인 대기",
          "detail": "12/11 고장수리대장 외 새 공지 없음 · 12/11 Meta·Muse 연동 본인 여부 및 npm 2FA 설정 확인 필요",
          "badge": {
            "text": "확인필요",
            "tone": "soon"
          }
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
