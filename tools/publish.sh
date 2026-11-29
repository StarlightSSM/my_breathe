#!/usr/bin/env bash
# data.json 을 고친 뒤 이 스크립트 하나로 폴백 동기화 + 커밋 + 푸시까지 끝냅니다.
#   ./tools/publish.sh
set -euo pipefail
cd "$(dirname "$0")/.."

python3 tools/build-default.py

if git diff --quiet && git diff --cached --quiet; then
  echo "바뀐 내용이 없어요."
  exit 0
fi

date_label="$(python3 - <<'PY'
import json
d = json.load(open('data.json', encoding='utf-8'))
print(d.get('headline') or d.get('date_label') or '')
PY
)"
git add -A
git commit -m "briefing: ${date_label}"
git push
echo "푸시 완료 — 30~60초 뒤 https://starlightssm.github.io/my_breathe/ 에 반영됩니다."
