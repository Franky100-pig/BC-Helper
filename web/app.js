"use strict";

const $ = (id) => document.getElementById(id);
const STORE = "bc-state-v1";
const uiT = (s) => (window.BC_I18N ? window.BC_I18N.t(s) : s);
const EXAMS = window.BC_EXAMS;
let currentExam = 1;
let currentMcq = 1;
let lastPayload = null;
let computing = false; // 同一时刻只允许一个 dispatch 占用 Worker
let computeSeq = 0;    // 单调序号：只有最新一次请求的结果允许渲染
let pendingCompute = false; // 计算中被再次触发（切语言 / 连点）时，结束后用最新输入重算

const EXAMPLES = {
  derivative: [
    { label: "乘积法则 (product rule)", expr: "x^2*sin(x)" },
    { label: "链式法则 (chain rule)", expr: "sin(x^2)" },
    { label: "指数链 (exponential chain)", expr: "e^(2x)" },
    { label: "对数函数 (logarithmic)", expr: "ln(x)" },
    { label: "三阶导 (higher order)", expr: "x^5", order: 3 },
  ],
  integral: [
    { label: "换元 (u-substitution)", expr: "x^2*sqrt(x^3+1)", method: "substitution" },
    { label: "分部 (integration by parts)", expr: "x*ln(x)", method: "parts" },
    { label: "三角 (trigonometric)", expr: "sin(x)^2*cos(x)" },
    { label: "定积分 (definite)", expr: "x^2", kind: "definite", lower: "0", upper: "2" },
    { label: "反正切 (arctangent)", expr: "1/(1+x^2)" },
  ],
  limit: [
    { label: "可去间断 (removable)", expr: "sin(x)/x", limitAt: "0" },
    { label: "趋于无穷 (at infinity)", expr: "1/x", limitAt: "oo" },
    { label: "洛必达 (L'Hôpital)", expr: "ln(x)/x", limitAt: "oo" },
    { label: "发散到 ∞", expr: "x^2", limitAt: "oo" },
  ],
  series: [
    { label: "几何级数 (geometric)", expr: "(1/2)^n" },
    { label: "p-级数 (p-series)", expr: "1/n^2" },
    { label: "调和级数 (harmonic)", expr: "1/n" },
    { label: "交错级数 (alternating)", expr: "(-1)^n/n" },
    { label: "比值判别 (ratio test)", expr: "n/2^n" },
  ],
};

const DEFAULT_STATE = {
  mode: "derivative",
  expr: "x^2*sin(x)+e^(2x)",
  order: 1,
  at: "",
  kind: "indefinite",
  method: "auto",
  lower: "0",
  upper: "2",
  limitAt: "0",
  limitSide: "both",
  seriesStart: "1",
  showSteps: true,
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || "{}");
    return Object.assign({}, DEFAULT_STATE, saved);
  } catch (e) {
    return Object.assign({}, DEFAULT_STATE);
  }
}
function saveState() {
  try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {}
}
let state = loadState();

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function math(value) {
  if (!value) return "";
  const tex = value.latex || value.text || "";
  if (window.katex && tex) {
    try {
      return window.katex.renderToString(tex, { throwOnError: false, displayMode: false });
    } catch (e) {}
  }
  return escapeHtml(value.text || tex);
}

/* 输入区仍保留 991 风格的纯文本写法（好键入），下面实时给出标准数学排版：
 * 求导显示 d/dx 与阶数，积分显示 ∫ 与上下限，次方/根号都由 KaTeX 排版。 */
function latexOf(raw) {
  const text = String(raw == null ? "" : raw).trim();
  if (!text || !window.BCCalc || typeof window.BCCalc.graphLatex !== "function") return null;
  try { return window.BCCalc.graphLatex(text); } catch (e) { return null; }
}

function plainTex(raw) {
  return String(raw == null ? "" : raw)
    .replace(/\\/g, "\\backslash ")
    .replace(/\{/g, "\\{")
    .replace(/\}/g, "\\}")
    .replace(/\$/g, "\\$");
}

function limitTargetTex(raw) {
  const value = String(raw || "").trim().toLowerCase();
  if (value === "oo" || value === "+oo" || value === "inf" || value === "infinity") return "\\infty";
  if (value === "-oo" || value === "-inf" || value === "-infinity") return "-\\infty";
  return latexOf(raw) || plainTex(raw);
}

// 只有顶层出现加减时才给整个表达式加括号，√ 和分式内部不加，贴近手写习惯。
function needsParens(latex) {
  let depth = 0;
  for (const ch of latex) {
    if (ch === "{" || ch === "(" || ch === "[") depth++;
    else if (ch === "}" || ch === ")" || ch === "]") depth--;
    else if (depth === 0 && (ch === "+" || ch === "-")) return true;
  }
  return false;
}

function renderExprPreview() {
  const box = $("exprPreview");
  if (!box || !window.katex) return false;
  const raw = $("expr").value.trim();
  if (!raw) {
    box.innerHTML = '<span class="expr-preview-empty">' + escapeHtml(uiT("输入表达式后显示标准数学排版")) + '</span>';
    return true;
  }
  const f = latexOf(raw);
  if (!f) { box.textContent = raw; return true; }
  const body = needsParens(f) ? "\\left(" + f + "\\right)" : f;
  let display;
  if (state.mode === "derivative") {
    const order = Math.max(1, Math.min(5, Number($("order").value) || 1));
    const d = order === 1 ? "\\frac{d}{dx}" : "\\frac{d^{" + order + "}}{dx^{" + order + "}}";
    display = d + body;
    const at = $("at").value.trim();
    if (at) display += "\\big|_{x=" + (latexOf(at) || plainTex(at)) + "}";
  } else if (state.mode === "limit") {
    display = "\\lim_{x \\to " + limitTargetTex($("limitAt").value) + "}" + body;
  } else if (state.mode === "series") {
    const start = plainTex($("seriesStart").value.trim() || "1");
    display = "\\sum_{n=" + start + "}^{\\infty}" + body;
  } else if (state.kind === "definite") {
    const a = latexOf($("lower").value) || plainTex($("lower").value);
    const b = latexOf($("upper").value) || plainTex($("upper").value);
    display = "\\int_{" + a + "}^{" + b + "}" + body + "\\,dx";
  } else {
    display = "\\int" + body + "\\,dx";
  }
  try {
    box.innerHTML = window.katex.renderToString(display, { throwOnError: false, displayMode: true });
  } catch (e) {
    box.textContent = raw;
  }
  return true;
}

