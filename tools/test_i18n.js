"use strict";
/* 双语自检：语言切换、字典覆盖、界面/讲义英文化无残留中文。
 * 运行：node tools/test_i18n.js */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const WEB = path.join(__dirname, "..", "web");
const CJK = /[\u4e00-\u9fff]/;
const read = (name) => fs.readFileSync(path.join(WEB, name), "utf8");

// 在纯 Node 里加载 i18n.js（无 document，只测语言状态与字典）。
const sandbox = {
  window: { location: { search: "", hash: "", pathname: "/" } },
  location: { search: "", hash: "", pathname: "/" },
  history: { replaceState() {} },
  localStorage: { getItem: () => null, setItem() {} },
};
vm.createContext(sandbox);
vm.runInContext(read("i18n.js"), sandbox);
const I = sandbox.window.BC_I18N;
assert.ok(I, "i18n.js 未暴露 window.BC_I18N");
assert.equal(I.getLang(), "zh", "默认应为中文优先");
assert.equal(I.t("计算"), "计算");
I.setLang("en");
assert.equal(I.getLang(), "en");
assert.equal(I.t("计算"), "Calculate", "英文模式应翻译动态文案");
assert.equal(I.t("这个字典里没有"), "这个字典里没有", "缺项应回退原文");

let checks = 6;
for (const [zh, en] of Object.entries(I.dict)) {
  assert.ok(!CJK.test(en), "英文译文残留中文：" + zh + " → " + en);
  checks++;
}

// 步骤说明里的 $...$ 必须交给 KaTeX，普通文字仍按 HTML 转义。
sandbox.window.katex = {
  renderToString: (tex) => "<math>" + tex + "</math>",
};
const noteHtml = I.mathText("令 $u = x^3 + 1$，则 $du = oo$；ρ < 1");
assert.ok(noteHtml.includes("<math>u = x^3 + 1</math>"), "说明里的公式片段未走 KaTeX：" + noteHtml);
assert.ok(noteHtml.includes("<math>du = \\infty</math>"), "oo 未转成 LaTeX 无穷：" + noteHtml);
assert.ok(noteHtml.includes("ρ &lt; 1"), "普通文字未做 HTML 转义：" + noteHtml);
assert.ok(read("app.js").includes("BC_I18N.mathText"), "步骤说明未接入数学排版");
checks += 4;
delete sandbox.window.katex;

// 脚本里所有 t("中文...") 都必须有对应译文，避免英文模式下漏翻译。
for (const name of ["app.js", "bridge.js", "calc-engine.js", "desmos.js"]) {
  const src = read(name);
  const re = /\b(?:uiT|t|gs)\("([^"\n]*[\u4e00-\u9fff][^"\n]*)"\)/g;
  let m;
  while ((m = re.exec(src))) {
    assert.ok(Object.prototype.hasOwnProperty.call(I.dict, m[1]),
      name + " 的文案未进字典：" + m[1]);
    checks++;
  }
}

// desmos.js 的状态文案在三元表达式里，单独锁定，避免英文模式残留中文。
for (const key of [
  "当前离线 · 已切换到内置绘图（联网后自动恢复 Desmos）",
  "Desmos 连接失败，已切换到内置绘图（离线可用）",
]) {
  assert.ok(Object.prototype.hasOwnProperty.call(I.dict, key), "绘图状态未进字典：" + key);
  checks++;
}

// 静态 HTML 的 data-i18n 文案也要在字典里。
const html = read("index.html");
assert.ok(/<script src="i18n\.js"><\/script>/.test(html), "页面未加载 i18n.js");
assert.ok(/id="langToggle"/.test(html), "缺少语言切换按钮");
const staticRe = /<[^>]*\sdata-i18n(?:=)?(?:="[^"]*")?[^>]*>([^<]*[\u4e00-\u9fff][^<]*)</g;
let sm;
while ((sm = staticRe.exec(html))) {
  const key = sm[1].trim();
  assert.ok(Object.prototype.hasOwnProperty.call(I.dict, key),
    "index.html 的静态文案未进字典：" + key);
  checks++;
}
const placeholders = [...html.matchAll(/data-i18n-placeholder="([^"]+)"/g)].map((m) => m[1]);
for (const key of placeholders) {
  assert.ok(Object.prototype.hasOwnProperty.call(I.dict, key), "占位符未进字典：" + key);
  checks++;
}

