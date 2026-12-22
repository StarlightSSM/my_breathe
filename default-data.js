/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-23T07:24:00+09:00",
  "date_label": "12월 23일 수요일",
  "headline": "2026년 12월 23일 수요일",
  "greeting": "수민 님, 오늘 하루 정리해 왔어요",
  "message": "오전 8시 전 서강대 지급청구서 전자 서명 확인을 먼저 보시고, 오후 5시엔 미아 헤리츠타워 청약 마감이 있어요!",
  "focus": [
    {
      "label": "긴급 확인",
      "value": "08:00",
      "tone": "urgent"
    },
    {
      "label": "오늘 마감",
      "value": "17:00",
      "tone": "soon"
    },
    {
      "label": "발표·반납",
      "value": "2건",
      "tone": "wait"
    }
  ],
  "sections": [
    {
      "id": "today",
      "icon": "⏰",
      "title": "오늘 마감 & 일정",
      "summary": "종강 후 첫 자유 수요일이에요. 오전 8시 확인 건만 먼저 챙기세요.",
      "items": [
        {
          "type": "todo",
          "when": "오늘 08:00",
          "title": "서강대 소리 데이터 지급청구서 전자 서명 확인",
          "detail": "2쪽에 전자 서명을 이미 넣었거나 이름만 쓴 경우 회신 불필요 · 미입력 시 1·2번 번호 회신 필요(신분증·이미지 첨부 금지)",
          "badge": {
            "text": "긴급",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "오늘 종일",
          "title": "GDGoC KHU Core Team 최종 발표",
          "detail": "발표 시각 미표기",
          "badge": {
            "text": "D-DAY",
            "tone": "wait"
          }
        },
        {
          "type": "todo",
          "when": "오늘 종일",
          "title": "책 Grit 반납일",
          "detail": "도서관 반납 챙기기",
          "badge": {
            "text": "D-DAY",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "오늘 17:00",
          "title": "미아사거리역 미아 헤리츠타워 청약 마감",
          "detail": "36·59타입 예비 1,000명 · 발표 12/24(목) 17:00",
          "badge": {
            "text": "D-DAY",
            "tone": "soon"
          }
        }
      ]
    },
    {
      "id": "upcoming",
      "icon": "📌",
      "title": "다가오는 마감 & 주요 소식",
      "summary": "연말·내년 초 미리 챙길 일정과 공지예요.",
      "items": [
        {
          "type": "status",
          "title": "디스콰이엇 서비스 종료 안내",
          "detail": "2027-01-31(일) 종료 · 사이드바 '내 데이터 내보내기'로 ZIP 백업 권장",
          "badge": {
            "text": "백업",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "12/24(목)",
          "title": "SH 장기안심주택 등기 서류 마감 (지원 시)",
          "detail": "우체국 소인 12/24까지 유효",
          "badge": {
            "text": "D-1",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "12/25(금)",
          "title": "경희대 대학원혁신 지원사업 2건 & 학자금 이자일",
          "detail": "국제논문게재(영어논문교정, 편당 최대 40만·3편)·페이퍼팔 구독(~12/25, 연구윤리·AI윤리 수강증 필요)",
          "badge": {
            "text": "D-2",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "12/28(월)",
          "title": "제416회 TEPS 접수 시작 & 2학기 성적열람 마감",
          "detail": "10:00 정기접수 오픈(공식 기출 1회분 열람 가능) · 2027-02-13 시험",
          "badge": {
            "text": "D-5",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "title": "2027-1학기 오비스홀 열람실·석사 주차권 사전 안내",
          "detail": "열람실 전 좌석 신규 선착순(1/11 11:00~1/22) · 주차권 선착순 40명(2/8 11:00~)",
          "badge": {
            "text": "참고",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "title": "사람인 '나의 검색 메일' 종료 & 위시켓 지원 중 4건",
          "detail": "12/29 종료(대체 무료권 12/29~) · 위시켓 결과 안내 ~12/24(3건)·~12/25(1건)",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        }
      ]
    },
    {
      "id": "weather",
      "icon": "🌤️",
      "title": "날씨 & 동네 소식",
      "summary": "흐리고 오후~저녁 이슬비 가능성 있어요. 초미세먼지가 나빠 마스크 챙기세요.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "condition": "흐림 · 이슬비",
          "temp": "1° ~ 7°",
          "badges": [
            {
              "text": "초미세먼지 나쁨(42)",
              "tone": "urgent"
            },
            {
              "text": "강수확률 41%",
              "tone": "muted"
            }
          ],
          "bullets": [
            "독립문·서대문형무소 일대 2027년 3·1절 독립민주마라톤 예고 (서울&, 12/22)",
            "무악동 46-1910 상수도시설물 보수공사 등록 (우리동네안심지도)"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "condition": "흐림 · 이슬비",
          "temp": "1° ~ 7°",
          "badges": [
            {
              "text": "초미세먼지 나쁨(45)",
              "tone": "urgent"
            },
            {
              "text": "강수확률 43%",
              "tone": "muted"
            }
          ],
          "bullets": [
            "오늘(12/23) 15:00 청운관 앞 연합 시국대회 · 19:00 노천극장 긴급 임시 학생총회 예정 (뉴시스)",
            "중앙도서관 1·3층 환경개선공사 진행 중 (~2027-02-28)"
          ]
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