function renderExamples() {
  const box = $("examples");
  box.innerHTML = "";
  EXAMPLES[state.mode].forEach((ex) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = uiT(ex.label);
    btn.onclick = () => applyExample(ex);
    box.appendChild(btn);
  });
}

function applyExample(ex) {
  state.expr = ex.expr;
  if (ex.order !== undefined) state.order = ex.order;
  if (ex.at !== undefined) state.at = ex.at;
  if (ex.kind !== undefined) state.kind = ex.kind;
  if (ex.method !== undefined) state.method = ex.method;
  if (ex.lower !== undefined) state.lower = ex.lower;
  if (ex.upper !== undefined) state.upper = ex.upper;
  if (ex.limitAt !== undefined) state.limitAt = ex.limitAt;
  if (ex.limitSide !== undefined) state.limitSide = ex.limitSide;
  if (ex.seriesStart !== undefined) state.seriesStart = ex.seriesStart;
  syncControls();
  saveState();
  compute();
}

function syncControls() {
  $("expr").value = state.expr;
  $("order").value = String(state.order);
  $("at").value = state.at;
  $("kind").value = state.kind;
  $("method").value = state.method;
  $("lower").value = state.lower;
  $("upper").value = state.upper;
  $("limitAt").value = state.limitAt;
  $("limitSide").value = state.limitSide;
  $("seriesStart").value = state.seriesStart;
  $("showSteps").checked = !!state.showSteps;
  $("exprLabel").textContent = uiT(state.mode === "series" ? "aₙ =" : "f(x) =");
  $("derivativeControls").hidden = state.mode !== "derivative";
  $("integralControls").hidden = state.mode !== "integral";
  $("limitControls").hidden = state.mode !== "limit";
  $("seriesControls").hidden = state.mode !== "series";
  $("boundsRow").hidden = state.kind !== "definite";
  document.querySelectorAll(".mode-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.mode === state.mode);
  });
  renderExamples();
  renderExprPreview();
}

function setMode(mode) {
  state.mode = mode;
  syncControls();
  saveState();
}

function renderSteps(steps) {
  const box = $("stepsBox");
  if (!state.showSteps || !steps || !steps.length) { box.innerHTML = ""; return; }
  const html = steps.map((s) => {
    const indent = Math.min(s.depth || 0, 5) * 16;
    // 通用法则公式（如 ∫f(g(x))g'(x)dx = ∫f(u)du）与 before→after 重复，
    // 而且是纯文本，不再单独占一行；具体变形看下面的 flow。
    const note = s.note
      ? `<div class="note">${window.BC_I18N && window.BC_I18N.mathText
          ? window.BC_I18N.mathText(s.note) : escapeHtml(s.note)}</div>`
      : "";
    return `<div class="step" style="margin-left:${indent}px">
      <div class="rule">${escapeHtml(s.title)}</div>
      <div class="flow">${math(s.before)}<span class="arrow">→</span>${math(s.after)}</div>
      ${note}
    </div>`;
  }).join("");
  box.innerHTML = `<div class="steps-title">${escapeHtml(uiT("解题步骤 (worked steps)"))}</div>${html}`;
}

function renderError(message) {
  const ans = $("answerBox");
  ans.className = "answer error-box";
  ans.textContent = message;
  $("secondaryBox").hidden = true;
  $("stepsBox").innerHTML = "";
}

function renderResult(res) {
  if (!res.ok) { renderError(res.error.message); return; }
  const ans = $("answerBox");
  ans.className = "answer";
  ans.innerHTML = math(res.answer);
  const sec = $("secondaryBox");
  if (res.secondary) {
    sec.hidden = false;
    sec.innerHTML = escapeHtml(uiT("原表达式 / 中间结果：")) + math(res.secondary);
  } else {
    sec.hidden = true;
    sec.innerHTML = "";
  }
  renderSteps(res.steps);
}

