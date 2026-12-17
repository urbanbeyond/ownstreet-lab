// 내가브랜드 — 단어 1개 → 선물할 사람·색 → 이름 → 로고 → 공유 카드
// 원천 기획: docs/strategy/02_내가브랜드_기획.md (R-034~R-038). 서버·유료 API 없음. 결과는 이 기기에만 저장.

import { namingIdeas } from "./naming-words.js";
import { COLORS, PERSONS, STYLES, latinOf, drawLogo, makeCard, shareCanvas, fileNameOf, fontsReady } from "./brand-render.js";

const $ = (id) => document.getElementById(id);
const STORE_KEY = "naegabrand:v1";

// 아래 두 값은 "기본값"이다. 예시 데이터(app/examples.js ← docs/naegabrand/examples.json)를 읽으면 바뀌고,
// 못 읽으면 그대로 쓴다 (입력창과 [다음]은 데이터와 상관없이 항상 산다).
let WORD_EXAMPLES = ["다정", "하늘", "산책", "고양이", "새벽", "웃음", "바다", "커피"];

// 막힐 때 단서 질문 — 의장 답은 의장이 2026-11-20 직접 준 것 (docs/naegabrand/example-chair.md)
let CLUES = [
  ["오늘을 색 하나로 말하면?", "하늘색"],
  ["하루 중에 제일 좋아하는 시간은?", "잠들기 전"],
  ["요즘 제일 많이 쓰는 이모지는?", "스마일(웃는)"],
  ["오늘 먹은 것 중에 제일 기억나는 건?", "족발덮밥"],
  ["어릴 때 질리지도 않고 했던 놀이는?", "간지럼 태우기"],
  ["친구들이 너한테 자주 하는 말은?", "다정하다"],
  ["최근에 \"오, 이거 좋다\" 하고 저장해 둔 건?", "고양이 이야기"],
  ["주말에 아무 계획 없으면 제일 먼저 하는 건?", "전시회 보러 가기"],
].map(([q, a]) => ({ q, a, fictional: false }));

const state = { word: "", person: null, personText: "", color: null, name: "", style: "bold" };

// ---------- 저장 (이 기기만) ----------
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
  catch (_) { showSaveAlert(); } // 저장 못 해도 진행은 막지 않는다. 알림은 닫을 때까지 남는다.
}
// 저장 실패 줄 알림 — 지금 보는 단계 제목 바로 아래, 오렌지 왼쪽 선 (12-04 진 디자이너 결정)
let saveAlertOpen = false;
function currentStepEl() {
  const open = [1, 2, 3, 4, 5].map((i) => $("step" + i)).filter((el) => el && !el.hidden);
  return open[open.length - 1];
}
function placeSaveAlert() {
  const box = $("saveAlert");
  const label = currentStepEl()?.querySelector(".step-label");
  if (box && label) label.after(box);
}
function showSaveAlert() {
  const box = $("saveAlert");
  if (!box) return;
  saveAlertOpen = true;
  box.hidden = false;
  placeSaveAlert();
}
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) Object.assign(state, JSON.parse(raw));
  } catch (_) { /* 무시 */ }
}

// ---------- 화면 조각 ----------
function chip(label, onClick, { checked = false, role = "button" } = {}) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "chip";
  b.textContent = label;
  if (role === "radio") { b.setAttribute("role", "radio"); b.setAttribute("aria-checked", String(checked)); }
  b.addEventListener("click", onClick);
  return b;
}
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { t.hidden = true; }, 2200);
}
function show(step) {
  for (let i = 2; i <= 5; i++) $("step" + i).hidden = i > step;
  const el = $("step" + step);
  if (saveAlertOpen) placeSaveAlert();
  if (step > 1) requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth", block: "start" }));
}

// ---------- 01 단어 ----------
let renderWordChips = () => {};

// 예시 데이터 읽기. 파일이 없거나 깨졌거나 비어 있으면 기본값 그대로 (가짜 예시를 만들지 않는다).
// 카드(readCards)는 ready 인 것만 온다 — 의장 여정 카드(pending)는 그리지 않는다.
let CARDS = [];
let FIRST_Q = null;
let renderCards = () => {};
let renderFirst = () => {};

