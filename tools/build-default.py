#!/usr/bin/env python3
"""data.json 을 default-data.js 로 복사합니다 (오프라인/폴백용)."""
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
data = json.loads((ROOT / "data.json").read_text(encoding="utf-8"))
body = json.dumps(data, ensure_ascii=False, indent=2)
out = (
    "/* 기본 브리핑 — data.json 을 못 읽었을 때 쓰는 폴백입니다.\n"
    "   내용은 data.json 과 같게 유지하세요(빌드 스크립트: tools/build-default.py). */\n"
    "window.__DEFAULT_BRIEFING__ = " + body + ";\n"
)
(ROOT / "default-data.js").write_text(out, encoding="utf-8")
print("default-data.js 갱신 완료")
