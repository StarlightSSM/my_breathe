/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2027-01-02T07:22:00+09:00",
  "date_label": "1월 2일 토요일",
  "headline": "2027년 1월 2일 토요일",
  "greeting": "토요일 아침이에요! 어제보단 덜하지만 여전히 -9° 추위예요.",
  "message": "밤사이 사람이 보낸 새 메일은 없고, 보안 알림 6건도 어제 본인 확인으로 정리됐어요. 노션에 새로 만든 가족 여행(2/17~19)과 월~화요일 핵심 마감들을 챙겨 뒀어요.",
  "focus": [
    {
      "label": "현재 기온",
      "value": "-9°",
      "tone": "urgent"
    },
    {
      "label": "낮 최고",
      "value": "-4°",
      "tone": "soon"
    },
    {
      "label": "미세먼지",
      "value": "좋음",
      "tone": "ok"
    }
  ],
  "sections": [
    {
      "id": "today",
      "icon": "⏰",
      "title": "밤사이 확인된 소식",
      "summary": "급한 회신 요청은 없어요. 새로 잡힌 일정과 알림만 가볍게 확인하세요.",
      "items": [
        {
          "type": "todo",
          "when": "노션 신규",
          "title": "가족 여행 일정 생성 (2/17~2/19)",
          "detail": "우선순위 높음으로 추가됨 (장소·세부 일정 미정) · 정보처 조교 근무2는 완료(100%) 처리됨",
          "badge": {
            "text": "새 일정",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "외주·채용",
          "title": "위시켓 Python / ML·DL 튜터 프로젝트",
          "detail": "월 700만 원 · 예상 285일 · 마감 약 1주 6일 전 (필터 알림)",
          "badge": {
            "text": "참고",
            "tone": "ok"
          }
        },
        {
          "type": "todo",
          "when": "약관 변경",
          "title": "SOOP · CGV · 스타벅스 개정 안내",
          "detail": "2/1 시행: CGV 영화 예매 CJ ONE 적립률 축소(5%→3%, 당일 3%→2%) · SOOP 자동화 수집 금지 및 결제 취소 수익 조정 신설 · 스타벅스 약관 개정",
          "badge": {
            "text": "안내",
            "tone": "ok"
          }
        },
        {
          "type": "todo",
          "when": "09:00~14:00",
          "title": "오늘 자동 루틴",
          "detail": "09:00 유튜브 브리핑 · 10:00 청년주택 & 논문 리뷰 · 10:15 학점교류 · 10:30 해커톤 & SPAR 5순위 · 14:00 동물 쇼츠 EP.5",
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
      "title": "다음 주 핵심 마감 & 수거",
      "summary": "연휴 직후 월요일부터 청약 접수와 수거가 바로 이어져요.",
      "items": [
        {
          "type": "status",
          "when": "1/4(월)",
          "title": "청약 접수 8곳 오픈 & 알라딘 수거",
          "detail": "오전 9시 LH 서울공릉·양원S1BL + 신규 청년안심주택 7곳 접수 알림 예약됨 · 알라딘 원클릭 팔기 2권(1/4~1/5 방문 예상, 박스 메모 동봉)",
          "badge": {
            "text": "D-2",
            "tone": "urgent"
          }
        },
        {
          "type": "status",
          "when": "1/5(화)",
          "title": "서울대 2027-1 학점교류 내부 마감",
          "detail": "인지과학전공 · 경희대 내부 마감 (서울대 별도 제출 ~1/7 18:00)",
          "badge": {
            "text": "D-3",
            "tone": "urgent"
          }
        },
        {
          "type": "status",
          "when": "1/9(토)",
          "title": "HACK:ON 겨울 AI 해커톤 마감",
          "detail": "노션에 기획서 초안(ClaimReceipt) 등록 완료 · 1안~3안 선택 및 참가 여부 검토 대기",
          "badge": {
            "text": "검토",
            "tone": "soon"
          }
        }
      ]
    },
    {
      "id": "weather",
      "icon": "🧣",
      "title": "날씨 & 동네 소식",
      "summary": "미세먼지 좋음! 낮에도 영하 4° 안팎이고, 내일 밤~월요일 눈 소식이 있어요.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "condition": "구름 조금 · 영하권",
          "temp": "-9° ~ -4°",
          "badges": [
            {
              "text": "체감 -9°",
              "tone": "urgent"
            },
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "무료 전시: 세종문화회관 세종이야기 《2027 한글일일달력전》 (~1/10, 월 휴관)",
            "광화문 마켓 1/10(일) 마지막 밤 · PM10 15 / PM2.5 8 (07:00 중구 관측 좋음)"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "condition": "대체로 맑음 · 영하권",
          "temp": "-10° ~ -4°",
          "badges": [
            {
              "text": "체감 -10°",
              "tone": "urgent"
            },
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "무료 전시: 청량리동 김희수아트센터 현대미술전 (~1/11, 월~토 11~18시 · 일 휴관)",
            "답십리영화미디어아트센터 《익숙한 세계, 낯선 감각》 (~1/17, 월 휴관) · PM10 14 / PM2.5 9 (07:00 동대문구 좋음)"
          ]
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