async function compute() {
  if (computing) { pendingCompute = true; return; }
  computing = true;
  const seq = ++computeSeq;
  const computeBtn = $("compute");
  if (computeBtn) computeBtn.disabled = true;
  const expr = $("expr").value.trim();
  const payload = { op: state.mode, expr };
  if (state.mode === "derivative") {
    payload.order = Number($("order").value);
    payload.at = $("at").value.trim();
  } else if (state.mode === "limit") {
    payload.at = $("limitAt").value.trim();
    payload.side = $("limitSide").value;
  } else if (state.mode === "series") {
    payload.start = $("seriesStart").value.trim();
  } else {
    payload.kind = $("kind").value;
    payload.method = $("method").value;
    if (payload.kind === "definite") {
      payload.lower = $("lower").value.trim();
      payload.upper = $("upper").value.trim();
    }
  }
  $("answerBox").className = "answer placeholder";
  $("stepsBox").innerHTML = "";
  try {
    // 引擎已随页面打开在 Worker 里启动；ensureReady 让点得过早的计算排队等它，
    // 而不是被丢掉。
    if (!(window.BC && window.BC.ready)) {
      if (!window.BC || typeof window.BC.ensureReady !== "function") {
        renderError(uiT("推导引擎脚本未加载，请刷新页面重试。"));
        return;
      }
      $("answerBox").textContent = uiT("引擎还在后台启动，就绪后会自动算出结果…");
      if (computeBtn) computeBtn.disabled = true;
      const answer = $("answerBox");
      window.BC.onProgress = (msg) => {
        if (msg.status) answer.textContent = uiT("加载中…") + " " + (msg.pct || 0) + "%";
      };
      try {
        await window.BC.ensureReady();
      } finally {
        window.BC.onProgress = null;
      }
    }
    $("answerBox").textContent = uiT("计算中…");
    lastPayload = payload;
    const res = await window.BC.dispatch(payload);
    // 计算期间被语言切换 / 新输入再次触发时，旧结果直接丢弃，等最新那次重算。
    if (seq === computeSeq && !pendingCompute) renderResult(res);
  } catch (err) {
    if (seq === computeSeq && !pendingCompute) renderError(uiT("计算失败：") + uiT(err.message));
  } finally {
    computing = false;
    if (computeBtn) computeBtn.disabled = false;
    if (pendingCompute) {
      pendingCompute = false;
      compute();
    }
  }
}

function collectState() {
  state.expr = $("expr").value;
  state.order = Number($("order").value);
  state.at = $("at").value;
  state.kind = $("kind").value;
  state.method = $("method").value;
  state.lower = $("lower").value;
  state.upper = $("upper").value;
  state.limitAt = $("limitAt").value;
  state.limitSide = $("limitSide").value;
  state.seriesStart = $("seriesStart").value;
  state.showSteps = $("showSteps").checked;
  saveState();
  renderExprPreview();
}

const THEME_STORE = "bc-theme";

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem(THEME_STORE, next); } catch (e) {}
  if (window.BCGraph) window.BCGraph.redraw();
}

/* ---------------- 考场模式：991 风格计算器 + Desmos ---------------- */
const EXAM_STORE = "bc-exam-v1";
const DEFAULT_EXAM = { expr: "sin(30)", deg: true, frac: false, ans: 0, result: "0", view: "study",
  papersKind: "frq", mcqAnswers: {} };

function loadExam() {
  try { return Object.assign({}, DEFAULT_EXAM, JSON.parse(localStorage.getItem(EXAM_STORE) || "{}")); }
  catch (e) { return Object.assign({}, DEFAULT_EXAM); }
}
let exam = loadExam();
if (exam.papersKind !== "mcq") exam.papersKind = "frq";
if (!exam.mcqAnswers || typeof exam.mcqAnswers !== "object") exam.mcqAnswers = {};
let graphInited = false;

function saveExam() {
  try { localStorage.setItem(EXAM_STORE, JSON.stringify(exam)); } catch (e) {}
}

function examExpr() { return $("calcExpr").textContent.trim() || "0"; }

function updateExamScreen() {
  $("calcExpr").textContent = exam.expr || "0";
  $("angleInd").textContent = exam.deg ? "DEG" : "RAD";
  if ($("graphAngle")) $("graphAngle").textContent = exam.deg ? "DEG" : "RAD";
  $("fmtInd").textContent = exam.frac ? "D/C" : "F";
  $("ansInd").textContent = window.__bcAns == null ? "0" : String(window.__bcAns).slice(0, 14);
}

function equalPress() {
  const res = window.BCCalc.evaluate(exam.expr, {
    deg: exam.deg, frac: exam.frac, ans: window.__bcAns,
  });
  const out = $("calcResult");
  if (res.ok) {
    out.className = "result";
    out.textContent = res.text;
    window.__bcAns = res.value;
    exam.ans = res.value;
    exam.result = res.text;
    saveExam();
    if (graphInited) {
      try {
        window.BCGraph.setExpression(window.BCCalc.graphLatex(exam.expr), exam.deg, exam.expr);
      } catch (e) {}
    }
  } else {
    out.className = "result error";
    const hint = /x 赋值|assigned a value|variable x/i.test(res.error || "");
    const msg = hint
      ? uiT("含变量 x · 试试 d/dx(函数, 点) 或 ∫(函数, 下限, 上限)")
      : "Error · " + res.error;
    out.textContent = msg;
    exam.result = msg;
    saveExam();
  }
  updateExamScreen();
}

/* 切角度 / 分数格式后，把当前表达式按新模式重算一遍，
 * 否则计算器和 Desmos 会显示不同单位下的两个结果（用户截图里的 DEG/RAD 不一致）。 */
function hasAnsRef() { return /\bans\b/i.test(exam.expr || ""); }

// 返回 "ok" / "ans" / "invalid"：含 Ans 的表达式不能自动重算，
// 否则会把上一次结果又喂回去，Ans 变成 6→7→8 这种自增。
function recomputeCurrent() {
  if (hasAnsRef()) return "ans";
  if (!window.BCCalc || typeof window.BCCalc.evaluate !== "function") return "invalid";
  const probe = window.BCCalc.evaluate(exam.expr, {
    deg: exam.deg, frac: exam.frac, ans: window.__bcAns,
  });
  if (!probe.ok) return "invalid";
  equalPress();
  return "ok";
}

function insertText(text) {
  if (exam.expr === "0" || exam.expr === "") exam.expr = "";
  exam.expr += text;
  saveExam();
  updateExamScreen();
}