async function loadExamples() {
  try {
    const m = await import("./examples.js");
    const words = m.readStartWords();
    const clues = m.readClues();
    if (words) WORD_EXAMPLES = words;
    if (clues.length) CLUES = clues;
    CARDS = m.readCards();
    FIRST_Q = m.readFirstQuestion();
    renderWordChips();
    renderCards();
    renderFirst();
  } catch (_) { /* 기본값으로 계속 */ }
}

function setupStep1() {
  const input = $("wordInput");
  input.value = state.word || "";
  const box = $("wordChips");
  const clear = $("wordClear");
  // 입력창에 들어가는 건 글자뿐이다. 카드·칩을 눌러도 저장·진행은 [다음]을 눌러야 한다.
  const fill = (text) => { input.value = text.slice(0, input.maxLength); syncPick(); input.focus(); };
  const syncPick = () => {
    clear.hidden = !input.value;
    document.querySelectorAll(".card").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.word === input.value.trim())));
  };
  renderWordChips = () => {
    box.textContent = "";
    WORD_EXAMPLES.forEach((w) => box.appendChild(chip(w, () => fill(w))));
  };
  renderWordChips();
  renderCards = () => {
    const row = $("cardRow");
    row.textContent = "";
    row.hidden = $("cardsHead").hidden = !CARDS.length;
    CARDS.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "card";
      b.setAttribute("role", "listitem");
      b.dataset.word = c.word;
      b.setAttribute("aria-pressed", "false");
      const tag = document.createElement("span");
      tag.className = "card-tag" + (c.fictional ? "" : " is-chair");
      tag.textContent = c.fictional ? "가상 예시" : "의장";
      const w = document.createElement("span");
      w.className = "card-word";
      w.textContent = c.word;
      const r = document.createElement("span");
      r.className = "card-reason";
      r.textContent = c.reason;
      b.append(tag, w, r);
      b.addEventListener("click", () => fill(c.word));
      row.appendChild(b);
    });
    syncPick();
  };
  clear.addEventListener("click", () => { input.value = ""; syncPick(); input.focus(); });
  input.addEventListener("input", syncPick);
  syncPick();

  const go = () => {
    const w = input.value.trim();
    if (!w) { toast("단어 하나만 적어 줘"); input.focus(); return; }
    if (w !== state.word) { state.word = w; state.name = ""; }
    save();
    $("wordEcho").textContent = `"${w}"`;
    renderStep2();
    show(2);
  };
  $("wordNext").addEventListener("click", go);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); go(); } });

  // ----- 막힐 때 시트 -----
  const sheet = $("sheet");
  const openSheet = () => { sheet.hidden = false; document.body.style.overflow = "hidden"; $("sheetClose").focus(); };
  const closeSheet = () => { sheet.hidden = true; document.body.style.overflow = ""; $("stuckBtn").focus(); };
  renderFirst = () => {
    $("sheetFirst").hidden = !FIRST_Q;
    if (!FIRST_Q) return;
    $("firstQ").textContent = FIRST_Q.text;
    const fb = $("firstChips");
    fb.textContent = "";
    FIRST_Q.chips.forEach((t) => fb.appendChild(chip(t, () => { closeSheet(); fill(t); })));
  };
  renderFirst();
  let clueIdx = Math.floor(Math.random() * CLUES.length);
  const showClue = () => {
    // 위에 이미 첫 질문이 있으니 같은 질문은 건너뛴다.
    const list = CLUES.filter((c) => !FIRST_Q || c.q !== FIRST_Q.text);
    if (!list.length) return;
    const { q, a, fictional } = list[clueIdx % list.length];
    $("clueQ").textContent = q;
    // 의장이 직접 준 답은 의장 답으로, 가상 답은 "가상 예시"라고 밝힌다.
    $("clueA").textContent = fictional
      ? `(가상 예시) "${a}" 같은 답도 있어. 너는? 떠오른 답이 곧 네 단어야.`
      : `의장은 "${a}"라고 답했어. 너는? 떠오른 답이 곧 네 단어야.`;
    $("clueBox").hidden = false;
  };
  $("stuckBtn").addEventListener("click", () => { showClue(); openSheet(); });
  $("clueNext").addEventListener("click", () => { clueIdx++; showClue(); });
  $("sheetClose").addEventListener("click", () => { closeSheet(); input.focus(); });
  $("sheetBack").addEventListener("click", closeSheet);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) closeSheet(); });
}

