/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.
   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */
window.__DEFAULT_BRIEFING__ = {
  "generated_at": "2026-12-16T08:05:00+09:00",
  "date_label": "12월 16일 수요일",
  "headline": "2026년 12월 16일 수요일",
  "greeting": "수요일 아침 브리핑이에요",
  "message": "오늘은 수업·조교가 없는 날이지만 오전 11시 패스트파이브 을지로입구1호점 방문 투어와 오후 3시 비대면 커피챗이 있어요. Dropbox 파일 삭제 최종 기한과 인공지능 Term Paper 제출 마감이 오늘이니 오전에 먼저 정리해 두시는 게 좋습니다!",
  "focus": [
    {
      "label": "오늘 기한",
      "value": "Dropbox·과제",
      "tone": "urgent"
    },
    {
      "label": "외출·미팅",
      "value": "11시 · 15시",
      "tone": "soon"
    },
    {
      "label": "종일 비",
      "value": "4° ~ 6°",
      "tone": "ok"
    }
  ],
  "sections": [
    {
      "id": "weather",
      "icon": "🌧️",
      "title": "날씨 & 동네 소식",
      "summary": "무악동·회기동 모두 최저 4°C·최고 5~6°C에 오전 9시부터 밤까지 비가 이어져요. 11시 외출하실 때 우산 꼭 챙기세요! 미세먼지는 '좋음'입니다.",
      "items": [
        {
          "type": "place",
          "name": "무악동",
          "temp": "4° ~ 5°",
          "condition": "종일 비/이슬비",
          "badges": [
            {
              "text": "초미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "광화문광장 '2026 서울라이트 광화문' 미디어파사드·빛의 여정 무료 전시 (18:00~23:00, ~1/10)",
            "종로구 오디오가이 스튜디오 참여형 사운드 전시 '둥-두웅-둥' 오늘 개막 (~12/23, 무료)"
          ]
        },
        {
          "type": "place",
          "name": "회기동",
          "temp": "4° ~ 6°",
          "condition": "종일 비/이슬비",
          "badges": [
            {
              "text": "초미세먼지 좋음",
              "tone": "ok"
            }
          ],
          "bullets": [
            "경희대 평화의전당 김연우 크리스마스 콘서트 '오마이갓연우' (12/24~25) 예매 진행 중",
            "어제 15:03 교내 IP 대역(163.180.53.24)에서 Notion Windows 새 로그인 알림 확인"
          ]
        }
      ]
    },
    {
      "id": "today",
      "icon": "📌",
      "title": "오늘 일정 & 마감",
      "summary": "11시 패스트파이브 투어, 15시 커피챗 사이에 Dropbox 정리와 인공지능 Term Paper 마감을 끼워 넣으면 딱 맞아요.",
      "items": [
        {
          "type": "todo",
          "when": "오늘 중",
          "title": "Dropbox 용량 정리 또는 요금제 선택",
          "detail": "오늘(12/16)까지 조치 없으면 파일 삭제·공유폴더 탈퇴 처리 (04:49 최종 알림)",
          "badge": {
            "text": "오늘 삭제",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "종일 마감",
          "title": "인공지능 Term Paper 제출 마감",
          "detail": "어제 작업본(3-B부터 재검토 메모) 최종 확인 후 제출 필요",
          "badge": {
            "text": "오늘 마감",
            "tone": "urgent"
          }
        },
        {
          "type": "todo",
          "when": "11:00~12:00",
          "title": "패스트파이브 을지로입구1호점 방문 투어",
          "detail": "한국빌딩 2층 메인라운지 · 1인 상품/라운지 1개월 패스 및 후속 계약 조건 확인",
          "badge": {
            "text": "오전 외출",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "15:00~15:30",
          "title": "비대면 커피챗 (원준 님)",
          "detail": "어제 오후 LinkedIn DM 2건도 와 있어 미팅 전 확인 추천",
          "badge": {
            "text": "미팅",
            "tone": "soon"
          }
        },
        {
          "type": "todo",
          "when": "16:00~",
          "title": "오늘 청약 마감 4건 & 발표 2건",
          "detail": "마감: 자인엠타워(16시)·SH 보증금지원형(17시)·리마크빌 마포(18시)·맹그로브창천(22시) / 발표(17시): 퀸즈W·와이엔타워",
          "badge": {
            "text": "15시 알림",
            "tone": "wait"
          }
        }
      ]
    },
    {
      "id": "status",
      "icon": "📋",
      "title": "접수·지원 및 대기 현황",
      "summary": "어제 밤 해커톤·경진대회 2건 접수 완료가 확인됐고, 총학생회 SW 구독 지원은 선착순이라 서두르는 게 좋아요.",
      "items": [
        {
          "type": "status",
          "title": "총학생회 2026-2 소프트웨어 구독 지원사업",
          "detail": "최대 10만 원 · ~12/22 17:00이지만 선착순 50명 마감 — 오늘 신청 권장",
          "badge": {
            "text": "선착순 50명",
            "tone": "urgent"
          }
        },
        {
          "type": "status",
          "title": "SPAR Spring 2027 펠로우 지원 오픈 (~1/13)",
          "detail": "오늘 오후 1시쯤 오픈 여부·지원 링크 확인해 전달 예정 (자유서술 AI 사용 금지)",
          "badge": {
            "text": "13시 확인",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "AIFactory 해커톤·경진대회 2건 접수 완료",
          "detail": "2026 LangChain Personal Agent Hackathon · AI Co-Scientist Challenge Korea 2027 [Track 2]",
          "badge": {
            "text": "접수 완료",
            "tone": "ok"
          }
        },
        {
          "type": "status",
          "title": "파우더룸 '밥스누 파이토100 생식' 미션 마감(12/15) 경과",
          "detail": "미제출 시 향후 당첨 제한 안내 — 미제출 상태면 지연 제출 문의 필요",
          "badge": {
            "text": "확인 필요",
            "tone": "wait"
          }
        }
      ]
    }
  ],
  "footer_note": "날씨 출처: Apple Weather & AirKorea · 동네 소식: 서울특별시·뉴스와이어·동대문탐탐"
};
