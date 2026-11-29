"""
예시 글 데이터 → app/examples.js 만들기·검증 (R-035, v1.3.0)

원본: docs/naegabrand/examples.json (신 브랜더가 채운다)
결과: app/examples.js (원본을 그대로 담은 ES 모듈 + 읽는 함수. 손으로 고치지 않는다)

사용:
  python scripts/build_examples.py          # 검증 후 app/examples.js 를 새로 만든다
  python scripts/build_examples.py --check  # 만들지 않고 검증 + app/examples.js 가 원본과 일치하는지만 본다 (어긋나면 1)

검증 규칙
- status:"pending" 은 오류가 아니다. "그리지 않음" 으로 세고, 안의 값은 모두 null 이어야 한다(지어낸 값 금지).
- who:"fictional" 이면 fictional:true. who:"chair" 이면 fictional:false 이고 source 필수.
- ready 카드는 word·reason 이 있고, reason 은 rules.reasonMaxChars 이하, word 는 이름 사전(app/naming-words.js)에
  rules.wordMustMatchNamingWords 가 켜져 있으면 찾는 말 안에 있어야 한다(없으면 경고만, 오류 아님).
- 카드 id 는 겹치지 않는다. route 는 장면·물건·말·소리·시간 중 하나(pending 은 null 허용).
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "docs" / "naegabrand" / "examples.json"
OUT = ROOT / "app" / "examples.js"
WORDS = ROOT / "app" / "naming-words.js"
ROUTES = {"장면", "물건", "말", "소리", "시간"}

HEADER = """// 자동 생성 파일 — 손으로 고치지 않는다. 원본: docs/naegabrand/examples.json
// 만들기: python scripts/build_examples.py   (검사: --check)
// 읽는 쪽(app.js)은 이 파일이 없거나 깨져도 기본값으로 돌아간다.

"""

TAIL = """
// ---- 읽는 함수 (pending 은 그리지 않음, 의장 카드는 source 필수, 가상 카드는 꼬리표용 fictional 보장) ----
export const REASON_MAX_CHARS = (EXAMPLES.rules && EXAMPLES.rules.reasonMaxChars) || 30;

const str = (v) => typeof v === "string" && v.trim().length > 0;

function okCard(c) {
  if (!c || c.status !== "ready") return false;
  if (!str(c.word) || !str(c.reason)) return false;
  if (c.who === "chair") return c.fictional === false && str(c.source);
  if (c.who === "fictional") return c.fictional === true;
  return false;
}

// 화면에 그려도 되는 카드만. 가상 카드는 fictional:true 로 고정(꼬리표 "가상").
export function readCards(data = EXAMPLES) {
  const list = data && Array.isArray(data.cards) ? data.cards : [];
  return list.filter(okCard).map((c) => ({
    id: c.id, route: c.route || null, word: c.word.trim(), reason: c.reason.trim(),
    fictional: c.who === "fictional", journey: Array.isArray(c.journey) ? c.journey : null,
  }));
}

export function readStartWords(data = EXAMPLES) {
  const w = data && Array.isArray(data.startWords) ? data.startWords.filter(str) : [];
  return w.length ? w : null;
}

// 단서 질문: 의장 답이 ready 이고 source 가 있으면 의장 답, 아니면 가상 답(fictional 표시).
// 둘 다 쓸 수 없으면(예: pending) 그 질문은 건너뛴다 — 지어내지 않는다.
export function readClues(data = EXAMPLES) {
  const qs = data && Array.isArray(data.questions) ? data.questions : [];
  const out = [];
  for (const q of qs) {
    const text = q.text || (q.ref === "firstQuestion" && data.firstQuestion && data.firstQuestion.text);
    if (!str(text) || !Array.isArray(q.answers)) continue;
    const chair = q.answers.find((a) => a && a.who === "chair" && a.status === "ready" && a.fictional === false && str(a.text) && str(a.source));
    const fic = q.answers.find((a) => a && a.who === "fictional" && a.status === "ready" && a.fictional === true && str(a.text));
    const pick = chair || fic;
    if (!pick) continue;
    out.push({ id: q.id, q: text.trim(), a: pick.text.trim(), fictional: !chair });
  }
  return out;
}