function examKey(action) {
  if (action === "clear") {
    exam.expr = ""; window.__bcAns = 0; exam.result = "0";
    $("calcResult").className = "result";
    $("calcResult").textContent = "0";
    saveExam(); updateExamScreen();
  } else if (action === "del") {
    exam.expr = exam.expr.slice(0, -1);
    saveExam(); updateExamScreen();
  } else if (action === "equals") {
    equalPress();
  } else if (action === "angle") {
    exam.deg = !exam.deg; saveExam(); updateExamScreen();
    if (graphInited && window.BCGraph) window.BCGraph.setExpression(null, exam.deg, exam.expr);
    const state = recomputeCurrent();
    const detail = state === "ok" ? uiT(" · 当前表达式已按新单位重算")
      : state === "ans" ? uiT(" · 含 Ans 的表达式按 = 重新计算")
      : uiT(" · 表达式未算完，按 = 重新计算");
    graphStatus(uiT("已切到 ") + (exam.deg ? "DEG" : "RAD") + detail, state === "ok" ? "ok" : "warn");
  } else if (action === "frac") {
    exam.frac = !exam.frac; saveExam(); updateExamScreen();
    const state = recomputeCurrent();
    if (state !== "ok") {
      graphStatus(state === "ans" ? uiT("含 Ans 的表达式按 = 刷新结果")
        : uiT("显示格式已切换 · 按 = 刷新结果"), "warn");
    }
  }
}

function switchView(view) {
  // 从讲义切走时清掉 #notes/<id>，否则刷新会被旧 hash 强行带回讲义页。
  if (view !== "notes" && noteIdFromHash()) {
    history.replaceState(null, "", location.pathname + location.search);
  }
  exam.view = view;
  saveExam();
  $("viewStudy").hidden = view !== "study";
  $("viewExam").hidden = view !== "exam";
  $("viewNotes").hidden = view !== "notes";
  $("viewExams").hidden = view !== "exams";
  $("viewAbout").hidden = view !== "about";
  document.querySelectorAll(".view-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.view === view);
  });
  if (view === "exam") {
    updateExamScreen();
    if (!graphInited && window.BCGraph) {
      graphInited = true;
      window.BCGraph.init();
    }
    if (graphInited && window.BCGraph && window.BCCalc) {
      try { window.BCGraph.setExpression(window.BCCalc.graphLatex(exam.expr), exam.deg, exam.expr); } catch (e) {}
    }
  }
  if (view === "notes") renderNotesPage();
  if (view === "exams") renderExamsPage();
}

function graphStatus(msg, kind) {
  const el = $("graphStatus");
  if (!el) return;
  el.textContent = msg;
  el.className = "graph-status " + (kind || "");
}

function initExamEvents() {
  document.querySelectorAll(".view-tab").forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });
  $("calcKeys").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.dataset.ins !== undefined) insertText(btn.dataset.ins);
    else if (btn.dataset.act) examKey(btn.dataset.act);
  });
  document.addEventListener("keydown", (e) => {
    if ($("viewExam").hidden) return;
    if (document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    const map = { "*": "*", "/": "/", "-": "-", "+": "+", "^": "^", "(": "(", ")": ")", ",": "," };
    if (/^[0-9.x]$/.test(e.key)) insertText(e.key);
    else if (map[e.key]) insertText(map[e.key]);
    else if (e.key === "Enter" || e.key === "=") { e.preventDefault(); equalPress(); }
    else if (e.key === "Backspace") { e.preventDefault(); examKey("del"); }
    else if (e.key === "Escape") examKey("clear");
  });
  $("plotNow").addEventListener("click", () => {
    if (!window.BCGraph) return;
    if (!exam.expr || !exam.expr.trim()) {
      graphStatus(uiT("请先输入表达式再画图"), "warn");
      return;
    }
    try {
      window.BCGraph.setExpression(window.BCCalc.graphLatex(exam.expr), exam.deg, exam.expr);
      graphStatus(uiT("已绘制 ") + exam.expr, "ok");
    } catch (e) {
      graphStatus(uiT("这个表达式暂时画不了：") + uiT(e.message), "warn");
    }
  });
  $("graphClear").addEventListener("click", () => {
    window.BCGraph.clear();
    graphStatus(uiT("已清空图像"), "");
  });
  $("plotIn").addEventListener("click", () => window.BCGraph.zoom(0.6));
  $("plotOut").addEventListener("click", () => window.BCGraph.zoom(1.6));
  $("plotReset").addEventListener("click", () => window.BCGraph.reset());
  $("themeToggleExam").addEventListener("click", toggleTheme);
}

window.__bcAns = exam.ans || 0;