// 极限 / 级数模式的控件必须存在，避免只加了引擎却进不了界面。
for (const id of ["limitControls", "seriesControls", "limitAt", "limitSide", "seriesStart", "exprLabel"]) {
  assert.ok(html.includes('id="' + id + '"'), "缺少模式控件：" + id);
  checks++;
}
for (const mode of ["derivative", "integral", "limit", "series"]) {
  assert.ok(html.includes('data-mode="' + mode + '"'), "缺少模式标签：" + mode);
  checks++;
}

// About 页：保持精简，只留简介、AP 5 分和 LA Helper 链接。
assert.ok(html.includes('data-view="about"') && html.includes('id="viewAbout"'), "缺少 About 页入口或视图");
assert.ok(html.includes("data-i18n>AP Calculus BC 分步计算器"), "About 页缺少简介");
assert.ok(html.includes("data-i18n>作者 AP 微积分 BC：5 分"), "About 页缺少 AP 5 分说明");
assert.ok(html.includes("github.com/Franky100-pig/LA-Helper"), "About 页缺少 LA Helper 链接");
assert.ok(!html.includes("内容草稿"), "About 页不应再显示草稿标记");
assert.equal(I.t("AP Calculus BC 分步计算器"), "Step-by-step AP Calculus BC calculator", "About 简介缺英文");
assert.equal(I.t("作者 AP 微积分 BC：5 分"), "Author: AP Calculus BC 5", "About 作者信息缺英文");
const appSrcForAbout = read("app.js");
assert.ok(/\$\("viewAbout"\)\.hidden = view !== "about"/.test(appSrcForAbout), "About 视图未接入切换");
assert.ok(/exam\.view === "about"/.test(appSrcForAbout), "About 视图无法刷新后恢复");
checks += 9;

// 讲义英文版：73 篇齐全、无中文残留，且公式仍可被 KaTeX 解析。
const notesWindow = { BC_I18N: { getLang: () => "en" } };
const katex = require(path.join(__dirname, "..", "web", "vendor", "katex", "katex.min.js"));
global.window = notesWindow;
require(path.join(__dirname, "..", "web", "notes.en.js"));
require(path.join(__dirname, "..", "web", "why.js"));
require(path.join(__dirname, "..", "web", "notes.js"));
const notes = notesWindow.BC_NOTES;
const enData = notesWindow.BC_NOTES_EN;
assert.equal(notes.articles.length, 73, "讲义篇数不足");
assert.equal(Object.keys(enData.articles).length, 73, "英文讲义应覆盖全部 73 篇");
assert.equal(enData.categories.length, 10, "英文 CED 单元数应为 10");
assert.equal(enData.categories.reduce((n, c) => n + c.topics.length, 0), 111, "英文主题数应为 111");
checks += 4;

let formulas = 0;
for (const a of notes.articles) {
  const en = notes.find(a.id);
  assert.ok(en, "英文版缺少讲义：" + a.id);
  assert.ok(!CJK.test(en.title + en.tag + en.lead), "英文元信息残留中文：" + a.id);
  assert.equal(en.blocks.length, a.blocks.length + (a.id.endsWith("overview") ? 0 : 1),
    "英文 block 数量不符：" + a.id);
  const htmlOut = notes.blocksHtml(en.blocks);
  assert.ok(!CJK.test(htmlOut), "英文正文残留中文：" + a.id);
  if (!a.id.endsWith("overview")) {
    assert.ok(en.blocks[0].why && !CJK.test(en.blocks[0].why),
      "原理说明英文版缺失或残留中文：" + a.id);
    assert.ok(htmlOut.includes("Why it works"), "原理说明标签未英文化：" + a.id);
  } else {
    assert.ok(!htmlOut.includes("Why it works"), "总览不应有原理说明：" + a.id);
  }
  en.blocks.forEach((b) => {
    if (b && b.tex) {
      katex.renderToString(b.tex, { throwOnError: true, strict: "ignore" });
      formulas++;
    }
  });
  checks += 4;
}
const nav = notes.byCat();
assert.ok(!CJK.test(nav.map((c) => c.label).join(" ")), "目录仍有中文单元名");
const u1 = notes.blocksHtml(notes.find("u1-overview").blocks);
assert.ok(u1.includes("Official topic progress"), "英文进度头缺失");
assert.ok(u1.includes("Covered · Read →"), "英文跳转按钮缺失");
checks += 3;