export function readFirstQuestion(data = EXAMPLES) {
  const f = data && data.firstQuestion;
  if (!f || !str(f.text)) return null;
  return { text: f.text.trim(), chips: Array.isArray(f.chips) ? f.chips.filter(str) : [], allowFreeText: f.allowFreeText !== false };
}
"""


def naming_terms() -> set[str]:
    if not WORDS.exists():
        return set()
    terms = set()
    for m in re.finditer(r'^\s*\[\[([^\]]+)\]', WORDS.read_text(encoding="utf-8"), re.M):
        terms.update(re.findall(r'"([^"]+)"', m.group(1)))
    return terms


def validate(d: dict) -> tuple[list[str], list[str], dict]:
    errs, warns = [], []
    stat = {"ready": 0, "pending": 0}
    rules = d.get("rules", {})
    maxc = rules.get("reasonMaxChars", 30)
    terms = naming_terms() if rules.get("wordMustMatchNamingWords") else set()
    seen = set()
    for c in d.get("cards", []):
        cid = c.get("id", "?")
        if cid in seen:
            errs.append(f"카드 id 겹침: {cid}")
        seen.add(cid)
        who, st = c.get("who"), c.get("status")
        if st == "pending":
            stat["pending"] += 1
            for k in ("word", "reason", "journey", "source"):
                if c.get(k) is not None:
                    errs.append(f"{cid}: pending 인데 {k} 가 비어 있지 않음(지어낸 값 금지)")
            continue
        if st != "ready":
            errs.append(f"{cid}: status 는 ready 또는 pending (지금 {st!r})")
            continue
        stat["ready"] += 1
        if who == "fictional" and c.get("fictional") is not True:
            errs.append(f"{cid}: 가상 카드는 fictional:true 여야 함")
        elif who == "chair":
            if c.get("fictional") is not False:
                errs.append(f"{cid}: 의장 카드는 fictional:false 여야 함")
            if not c.get("source"):
                errs.append(f"{cid}: 의장 카드는 source 필수")
        elif who not in ("fictional", "chair"):
            errs.append(f"{cid}: who 는 fictional 또는 chair")
        if c.get("route") not in ROUTES:
            errs.append(f"{cid}: route 는 {sorted(ROUTES)} 중 하나 (지금 {c.get('route')!r})")
        w, r = c.get("word"), c.get("reason")
        if not w or not r:
            errs.append(f"{cid}: word·reason 필요")
            continue
        if len(r) > maxc:
            errs.append(f"{cid}: reason {len(r)}자 > {maxc}자")
        if terms and w not in terms:
            warns.append(f"{cid}: word '{w}' 가 이름 사전 찾는 말에 없음 (사전 밖 단어는 내 AI 안내로 간다)")
    for q in d.get("questions", []):
        qid = q.get("id", "?")
        if not (q.get("text") or q.get("ref")):
            errs.append(f"질문 {qid}: text 또는 ref 필요")
        for a in q.get("answers", []):
            if a.get("status") == "pending":
                stat["pending"] += 1
                if a.get("text") is not None:
                    errs.append(f"질문 {qid}: pending 답에 text 가 있음")
                continue
            if a.get("who") == "fictional" and a.get("fictional") is not True:
                errs.append(f"질문 {qid}: 가상 답은 fictional:true")
            if a.get("who") == "chair" and (a.get("fictional") is not False or not a.get("source")):
                errs.append(f"질문 {qid}: 의장 답은 fictional:false 와 source 필요")
    return errs, warns, stat


def render(d: dict) -> str:
    body = json.dumps(d, ensure_ascii=False, indent=2)
    return HEADER + f"export const EXAMPLES = {body};\n" + TAIL


def main() -> int:
    check_only = "--check" in sys.argv
    try:
        d = json.loads(SRC.read_text(encoding="utf-8"))
    except Exception as e:
        print(f"원본을 읽을 수 없음: {e}")
        return 1
    errs, warns, stat = validate(d)
    for w in warns:
        print("경고:", w)
    for e in errs:
        print("오류:", e)
    print(f"카드·답 ready {stat['ready']}, pending(그리지 않음) {stat['pending']}, 오류 {len(errs)}, 경고 {len(warns)}")
    if errs:
        return 1
    new = render(d)
    if check_only:
        if not OUT.exists() or OUT.read_text(encoding="utf-8") != new:
            print("app/examples.js 가 원본과 다름 — python scripts/build_examples.py 로 다시 만들 것")
            return 1
        print("app/examples.js 는 원본과 일치")
        return 0
    OUT.write_text(new, encoding="utf-8")
    print("app/examples.js 만듦")
    return 0


if __name__ == "__main__":
    sys.exit(main())