function initEvents() {
  document.querySelectorAll(".mode-tab").forEach((tab) => {
    tab.addEventListener("click", () => setMode(tab.dataset.mode));
  });
  const examsRoot = $("viewExams");
  if (examsRoot) {
    examsRoot.addEventListener("click", (e) => {
      if (!e.target.closest) return;
      const kindBtn = e.target.closest("[data-kind]");
      if (kindBtn) {
        exam.papersKind = kindBtn.dataset.kind === "mcq" ? "mcq" : "frq";
        saveExam(); renderExamsPage(); return;
      }
      const mcqTab = e.target.closest("[data-mcq]");
      if (mcqTab) { currentMcq = Number(mcqTab.dataset.mcq); renderExamsPage(); return; }
      const choice = e.target.closest("[data-choice]");
      if (choice) {
        exam.mcqAnswers[currentMcq] = choice.dataset.choice;
        saveExam(); renderExamsPage(); return;
      }
      const reset = e.target.closest("[data-reset-choice]");
      if (reset) {
        delete exam.mcqAnswers[currentMcq];
        saveExam(); renderExamsPage(); return;
      }
      const btn = e.target.closest("[data-exam]");
      if (btn) { currentExam = Number(btn.dataset.exam); renderExamsPage(); }
    });
    examsRoot.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.classList &&
          e.target.classList.contains("exam-choice")) {
        e.preventDefault();
        e.target.click();
      }
    });
  }
  const noteSearch = $("notesSearch");
  if (noteSearch) {
    noteSearch.addEventListener("input", () => {
      noteQuery = noteSearch.value;
      renderNotesNav(currentNote);
    });
    noteSearch.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { noteSearch.value = ""; noteQuery = ""; renderNotesNav(currentNote); }
    });
  }
  const searchClear = $("notesSearchClear");
  if (searchClear) {
    searchClear.addEventListener("click", () => {
      noteQuery = "";
      if (noteSearch) { noteSearch.value = ""; noteSearch.focus(); }
      renderNotesNav(currentNote);
    });
  }
  const hlFilter = $("notesHlFilter");
  if (hlFilter) {
    hlFilter.addEventListener("click", () => {
      notesHlOnly = !notesHlOnly;
      hlFilter.setAttribute("aria-pressed", String(notesHlOnly));
      hlFilter.classList.toggle("active", notesHlOnly);
      renderNotesNav(currentNote);
    });
  }
  ["expr", "order", "at", "kind", "method", "lower", "upper", "limitAt", "limitSide", "seriesStart", "showSteps"].forEach((id) => {
    $(id).addEventListener("change", () => {
      collectState();
      if (id === "kind") syncControls();
    });
  });
  $("expr").addEventListener("input", collectState);
  $("compute").addEventListener("click", compute);
  $("printPdf").addEventListener("click", () => window.print());
  $("themeToggle").addEventListener("click", toggleTheme);
  $("expr").addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); compute(); }
  });
}

/* ---------------- 小讲义：数据驱动的分篇导航 ----------------
 * 数据见 notes.js（window.BC_NOTES），结构仿 LA-Helper。
 * 左侧分类目录 + 右侧正文，hash = #notes/<id> 可分享、可前进后退。 */
const NOTES = window.BC_NOTES;
const HL = window.BC_HIGHLIGHTS;
let currentNote = null;
let noteQuery = "";
let notesHlOnly = false;
const collapsedCats = new Set();

function hlBadgesHtml(id) {
  if (!HL) return "";
  return HL.tags(id).map((t) =>
    `<span class="hl-badge ${t.cls}">${escapeHtml(t.label)}</span>`
  ).join("");
}

function noteIdFromHash() {
  const m = /^#notes\/([\w-]+)$/.exec(location.hash || "");
  return m ? m[1] : null;
}

function noteSnippet(text, query) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const lower = text.toLowerCase();
  let pos = -1;
  let hit = "";
  terms.forEach((t) => {
    const i = lower.indexOf(t);
    if (i >= 0 && (pos < 0 || i < pos)) { pos = i; hit = t; }
  });
  if (pos < 0) return escapeHtml(text.slice(0, 96)) + (text.length > 96 ? "…" : "");
  const start = Math.max(0, pos - 34);
  const end = Math.min(text.length, pos + hit.length + 62);
  return (start > 0 ? "…" : "") + escapeHtml(text.slice(start, pos)) +
    "<mark>" + escapeHtml(text.slice(pos, pos + hit.length)) + "</mark>" +
    escapeHtml(text.slice(pos + hit.length, end)) + (end < text.length ? "…" : "");
}

function renderNotesNav(activeId) {
  const nav = $("notesNav");
  if (!nav || !NOTES) return;
  const clear = $("notesSearchClear");
  const info = $("notesSearchInfo");
  const query = noteQuery.trim();
  if (clear) clear.hidden = !query;
  if (query) {
    const hits = NOTES.search(query).filter((a) => !notesHlOnly || (HL && HL.info(a.id)));
    if (info) {
      info.hidden = false;
      info.textContent = uiT("找到 ") + hits.length + uiT(" 篇讲义 · 匹配标题与正文") +
        (notesHlOnly ? " · " + uiT("只看高光") : "");
    }
    nav.innerHTML = hits.length
      ? hits.map((a) =>
          `<button type="button" class="note-nav${a.id === activeId ? " active" : ""}${HL && HL.info(a.id) ? " hl-item" : ""}" data-note="${a.id}">` +
          `${escapeHtml(a.title)}${hlBadgesHtml(a.id)}<small>${escapeHtml(a.tag)}</small>` +
          `<span class="note-hit-snippet">${noteSnippet(NOTES.searchText(a), query)}</span></button>`
        ).join("")
      : `<p class="notes-empty">${escapeHtml(uiT("没有匹配的讲义，换个关键词试试。"))}</p>`;
    nav.querySelectorAll(".note-nav").forEach((btn) => {
      btn.addEventListener("click", () => openNote(btn.dataset.note));
    });
    return;
  }
  if (info) {
    info.textContent = notesHlOnly && HL
      ? uiT("只看高光") + " · " + Object.keys(HL.articles).length + uiT(" 篇高光讲义") : "";
    info.hidden = !notesHlOnly;
  }
  nav.innerHTML = NOTES.byCat().map((cat) => {
    const collapsed = collapsedCats.has(cat.id);
    const items = cat.items.filter((a) => !notesHlOnly || (HL && HL.info(a.id))).map((a) =>
      `<button type="button" class="note-nav${a.id === activeId ? " active" : ""}${HL && HL.info(a.id) ? " hl-item" : ""}" data-note="${a.id}">` +
      `${escapeHtml(a.title)}${hlBadgesHtml(a.id)}<small>${escapeHtml(a.tag)}</small></button>`
    ).join("");
    if (!items) return "";
    return `<div class="note-cat${collapsed ? " collapsed" : ""}">` +
      `<button type="button" class="note-cat-label" data-cat="${cat.id}" aria-expanded="${!collapsed}">` +
      `<span class="cat-arrow" aria-hidden="true">▾</span>${escapeHtml(cat.label)}</button>` +
      `<div class="note-cat-items">${items}</div></div>`;
  }).join("");
  nav.querySelectorAll(".note-cat-label").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.cat;
      if (collapsedCats.has(id)) collapsedCats.delete(id);
      else collapsedCats.add(id);
      const cat = btn.parentElement;
      const collapsed = collapsedCats.has(id);
      cat.classList.toggle("collapsed", collapsed);
      btn.setAttribute("aria-expanded", String(!collapsed));
    });
  });
  nav.querySelectorAll(".note-nav").forEach((btn) => {
    btn.addEventListener("click", () => openNote(btn.dataset.note));
  });
}

