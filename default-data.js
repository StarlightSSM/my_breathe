/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-25T07:27:00+09:00",
  "date_label": "12월 25일 금요일",
  "headline": "2026년 12월 25일 금요일",
  "greeting": "메리 크리스마스예요 🎄",
  "message": "오늘은 학자금 대출 이자 출금일이고, 정오까지 학교 정보처 긴급 점검이 있어요. 오후부터 기온이 뚝 떨어지니 따뜻하게 입으세요!",
  "focus": [
    {
      "label": "오늘 확인",
      "value": "2건",
      "tone": "urgent"
    },
    {
      "label": "결과 안내",
      "value": "1건",
      "tone": "wait"
    },
    {
      "label": "내일 최저",
      "value": "-14°",
      "tone": "soon"
    }
  ],
  "sections": [
    {
      "id": "today",
      "icon": "⏰",
      "title": "오늘 마감 & 확인",
      "summary": "12월 25일 금요일(크리스마스)에 챙길 일이에요.",
      "items": [
        {
          "type": "todo",
          "when": "오늘 중",
          "title": "학자금 대출 이자 출금일",
          "detail": "자동이체 계좌 잔액 한 번만 확인해 두세요.",
          "badge": {
            "text": "D-DAY",
            "tone": "urgent"
          }
        },
        {
          "type": "status",
          "when": "00:00 ~ 12:00",
          "title": "대학 정보처 긴급 시스템 점검 진행 중",
          "detail": "안내 이미지 페이지 미접속으로 상세 범위 미확인 · 정오 전 교내 시스템 접속 지연 가능",
          "badge": {
            "text": "점검",
            "tone": "soon"
          }
        },
        {
          "type": "status",
          "when": "오늘 안내 예정",
          "title": "위시켓 AI 변형 문제 출제 결과 안내 예정",
          "detail": "어제 안내 예정이던 2건과 함께 17:30 정기 감시 시 자동 확인해요.",
          "badge": {
            "text": "대기",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "when": "어제 수신",
          "title": "보안 · 금융 안내 메일 확인",
          "detail": "Threads(Chrome/Windows) 로그인 · Google 공유(findingall) · 토스뱅크 금융거래정보 제공내역(첨부 암호파일)",
          "badge": {
            "text": "보안",
            "tone": "soon"
          }
        }
      ]
    },
    {
      "id": "upcoming",
      "icon": "📌",
      "title": "다가오는 마감 & 주요 소식",
      "summary": "연말~1월 초 주요 일정과 어제 완료한 작업이에요.",
      "items": [
        {
          "type": "todo",
          "when": "내일 12/26",
          "title": "파이브스팟 쿠폰 기한 · 자동 연장 점검",
          "detail": "오전 10:00 알림 등록됨 (1개월권 쿠폰 사용 기한 12/28)",
          "badge": {
            "text": "D-1",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "12/28(월)",
          "title": "제416회 TEPS 정기접수 시작 & 2학기 성적열람 마감",
          "detail": "10:00 접수 오픈(알림 등록됨) · 2027-02-13 시험 대비",
          "badge": {
            "text": "D-3",
            "tone": "wait"
          }
        },
        {
          "type": "status",
          "when": "12/30까지",
          "title": "약관 변경 · 서비스 공지",
          "detail": "트웬티 12/31 약관 개정(12/30까지 거부 없으면 동의 간주) · 카카오디벨로퍼스 봇 API 신규 제휴 1/24 중단",
          "badge": {
            "text": "참고",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "when": "어제 완료",
          "title": "분실물 연구 레포 PR #6·#7·#8 머지 & 드라이브 갱신",
          "detail": "선행연구 데이터 규모 보고서 · README 정리 · 일일 스냅샷 수집기 반영 · 공유 주간회의록 시트 수정됨",
          "badge": {
            "text": "완료",
            "tone": "muted"
          }
        },
        {
          "type": "status",
          "when": "1/4 ~ 1/11",
          "title": "1월 행복주택 청약 접수 일정 (알림 등록 완료)",
          "detail": "1/4 LH 서울양원S1BL 14형(160호) · 1/11 SH 2026년 3차 행복주택(486호)",
          "badge": {
            "text": "예약",
            "tone": "muted"
          }
        }
      ]
    },
    {
      "id": "weather",
      "icon": "🌤️",
      "title": "날씨 & 동네 소식",
      "summary": "오늘은 대체로 맑고 초미세먼지가 나빠요. 저녁부터 급격히 추워져 내일(12/26)은 최저 -14°C 한파예요!",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "condition": "대체로 맑음",
          "temp": "-11° ~ 3°",
          "badges": [
            {
              "text": "초미세먼지 나쁨(74)",
              "tone": "urgent"
            },
            {
              "text": "강수확률 0%",
              "tone": "muted"
            }
          ],
          "bullets": [
            "상촌재 무료 전시 <한옥에서 만난, Vánoce> 체코 크리스마스 오너먼트 (~12/31, 09:00~18:00)",
            "인사동 갤러리은 <2026 서울 크리스마스 아트페어> 무료 관람 (~12/28, 10:00~19:00)"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "condition": "대체로 맑음",
          "temp": "-11° ~ 2°",
          "badges": [
            {
              "text": "초미세먼지 나쁨(65)",
              "tone": "urgent"
            },
            {
              "text": "강수확률 0%",
              "tone": "muted"
            }
          ],
          "bullets": [
            "오늘(12/25) 17:00 김연우 콘서트로 12/26(토) 01:00까지 평화의전당 광장 주차 전면통제",
            "주말(12/26~27) 교내 도시가스 배관 매설·크레인 작업으로 통행제한 안내"
          ]
        }
      ]
    }
  ],
  "footer_note": "별서리가 매일 아침 07:16에 이 화면을 새로 채워요."
};