// ---------- 02 선물 + 색 ----------
function renderStep2() {
  const pBox = $("personChips");
  pBox.textContent = "";
  PERSONS.forEach((p, i) => {
    pBox.appendChild(chip(p.ko, () => {
      state.person = i;
      $("personInput").hidden = !p.custom;
      if (p.custom) $("personInput").focus();
      save(); renderStep2(); checkGift();
    }, { checked: state.person === i, role: "radio" }));
  });
  const pi = $("personInput");
  pi.hidden = !(state.person !== null && PERSONS[state.person].custom);
  pi.value = state.personText || "";

  const cBox = $("colorChips");
  cBox.textContent = "";
  COLORS.forEach(([ko, , hex], i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "swatch";
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", String(state.color === i));
    b.innerHTML = `<span class="swatch-dot" style="background:${hex}"></span>${ko}`;
    b.addEventListener("click", () => { state.color = i; save(); renderStep2(); checkGift(); });
    cBox.appendChild(b);
  });
  checkGift();
}
function personReady() {
  if (state.person === null) return false;
  return !PERSONS[state.person].custom || state.personText.trim().length > 0;
}
function checkGift() { $("giftNext").disabled = !(personReady() && state.color !== null); }
function personKo() { const p = PERSONS[state.person]; return p.custom ? state.personText.trim() : p.ko; }
function personEn() { const p = PERSONS[state.person]; return p.custom ? latinOf(state.personText) : p.en; }

// ---------- 03 이름 ----------
// R-041: 단어를 그대로 쓰지 않고, 같은 결의 격 있는 다른 말로 이름 예시를 보여 준다 (app/naming-words.js).
// 사전에 없는 단어면 내 AI 에게 물어볼 글을 준비한다. 흔한 꼬리말·숫자 붙이기는 하지 않는다(R-040).
function candidates() {
  return namingIdeas(state.word).map(([n, lang, gloss]) => [n, `${lang} · ${gloss}`]);
}
function namePrompt() {
  const w = state.word.trim();
  return [
    `"${w}"라는 단어에서 출발해서 티셔츠·맨투맨 로고에 들어갈 브랜드 이름을 5개 지어 줘.`,
    `- "${w}"를 그대로 쓰지 말고, 뜻이나 느낌이 통하는 격 있는 다른 단어(영어·라틴어·프랑스어·이탈리아어·한자어 등)로.`,
    "- 이름마다 어느 나라 말인지와 뜻을 한 줄로 알려 줘.",
    "- CLUB, STUDIO 같은 꼬리말이나 숫자는 붙이지 마.",
    `- ${personKo()}에게 선물할 로고야.`,
  ].join("\n");
}
// 처음 3개만 보이고 나머지는 [더 보기] 뒤에 (12-13). 이미 고른 이름이 뒤쪽에 있으면 처음부터 펼친다.
let nameExpanded = false;
let nameWordSeen = "";
const NAME_FIRST = 3;
function renderStep3() {
  const w = state.word.trim();
  if (w !== nameWordSeen) { nameWordSeen = w; nameExpanded = false; }
  $("nameWord").textContent = `"${w}"`;
  const box = $("nameList");
  box.textContent = "";
  const list = candidates();
  $("nameMissing").hidden = list.length > 0;
  $("nameHelp").hidden = list.length === 0;
  $("namePrompt").value = namePrompt();
  const hiddenPicked = list.slice(NAME_FIRST).some(([n]) => n === state.name);
  const shown = nameExpanded || hiddenPicked || list.length <= NAME_FIRST + 1 ? list : list.slice(0, NAME_FIRST);
  const more = $("nameMore");
  more.hidden = shown.length === list.length;
  more.textContent = `더 보기 (${list.length - shown.length})`;
  more.onclick = () => { nameExpanded = true; renderStep3(); };
  shown.forEach(([n, why]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "name-opt";
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", String(state.name === n));
    b.innerHTML = `<b></b><small></small>`;
    b.querySelector("b").textContent = n;
    b.querySelector("small").textContent = why;
    b.addEventListener("click", () => { state.name = n; $("nameInput").value = n; save(); renderStep3(); });
    box.appendChild(b);
  });
  $("nameInput").value = state.name;
  $("nameNext").disabled = !state.name.trim();
}

