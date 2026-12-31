/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2027-01-01T07:25:00+09:00",
  "date_label": "1월 1일 금요일",
  "headline": "2027년 1월 1일 금요일",
  "greeting": "새해 복 많이 받으세요! 지금 -12~-13°(체감 -21°) 강추위예요.",
  "message": "2027년 정미년 첫날이에요. 간밤 보안 알림 추가 건 확인, 어제 접수한 중고책 수거 준비, 연휴 뒤 바로 이어지는 1/4~1/5 주요 마감들을 먼저 정리했어요.",
  "focus": [
    {
      "label": "현재 기온",
      "value": "-13°",
      "tone": "urgent"
    },
    {
      "label": "체감 온도",
      "value": "-21°",
      "tone": "urgent"
    },
    {
      "label": "보안 알림",
      "value": "추가 1건",
      "tone": "urgent"
    }
  ],
  "sections": [
    {
      "id": "today",
      "icon": "⏰",
      "title": "오늘(1/1) 먼저 챙길 것",
      "summary": "연휴 첫날이라 외부 회신은 조용해요. 보안 알림 확인과 연초 준비만 가볍게 체크해 두세요.",
      "items": [
        {
          "type": "todo",
          "when": "보안",
          "title": "Google 보안 알림 추가 도착 (총 4건)",
          "detail": "12/30 밤 Windows 로그인·비번 변경, 12/31 10:36 Muse 권한 부여에 이어 17:40 Android 새 로그인 알림 도착 · 본인 여부 확인 후 계정 재연결 필요",
          "badge": {
            "text": "확인",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "수거 대기",
          "title": "알라딘 원클릭 팔기 박스 준비 (2권)",
          "detail": "12/31 밤 접수 완료 · 근무일 기준 1~2일 내(1/4~1/5 예상) 택배 방문 예정 · 박스 안에 매매신청서(또는 접수번호 메모) 동봉 확인",
          "badge": {
            "text": "준비",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "채용·외주",
          "title": "리멤버 제안 & 위시켓 신규 알림",
          "detail": "리멤버 경영지원 포지션 제안(12/31) · 위시켓 LangGraph/FastAPI AI Agent 프로젝트(월 750만 원, 90일) 도착",
          "badge": {
            "text": "참고",
            "tone": "ok"
          }
        },
        {
          "type": "todo",
          "when": "09:00~14:00",
          "title": "오늘 자동 루틴",
          "detail": "09:00 유튜브 브리핑 · 10:00 청년주택 & 논문 리뷰 · 10:15 학점교류 · 10:30 해커톤 & SPAR 5순위 · 14:00 동물 쇼츠 EP.4",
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
      "title": "연휴 직후 핵심 마감 & 약관 안내",
      "summary": "다음 주 월~화요일에 중요한 접수와 마감이 몰려 있어요.",
      "items": [
        {
          "type": "status",
          "when": "1/4(월)",
          "title": "LH 서울공릉·양원S1BL 행복주택 접수 시작",
          "detail": "오전 9시 오픈(~1/6 마감) · 미리 알림 예약 완료",
          "badge": {
            "text": "D-3",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "when": "1/5(화)",
          "title": "서울대 2027-1 학점교류 내부 마감",
          "detail": "개설과목 오픈 당일 · 경희대 포털 미조회 건 학사지원팀 회신 확인 필요 (서울대 별도 제출 ~1/7 18:00)",
          "badge": {
            "text": "중요",
            "tone": "urgent"
          }
        },
        {
          "type": "status",
          "when": "약관 변경",
          "title": "IKEA Family(1/21) · 삼쩜삼(2/1) 시행",
          "detail": "IKEA Family 평일 무료 커피 종료·헤이포인트 적립률 축소(50원→100원당 1P)·생일 케이크 쿠폰 종료, 자원순환·바이백 혜택 신설",
          "badge": {
            "text": "안내",
            "tone": "ok"
          }
        }
      ]
    },
    {
      "id": "weather",
      "icon": "🥶",
      "title": "날씨 & 동네 소식",
      "summary": "맑지만 오늘 낮 최고도 -6°! 강한 바람(체감 -21°)에 대비해 외출 시 꼭 두껍게 입으세요.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "condition": "맑음 · 한파",
          "temp": "-13° ~ -6°",
          "badges": [
            {
              "text": "체감 -21°",
              "tone": "urgent"
            },
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "보신각 제야의 종 도로 통제(종로·청계천로·우정국로)는 오늘 오전 7시까지 해제 예정 (따릉이·공유이동장치는 09:00까지 제한)",
            "PM10 28 / PM2.5 10 (00:00 관측 기준 좋음)"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "condition": "맑음 · 한파",
          "temp": "-13° ~ -6°",
          "badges": [
            {
              "text": "체감 -21°",
              "tone": "urgent"
            },
            {
              "text": "미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "무료 전시 예고: 김희수아트센터 《언택트 어트랙트》(수림문화재단×경희대 미대, 1/5~2/3, 11~18시 · 일·공휴일 휴관)",
            "교내 참고: 1/4(월) 신년 교례회로 평화의전당 광장 주차 통제 · 오늘 오전 배봉산 해맞이 행사(07:30~08:30)"
          ]
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