function renderNoteArticle(id) {
  const box = $("notesArticle");
  if (!box || !NOTES) return;
  const a = NOTES.find(id);
  if (!a) {
    box.innerHTML = "<h2>" + escapeHtml(uiT("小讲义")) + "</h2><p class='note-lead'>" +
      escapeHtml(uiT("从左侧选一篇开始读。")) + "</p>";
    return;
  }
  const hl = HL && HL.info(id);
  const hlBanner = hl
    ? `<div class="hl-banner"><b>${escapeHtml(uiT("考点高光"))}</b>` +
      `<span>${escapeHtml(HL.text(id))}</span></div>`
    : "";
  box.innerHTML =
    `<h2>${escapeHtml(a.title)}</h2>` +
    `<span class="note-tag">${escapeHtml(a.tag)}</span>${hlBadgesHtml(id)}` +
    hlBanner +
    `<p class="note-lead">${a.lead}</p>` +
    NOTES.blocksHtml(a.blocks, id);
  // Unit 总览里的「已覆盖 · 阅读」按钮跳到对应讲义
  box.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => openNote(btn.dataset.jump));
  });
  renderNotesMath();
  // 原理层的 Desmos 动态图：每次重绘讲义后重新挂载（切语言 / 换讲义都会走到这里）。
  if (window.BC_WHY_DESMOS) window.BC_WHY_DESMOS.mountAll(box);
}

function openNote(id, updateHash) {
  if (!NOTES || !NOTES.find(id)) return;
  currentNote = id;
  renderNotesNav(id);
  renderNoteArticle(id);
  if (updateHash !== false && noteIdFromHash() !== id) {
    history.pushState(null, "", "#notes/" + id);
  }
}

function renderNotesPage() {
  if (!NOTES) return;
  const fromHash = noteIdFromHash();
  const id = fromHash && NOTES.find(fromHash) ? fromHash : (currentNote || NOTES.articles[0].id);
  openNote(id, false);
}

/* ---------------- 真题精讲：官方 FRQ 的双语逐问拆解 ---------------- */
function examText(value) {
  if (value && typeof value === "object") {
    const lang = window.BC_I18N && window.BC_I18N.getLang ? window.BC_I18N.getLang() : "zh";
    return String(lang === "en" ? (value.en || value.zh) : (value.zh || value.en));
  }
  return String(value == null ? "" : value);
}

function examMd(value) {
  const text = examText(value);
  return window.BC_I18N && window.BC_I18N.mathText
    ? window.BC_I18N.mathText(text) : escapeHtml(text);
}

function examList(items, cls) {
  return '<ul class="' + cls + '">' +
    (items || []).map((x) => "<li>" + examMd(x) + "</li>").join("") + "</ul>";
}

function renderExamsPage() {
  if (!EXAMS || !EXAMS.questions || !EXAMS.questions.length) return;
  const isMcq = exam.papersKind === "mcq" && EXAMS.mcq && EXAMS.mcq.questions && EXAMS.mcq.questions.length;
  document.querySelectorAll("#examsKind .exam-kind-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.kind === (isMcq ? "mcq" : "frq"));
  });
  if (isMcq) { renderMcqPage(); return; }
  $("mcqProgress").hidden = true;
  const lang = window.BC_I18N && window.BC_I18N.getLang ? window.BC_I18N.getLang() : "zh";
  const ptsWord = lang === "en" ? "pts" : "分";
  const meta = EXAMS.meta;

  $("examsHeader").innerHTML =
    '<div class="card exam-hero"><h2>' + examMd(meta.title) + '</h2>' +
    '<p>' + examMd(meta.subtitle) + '</p><p>' + examMd(meta.note) + '</p>' +
    '<div class="exam-sources">' + (meta.sources || []).map((s) =>
      '<a href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener">' +
      escapeHtml(examText(s.label)) + ' ↗</a>').join("") + '</div></div>';

  $("examsTactics").innerHTML = (EXAMS.strategies || []).map((s) =>
    '<section class="card exam-tactic"><h3>' + examMd(s.title) + '</h3>' +
    '<p>' + examMd(s.body) + '</p></section>').join("");

  const q = EXAMS.questions.find((x) => x.n === currentExam) || EXAMS.questions[0];
  currentExam = q.n;
  $("examsTabs").innerHTML = EXAMS.questions.map((item) =>
    '<button type="button" class="exam-tab' + (item.n === q.n ? " active" : "") +
    '" data-exam="' + item.n + '">Q' + item.n +
    '<small>' + item.parts.length + (lang === "en" ? " parts" : " 问") + ' · ' +
    item.points + " " + ptsWord + '</small></button>').join("");

  let html = '<div class="card exam-prompt"><b>Q' + q.n + ' · ' + examMd(q.section) +
    ' · ' + q.points + ' ' + ptsWord + '</b><div>' + examMd(q.topics) + '</div>' +
    '<div>' + examMd(q.prompt) + '</div></div>';
  html += q.parts.map((p) =>
    '<section class="card exam-part"><div class="exam-part-head"><b>' +
    escapeHtml(p.label) + '</b><span class="exam-pts">' + p.points + ' ' + ptsWord +
    '</span><span>' + examMd(p.task) + '</span></div>' +
    '<div class="exam-block"><h4>' + uiT("思路拆解") + '</h4><ol>' +
    (p.approach || []).map((x) => "<li>" + examMd(x) + "</li>").join("") + '</ol></div>' +
    '<div class="exam-block"><h4>' + uiT("示范作答") + '</h4><div class="exam-work">' +
    examMd(p.work) + '</div></div>' +
    '<div class="exam-block"><h4>' + uiT("易错点") + '</h4>' +
    examList(p.pitfalls, "exam-pitfalls") + '</div>' +
    '<div class="exam-block"><h4>' + uiT("评分点") + '</h4>' +
    examList(p.scoring, "exam-scoring") + '</div></section>').join("");
  html += '<div class="card exam-takeaway">' + examMd(q.takeaway) + '</div>';
  $("examsBody").innerHTML = html;
}