// ---------- 04 로고 ----------
function renderStyleTabs() {
  const box = $("styleTabs");
  box.textContent = "";
  STYLES.forEach((s) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tab";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", String(state.style === s.id));
    b.textContent = s.label;
    b.addEventListener("click", () => { state.style = s.id; save(); renderStep4(); });
    box.appendChild(b);
  });
}
function aiPrompt() {
  const [ko, , hex] = COLORS[state.color];
  return [
    "티셔츠·맨투맨에 프린트할 로고 이미지를 만들어 줘.",
    `- 브랜드 이름: ${state.name.trim()} (이 철자 그대로 정확하게)`,
    `- 시작한 단어: ${state.word.trim()}`,
    `- ${personKo()}에게 선물하려고 만드는 로고야.`,
    `- 메인 색: ${ko} (${hex})`,
    "- 스트릿 무드, 단순하고 굵은 그래픽, 흰 배경, 정사각형",
  ].join("\n");
}
function logoOpts() {
  return { name: state.name, color: COLORS[state.color][2], personEn: personEn(), style: state.style,
    word: state.word, personKo: personKo() };
}
async function renderStep4() {
  renderStyleTabs();
  await fontsReady();
  const url = drawLogo($("logoCanvas"), logoOpts());
  $("teeLogo").src = url;
  $("aiPrompt").value = aiPrompt();
}

// ---------- 05 공유 카드 ----------
async function renderStep5() {
  const img = $("cardImg");
  // 카드가 안 뜰 때 원인을 data- 속성과 콘솔로만 남긴다 (화면 문구는 늘리지 않음)
  const mark = (st, reason) => {
    img.dataset.cardState = st;
    img.dataset.cardReason = reason;
    if (st !== "ok") console.warn("[card]", reason);
  };
  if (!state.name.trim()) { mark("error", "no-name"); return; }
  try {
    const c = await makeCard(logoOpts());
    const url = c.toDataURL("image/png");
    if (!url || url === "data:,") { mark("error", "canvas-empty"); return; }
    img.src = url;
    $("downloadBtn").href = url;
    $("downloadBtn").download = fileNameOf(state.name);
    $("shareBtn").onclick = () => shareCanvas(c, state.name.trim(), toast);
    const fontsOk = document.fonts && document.fonts.check("900 64px Pretendard") && document.fonts.check("64px Anton");
    img.dataset.cardFonts = fontsOk ? "ok" : "fallback";
    mark("ok", fontsOk ? "drawn" : "drawn-with-fallback-fonts");
  } catch (e) {
    mark("error", "draw-error:" + (e && e.name ? e.name : "unknown"));
  }
}

// ---------- 시작 ----------
function init() {
  load();
  $("saveAlertClose").addEventListener("click", () => { saveAlertOpen = false; $("saveAlert").hidden = true; });
  setupStep1();
  $("personInput").addEventListener("input", (e) => { state.personText = e.target.value; save(); checkGift(); });
  $("giftNext").addEventListener("click", () => { renderStep3(); show(3); });
  $("nameInput").addEventListener("input", (e) => {
    state.name = e.target.value;
    save();
    $("nameNext").disabled = !state.name.trim();
    document.querySelectorAll(".name-opt").forEach((b) => b.setAttribute("aria-checked", String(b.querySelector("b").textContent === state.name)));
  });
  $("nameNext").addEventListener("click", async () => { show(4); await renderStep4(); });
  $("logoNext").addEventListener("click", async () => { show(5); await renderStep5(); });
  $("useWord").addEventListener("click", () => {
    state.name = state.word.trim(); save(); renderStep3(); $("nameInput").focus();
  });
  $("copyNamePrompt").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("namePrompt").value); toast("복사했어. 내 AI에 붙여넣어 봐"); }
    catch (_) { $("namePrompt").select(); toast("글을 길게 눌러 복사해 줘"); }
  });
  $("copyPrompt").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("aiPrompt").value); toast("복사했어. 내 AI에 붙여넣어 봐"); }
    catch (_) { $("aiPrompt").select(); toast("글을 길게 눌러 복사해 줘"); }
  });
  $("restartBtn").addEventListener("click", () => {
    Object.assign(state, { word: "", person: null, personText: "", color: null, name: "", style: "bold" });
    save();
    $("wordInput").value = "";
    show(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
    $("wordInput").focus();
  });
  fontsReady();
}
init();
loadExamples();
