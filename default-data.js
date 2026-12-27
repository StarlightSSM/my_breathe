/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-28T07:32:00+09:00",
  "date_label": "12월 28일 월요일",
  "headline": "2026년 12월 28일 월요일",
  "greeting": "아침 -1~-2°, 오늘 중요한 시작이 몰린 월요일이에요!",
  "message": "오전 9시 청년안심주택 7곳 접수, 10시 TEPS 접수, 2학기 성적열람 마지막날이에요. 낮엔 맑지만 일예보에 눈 소식(68~74%)이 있어요.",
  "focus": [
    {
      "label": "09:00 청약",
      "value": "7곳",
      "tone": "urgent"
    },
    {
      "label": "10:00 TEPS",
      "value": "접수",
      "tone": "soon"
    },
    {
      "label": "오늘 마감",
      "value": "성적열람",
      "tone": "urgent"
    }
  ],
  "sections": [
    {
      "id": "today",
      "icon": "⏰",
      "title": "오늘(12/28) 꼭 챙길 것",
      "summary": "12월 28일 월요일 · 오전 접수 2건과 성적열람 마지막날이 겹쳐요.",
      "items": [
        {
          "type": "todo",
          "when": "09:00",
          "title": "청년안심주택 7곳 접수 시작 (총 35호)",
          "detail": "하루 마감: 회기역 휘경제이스카이시티(1호) · 노량진역 더써밋타워(1호) 우선 / 9시 알림 등록됨",
          "badge": {
            "text": "D-DAY",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "10:00",
          "title": "제416회 TEPS(2/13 시험) 정기접수 시작",
          "detail": "접수기간 12/28 ~ 2027-01-24 · 성적발표 2/19 / 10시 알림 등록됨",
          "badge": {
            "text": "오늘",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "종일",
          "title": "2학기 성적열람 마지막날",
          "detail": "오늘 지나기 전에 성적 꼭 확인하세요!",
          "badge": {
            "text": "마감",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "11:00",
          "title": "PDF 팟캐스트 실시간 모드 & open-lofi 이어하기",
          "detail": "노션 체크리스트 생성 완료 · 드라이브에 openlofi.zip 업로드 확인됨 (11시 알림 등록됨)",
          "badge": {
            "text": "예약",
            "tone": "muted"
          }
        }
      ]
    },
    {
      "id": "upcoming",
      "icon": "📌",
      "title": "새로 온 소식 & 대기 현황",
      "summary": "LinkedIn 1촌 신청 1건과 동명이인 논문 확인 메일이 왔어요. 어제 밤 GitHub 빌드 실패 메일은 이후 성공했어요.",
      "items": [
        {
          "type": "status",
          "when": "00:27",
          "title": "LinkedIn 1촌 신청 (사업개발·서비스기획)",
          "detail": "공통 1촌 9명 · 미열람 상태",
          "badge": {
            "text": "신규",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "when": "어제",
          "title": "Academia 저자 확인 요청",
          "detail": "2024 GFMC 가상 인플루언서 논문 (동명이인 여부 확인 필요)",
          "badge": {
            "text": "확인",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "when": "완료",
          "title": "pdf-asmr-podcast 최종 빌드 성공",
          "detail": "어제 밤 Actions 실패 메일 6통은 시행착오 중 기록 · 최종 Windows/Linux/Android 3종 정상",
          "badge": {
            "text": "OK",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "when": "대기",
          "title": "서울대 연구실 메일 회신 대기 · 웨비나 3건 캘린더 전",
          "detail": "1/12 Air Governance · 1/14 AgentOps · 1/20 ACE 2027 (승인대기)",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        }
      ]
    },
    {
      "id": "weather",
      "icon": "❄️",
      "title": "날씨 & 동네 소식",
      "summary": "아침 -1~-2°, 낮 맑음이지만 일예보상 눈 소식(68~74%)이 있어요. 미세먼지 좋음·초미세 보통.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "condition": "아침 구름조금 → 낮 맑음 (눈 68%)",
          "temp": "-3° ~ 1°",
          "badges": [
            {
              "text": "내일 -6°",
              "tone": "soon"
            },
            {
              "text": "미세먼지 좋음",
              "tone": "muted"
            }
          ],
          "bullets": [
            "12/31(목) 밤 보신각 제야의 종 타종행사: 종로·청계천로·우정국로 전면 통제(18:00~07:00), 1호선 종각역 무정차(23:00~), 지하철·버스 오전 2시 연장",
            "딜쿠샤·서울역사박물관은 오늘(월) 정기 휴관"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "condition": "아침 구름조금 → 낮 맑음 (눈 74%)",
          "temp": "-3° ~ 2°",
          "badges": [
            {
              "text": "내일 -7°",
              "tone": "soon"
            },
            {
              "text": "미세먼지 좋음",
              "tone": "muted"
            }
          ],
          "bullets": [
            "동대문책마당도서관(구청 1층) 큰글자책 릴레이 필사 (1/4~2/26 평일 09~18시 · 무료)",
            "DDP 디자인둘레길B 무료 특별전 《프랑스가 기록한 한국》 (~1/17 연중무휴 10~20시)"
          ]
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