/* 选择题：点选项才展开解析，先逼自己回忆一遍再看思路。 */
function renderMcqPage() {
  const data = EXAMS.mcq;
  if (!data || !data.questions.length) return;
  const meta = data.meta;

  $("examsHeader").innerHTML =
    '<div class="card exam-hero"><h2>' + examMd(meta.title) + '</h2>' +
    '<p>' + examMd(meta.subtitle) + '</p><p>' + examMd(meta.note) + '</p>' +
    '<div class="exam-sources">' + (meta.sources || []).map((s) =>
      '<a href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener">' +
      escapeHtml(examText(s.label)) + ' ↗</a>').join("") + '</div></div>';

  $("examsTactics").innerHTML = (data.strategies || []).map((s) =>
    '<section class="card exam-tactic"><h3>' + examMd(s.title) + '</h3>' +
    '<p>' + examMd(s.body) + '</p></section>').join("");

  const answered = data.questions.filter((x) => !!exam.mcqAnswers[x.n]).length;
  const correct = data.questions.filter((x) => exam.mcqAnswers[x.n] === x.answer).length;
  const progress = $("mcqProgress");
  progress.hidden = false;
  progress.textContent = uiT("已答") + " " + answered + "/" + data.questions.length +
    " · " + uiT("正确") + " " + correct;

  const q = data.questions.find((x) => x.n === currentMcq) || data.questions[0];
  currentMcq = q.n;
  $("examsTabs").innerHTML = data.questions.map((item) => {
    const picked = exam.mcqAnswers[item.n];
    const mark = picked ? (picked === item.answer ? " ✓" : " ✗") : "";
    return '<button type="button" class="exam-tab' + (item.n === q.n ? " active" : "") +
      '" data-mcq="' + item.n + '">Q' + item.n +
      '<small>' + escapeHtml(item.unit) + mark + '</small></button>';
  }).join("");

  const picked = exam.mcqAnswers[q.n];
  let html = '<div class="card exam-prompt"><b>Q' + q.n + ' · ' + examMd(q.section) +
    ' · ' + escapeHtml(q.unit) + '</b><div>' + examMd(q.topic) + '</div>' +
    '<div>' + examMd(q.prompt) + '</div></div>';

  html += '<div class="mcq-choices">' + q.choices.map((c) => {
    let cls = "exam-choice";
    let mark = "";
    if (picked) {
      if (c.key === q.answer) { cls += " correct"; mark = "✓"; }
      if (c.key === picked && picked !== q.answer) { cls += " wrong"; mark = "✗"; }
    }
    return '<div class="' + cls + '" data-choice="' + escapeHtml(c.key) +
      '" role="button" tabindex="0"><span class="choice-key">' + escapeHtml(c.key) +
      '</span><span>' + examMd(c.text) + '</span>' +
      (mark ? '<span class="choice-mark">' + mark + '</span>' : '') + '</div>';
  }).join("") + '</div>';

  if (!picked) {
    html += '<p class="mcq-progress">' + uiT("点一个选项后显示解析") + '</p>';
  } else {
    const ok = picked === q.answer;
    html += '<section class="card exam-part">' +
      '<div class="mcq-verdict ' + (ok ? "ok" : "no") + '">' +
      (ok ? uiT("答对了") : uiT("再想想")) + ' · ' + uiT("你选了") + ' ' + escapeHtml(picked) +
      ' · ' + uiT("正确答案") + ' ' + escapeHtml(q.answer) + '</div>' +
      '<div class="exam-block"><h4>' + uiT("思路拆解") + '</h4><ol>' +
      (q.approach || []).map((x) => "<li>" + examMd(x) + "</li>").join("") + '</ol></div>' +
      '<div class="exam-block"><h4>' + uiT("干扰项分析") + '</h4><ul class="exam-pitfalls">' +
      (q.traps || []).map((x) => "<li>" + examMd(x) + "</li>").join("") + '</ul></div>' +
      '<div class="exam-block"><h4>' + uiT("易错点") + '</h4><ul class="exam-pitfalls">' +
      (q.pitfalls || []).map((x) => "<li>" + examMd(x) + "</li>").join("") + '</ul></div>' +
      '<div class="exam-takeaway">' + examMd(q.takeaway) + '</div>' +
      '<button type="button" class="mcq-reset" data-reset-choice>' + uiT("重做本题") + '</button>' +
      '</section>';
  }
  $("examsBody").innerHTML = html;
}

