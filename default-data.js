/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-26T07:27:00+09:00",
  "date_label": "12월 26일 토요일",
  "headline": "2026년 12월 26일 토요일",
  "greeting": "아주 맑고 엄청 추운 토요일이에요 🥶",
  "message": "무악동 -13°·회기동 -14° 한파라 외출하실 때 단단히 챙겨 입으세요! 오늘은 오전 10시 파이브스팟 점검과 박사님 미팅 준비가 핵심이고, 새 사람 메일은 없어요.",
  "focus": [
    {
      "label": "오늘 최저",
      "value": "-14°",
      "tone": "urgent"
    },
    {
      "label": "오늘 점검",
      "value": "10:00",
      "tone": "soon"
    },
    {
      "label": "12/28 마감",
      "value": "3건",
      "tone": "wait"
    }
  ],
  "sections": [
    {
      "id": "today",
      "icon": "⏰",
      "title": "오늘 챙길 일",
      "summary": "12월 26일 토요일 · 캘린더 고정 일정은 없어요.",
      "items": [
        {
          "type": "todo",
          "when": "10:00",
          "title": "파이브스팟 쿠폰 기한 · 자동 연장 점검",
          "detail": "알림 등록됨 · 무제한 1개월권 쿠폰 사용 기한은 12/28까지예요.",
          "badge": {
            "text": "D-DAY",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "오늘 미팅",
          "title": "해커톤·공모전 전략 미팅 자료 준비 완료",
          "detail": "어젯밤 노션 '매일 기록지'에 전략·후보 3곳(CAU·AICD·Track 2)·논의 안건 5개 정리 완료",
          "badge": {
            "text": "준비됨",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "when": "10:37부터",
          "title": "해커톤 신규 공고 확인·기획서 자동 설계 매일 시작",
          "detail": "오늘부터 매일 공고 확인 → 아이디어·기획서 초안 생성 → 노션 자동 등록까지 돌아가요.",
          "badge": {
            "text": "자동",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "when": "어제 저녁",
          "title": "PickQ 뉴텝스 실전 모의고사 제10회 오류 복구 완료",
          "detail": "6번 문항부터 전체 135문항 풀이·해설·자동 채점 정상 이용 가능 안내",
          "badge": {
            "text": "복구",
            "tone": "muted"
          }
        }
      ]
    },
    {
      "id": "upcoming",
      "icon": "📌",
      "title": "신규 알림 & 다가오는 마감",
      "summary": "새로운 사람 메일은 없고, 월요일(12/28)과 연말 마감이 몰려 있어요.",
      "items": [
        {
          "type": "status",
          "when": "신규 채용",
          "title": "OpenTrain · Personal Account Generalist Raters (Korean)",
          "detail": "$23.20/hr·주 20시간+ 재택이나 메일 예약 정보 연동·NDA 조건이 있어 개인정보 부담 먼저 검토 필요",
          "badge": {
            "text": "검토",
            "tone": "wait"
          }
        },
        {
          "type": "todo",
          "when": "12/28(월)",
          "title": "TEPS 제416회 접수 시작 · 2학기 성적열람 마감 · 청년안심주택 7곳",
          "detail": "10:00 TEPS 접수(알림 등록됨) · 회기역 휘경제이스카이시티는 당일 마감",
          "badge": {
            "text": "D-2",
            "tone": "urgent"
          }
        },
        {
          "type": "status",
          "when": "12/30~31",
          "title": "연말 마감 묶음",
          "detail": "트웬티 약관 거부(12/30) · 학자금대출 채무자신고 · 자격증 지원(17:00) · 건강검진·스케일링(12/31)",
          "badge": {
            "text": "연말",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "when": "어젯밤 완료",
          "title": "개인 프로젝트 · 학습 자료 정리",
          "detail": "gesture-os PR #1 머지 · book-scan-sorter 생성 · AutoRAG 발표 PDF 12개·사조사2급 PDF 드라이브 보관",
          "badge": {
            "text": "완료",
            "tone": "muted"
          }
        }
      ]
    },
    {
      "id": "weather",
      "icon": "🥶",
      "title": "날씨 & 동네 소식",
      "summary": "맑고 공기는 깨끗하지만 체감 -18~-19°의 매서운 한파예요. 내일(12/27)은 눈 소식(40%)이 있어요.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "condition": "맑음",
          "temp": "-13° ~ -6°",
          "badges": [
            {
              "text": "체감 -18°",
              "tone": "urgent"
            },
            {
              "text": "미세먼지 좋음",
              "tone": "muted"
            }
          ],
          "bullets": [
            "국립고궁박물관 <독대獨對: 안중근이 남긴 여덟 글자> 무료 전시 (내일 12/27 마감!)",
            "서울역사박물관 <사대부본색 정원용> 무료 특별전 (~3/28)"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "condition": "맑음",
          "temp": "-14° ~ -7°",
          "badges": [
            {
              "text": "체감 -19°",
              "tone": "urgent"
            },
            {
              "text": "미세먼지 좋음",
              "tone": "muted"
            }
          ],
          "bullets": [
            "오늘(12/26)~내일(12/27) 교내 도시가스 배관 매설(굴착)·크레인 작업 통행제한",
            "평화의전당 콘서트 주차통제는 오늘 01:00 해제됨"
          ]
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