// 英文模式全文搜索：术语要用英文正文匹配，且不返回中文索引残留。
assert.ok(notes.search("comparison test").some((a) => a.id === "improper"),
  "英文全文搜索未命中正文提示");
assert.ok(notes.search("chain rule").some((a) => a.id === "chain-layers"),
  "英文全文搜索未命中标题/正文");
for (const a of notes.search("Euler")) {
  assert.ok(!CJK.test(notes.searchText(a)), "英文搜索索引残留中文：" + a.id);
}
checks += 3;

// 真题精讲：六题齐全、每题 9 分，英文无中文残留，公式全部可被 KaTeX 排版。
sandbox.window.katex = katex;
require(path.join(__dirname, "..", "web", "exams.js"));
const examData = notesWindow.BC_EXAMS;
assert.ok(examData && examData.questions.length === 6, "2024 BC FRQ 应有 6 题");
assert.equal(examData.strategies.length, 6, "FRQ 得分策略应有 6 条");
let examFragments = 0;
for (const q of examData.questions) {
  assert.equal(q.points, 9, "第 " + q.n + " 题应为 9 分");
  assert.equal(q.parts.reduce((n, p) => n + p.points, 0), 9, "第 " + q.n + " 题小问分值不等于 9");
  checks += 2;
}
// 官方 CED 22 道样题：答案逐题对照 CED 第 216 页答案表，防止解析写对但选项标错。
const mcq = examData.mcq;
const officialAnswers = ["D", "B", "A", "B", "C", "C", "C", "A", "B", "C",
  "C", "C", "D", "D", "D", "A", "B", "A", "B", "D", "A", "A"];
assert.ok(mcq && mcq.questions.length === 22, "CED 样题应有 22 题");
assert.equal(mcq.strategies.length, 6, "MCQ 得分策略应有 6 条");
assert.deepEqual(mcq.questions.map((q) => q.answer), officialAnswers, "CED 官方答案表不匹配");
checks += 3;
for (const q of mcq.questions) {
  assert.equal(q.choices.length, 4, "Q" + q.n + " 应有四个选项");
  assert.ok(q.choices.some((c) => c.key === q.answer), "Q" + q.n + " 答案不在选项里");
  assert.ok(q.approach.length && q.traps.length && q.pitfalls.length && q.takeaway,
    "Q" + q.n + " 解析缺项");
  checks += 3;
}
function walkExam(value, pathName) {
  if (typeof value === "string") {
    if (value.indexOf("$") >= 0) {
      const out = I.mathText(value);
      assert.ok(out.indexOf("katex-error") < 0, "真题公式渲染失败：" + pathName);
      examFragments++;
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((x, i) => walkExam(x, pathName + "[" + i + "]"));
    return;
  }
  if (value && typeof value === "object") {
    if (Object.prototype.hasOwnProperty.call(value, "zh") && Object.prototype.hasOwnProperty.call(value, "en")) {
      assert.ok(!CJK.test(value.en), "真题英文残留中文：" + pathName);
      checks++;
    }
    Object.keys(value).forEach((k) => walkExam(value[k], pathName + "." + k));
  }
}
walkExam(examData, "exams");
// 回归：$...$ 里已写成 \sqrt / \pi 的命令不能被 normalizeTex 再加反斜杠。
assert.ok(I.mathText("$\\sqrt{x}$").indexOf("<msqrt>") >= 0, "已转义的 \\sqrt 被二次转义");
assert.ok(I.mathText("$\\int_0^\\pi\\sqrt{x}\\,dx$").indexOf("katex-error") < 0,
  "上标中的 \\pi 被二次转义");
checks += 2;

console.log("i18n:", checks, "checks passed,", formulas, "English formulas OK,",
  examFragments, "exam fragments OK");