/* 讲义里的静态公式：app.js 普通 script 比 defer 的 KaTeX 先执行，
 * 切篇后新插入的公式也要重新渲染，所以用 data-rendered 标记。 */
function renderNotesMath() {
  // KaTeX 是 defer 加载，可能晚于 app.js；此时必须返回 false 让重试继续，
  // 不能因为讲义区暂时为空就把定时器停掉，否则稍后打开讲义会停在源码文本。
  if (!window.katex) return false;
  const nodes = document.querySelectorAll("#viewNotes .tex, #viewNotes .tex-display");
  if (!nodes.length) return true;
  nodes.forEach((el) => {
    if (el.dataset.rendered) return;
    try {
      window.katex.render(el.textContent, el, {
        throwOnError: false,
        displayMode: el.classList.contains("tex-display"),
      });
      el.dataset.rendered = "1";
    } catch (e) {}
  });
  return true;
}

// 讲义默认选中第一篇，供切到 Notes 视图时展示。
if (NOTES && NOTES.articles.length) currentNote = NOTES.articles[0].id;

syncControls();
initEvents();
initExamEvents();
if (window.BC_I18N && typeof window.BC_I18N.onChange === "function") {
  window.BC_I18N.onChange(function () {
    syncControls();
    if (window.BC && typeof window.BC.refreshCacheStatus === "function") window.BC.refreshCacheStatus();
    if (window.BCGraph && typeof window.BCGraph.refreshStatus === "function") window.BCGraph.refreshStatus();
    if (!$("viewNotes").hidden) renderNotesPage();
    if (!$("viewExams").hidden) renderExamsPage();
    // 步骤里的中文/英文是引擎生成的；已就绪时重算一次让讲解跟着切换。
    if (lastPayload && window.BC && window.BC.ready) compute();
  });
}
updateExamScreen();
// 上次的计算结果直接恢复，避免屏幕显示 0、Ans 却是上次数值的错位。
if (exam.result && exam.result !== "0") {
  const saved = $("calcResult");
  saved.textContent = exam.result;
  saved.className = /^Error|含变量/.test(exam.result) ? "result error" : "result";
}
// 带 #notes/<id> 直接打开，或上次停在讲义页时，恢复讲义视图。
if (noteIdFromHash() || exam.view === "notes") switchView("notes");
else if (exam.view === "exam") switchView("exam");
else if (exam.view === "exams") switchView("exams");
else if (exam.view === "about") switchView("about");

// 浏览器前进/后退时，若停留在讲义视图则跟着 hash 切篇。
window.addEventListener("popstate", () => {
  if ($("viewNotes").hidden) return;
  const id = noteIdFromHash();
  if (id && NOTES && NOTES.find(id)) { currentNote = id; renderNotesPage(); }
});

// KaTeX 是 defer 加载，app.js 先执行；等它就绪后补上输入预览。
let exprPreviewTries = 0;
const exprPreviewTimer = setInterval(() => {
  if (renderExprPreview() || ++exprPreviewTries > 40) clearInterval(exprPreviewTimer);
}, 150);

let notesMathTries = 0;
const notesMathTimer = setInterval(() => {
  if (renderNotesMath() || ++notesMathTries > 400) clearInterval(notesMathTimer);
}, 150);
// KaTeX 加载完成（或失败）后立刻再试一次，不受 150ms 轮询和上限影响。
window.addEventListener("load", () => {
  renderExprPreview();
  renderNotesMath();
  if (!$("viewExams").hidden) renderExamsPage();
});

// ---------------------------------------------------------------------------
// 页脚「使用人数」：静态页没有后端，用免费的第三方计数器（Abacus）取总数。
// 只在「本机第一次打开」时 +1（localStorage 去重），之后只读 —— 数字≈人数，而非刷新次数。
// 拿不到 localStorage（隐私模式 / file://）时一律只读，避免每次刷新都虚增。
// 任何失败（离线 / 被墙 / 接口挂了）都保持整行隐藏，绝不给用户看 0 或报错。
// ---------------------------------------------------------------------------
(function initUsageCounter() {
  const row = document.getElementById("usageRow");
  if (!row) return;
  const ct = (s) => (window.BC_I18N ? window.BC_I18N.t(s) : s);
  const NS = "bc-helper-franky100";
  const KEY = "visitors";
  const API = "https://abacus.jasoncameron.dev";
  const MARK = "{n} 人用 BC Helper 学微积分";
  let count = null;

  function lsGet(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function canStore() {
    try { localStorage.setItem("bc-probe", "1"); localStorage.removeItem("bc-probe"); return true; }
    catch (_) { return false; }
  }

  // 用文本节点拼，数字加粗夹在前后文字之间，天然防注入。
  function render() {
    if (count == null) return;
    const parts = ct(MARK).split("{n}");
    row.textContent = "";
    row.appendChild(document.createTextNode(parts[0] || ""));
    const b = document.createElement("b");
    b.textContent = Number(count).toLocaleString();
    row.appendChild(b);
    row.appendChild(document.createTextNode(parts[1] || ""));
    row.hidden = false;
  }

  async function load() {
    try {
      const counted = lsGet("bc-counted") === "1";
      const mode = (counted || !canStore()) ? "get" : "hit";  // 存不了就只读，绝不虚增
      const res = await fetch(API + "/" + mode + "/" + NS + "/" + KEY, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (typeof data.value !== "number") return;
      count = data.value;
      if (mode === "hit") { try { localStorage.setItem("bc-counted", "1"); } catch (_) {} }
      render();
    } catch (_) { /* 离线 / 失败：整行保持隐藏 */ }
  }

  load();
})();
