"use strict";
/* 讲义图示标准性 / 中英配对 + AP 考点高光层自检。 */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const WEB = path.join(ROOT, "web");
global.window = {};
require(path.join(WEB, "notes.en.js"));
require(path.join(WEB, "why.js"));
require(path.join(WEB, "why-figures.js"));
require(path.join(WEB, "highlights.js"));
require(path.join(WEB, "notes.js"));

const N = global.window.BC_NOTES;
const E = global.window.BC_NOTES_EN;
const W = global.window.BC_WHY.articles;
const WF = global.window.BC_WHY_FIGURES;
const H = global.window.BC_HIGHLIGHTS;
const ZH = /[\u4e00-\u9fff]/;

/* 1. 内联 SVG：统一画布 / 无障碍属性 / 中英一一配对 / 英文无残留中文。 */
const figKeys = Object.keys(N.figures);
assert.equal(figKeys.length, 37, "内联 SVG 数量变化，需要重新核对标准性");
const zhRefs = {};
const enRefs = {};
const zhCap = {};
const enCap = {};
function scan(blocks, refs, caps) {
  blocks.forEach((b) => {
    if (b && b.fig) {
      (refs[b.fig] = refs[b.fig] || []).push(1);
      caps[b.fig] = b.cap || "";
    }
  });
}
N.articles.forEach((a) => scan(a.blocks, zhRefs, zhCap));
Object.keys(E.articles).forEach((id) => scan(E.articles[id].blocks, enRefs, enCap));

figKeys.forEach((key) => {
  const svg = N.figures[key];
  assert.ok(svg.startsWith("<svg ") && svg.endsWith("</svg>"), key + " 不是完整 SVG");
  assert.ok(svg.includes('viewBox="0 0 640 300"'), key + " 画布尺寸不统一");
  assert.ok(svg.includes('role="img"') && /aria-label="[^"]+"/.test(svg), key + " 缺少无障碍说明");
  assert.equal((zhRefs[key] || []).length, 1, key + " 中文讲义引用数不为 1");
  assert.equal((enRefs[key] || []).length, 1, key + " 英文讲义引用数不为 1");
  assert.ok(zhCap[key] && enCap[key], key + " 缺少中英图注");
  assert.ok(!ZH.test(enCap[key]), key + " 英文图注残留中文");
  const texts = svg.match(/<text[^>]*>([\s\S]*?)<\/text>/g) || [];
  texts.forEach((t) => {
    const inner = t.replace(/<[^>]+>/g, "").trim();
    if (ZH.test(inner)) {
      assert.ok(Object.prototype.hasOwnProperty.call(E.figText, inner), key + " 图内文字未翻译：" + inner);
    }
  });
});
assert.equal(Object.keys(zhRefs).length, figKeys.length, "存在未定义的中文图示引用");
assert.equal(Object.keys(enRefs).length, figKeys.length, "存在未定义的英文图示引用");

/* 2. Desmos 原理动态图：按讲义 id 配对，滑块 + 双语图注齐备。 */
const wfKeys = Object.keys(WF);
assert.ok(wfKeys.length >= 40, "原理动态图数量不足");
wfKeys.forEach((id) => {
  assert.ok(W[id], "动态图 " + id + " 没有对应的原理说明");
  const f = WF[id];
  assert.ok(f.viewport && f.expressions && f.expressions.length, id + " 缺少视窗或表达式");
  assert.ok(f.expressions.some((e) => e.slider), id + " 动态图缺少滑块，不够「动态」");
  assert.ok(f.caption && f.caption.zh && f.caption.en, id + " 缺少双语图注");
  assert.ok(!ZH.test(f.caption.en), id + " 英文动态图注残留中文");
  assert.ok(N.searchText(N.find(id)).includes(f.caption.zh), id + " 动态图注未进入搜索索引");
});

/* 3. 高光层：id 合法、双语理由齐备、覆盖高频与难点。 */
const hlIds = Object.keys(H.articles);
assert.ok(hlIds.length >= 30 && hlIds.length <= 48, "高光篇数应聚焦在 30–48 篇之间");
hlIds.forEach((id) => {
  assert.ok(N.find(id), "高光条目 " + id + " 不是有效讲义");
  assert.ok(!id.endsWith("overview"), "总览不该打高光：" + id);
  const e = H.articles[id];
  assert.ok(e.freq || e.hard, id + " 至少要标高频或难点");
  assert.ok(e.zh && e.en, id + " 缺少中英理由");
  assert.ok(!ZH.test(e.en), id + " 英文高光理由残留中文");
});
const core = hlIds.filter((id) => H.articles[id].freq && H.articles[id].hard);
assert.ok(core.length >= 20, "高频且难点的核心讲义应不少于 20 篇");
assert.ok(core.includes("ftc") && core.includes("taylor-series") && core.includes("mvt"),
  "FTC / 泰勒级数 / MVT 应为核心高光");

global.window.BC_I18N = { getLang: () => "zh" };
assert.deepEqual(H.tags("ftc").map((t) => t.label), ["高频", "难点"], "中文高光标签有误");
assert.ok(H.text("ftc").includes("FRQ"), "FTC 高光理由应说明考点来源");
global.window.BC_I18N = { getLang: () => "en" };
assert.deepEqual(H.tags("ftc").map((t) => t.label), ["High-yield", "Tricky"], "英文高光标签有误");
assert.ok(!ZH.test(H.text("ftc")), "英文高光理由残留中文");
global.window.BC_I18N = { getLang: () => "zh" };

/* 4. 渲染与接线：高光只作用于标记的讲义，且整条链路（页面 / 缓存 / 构建 / 搜索）齐全。 */
const ftcHtml = N.blocksHtml(N.find("ftc").blocks, "ftc");
assert.equal((ftcHtml.match(/hl-block/g) || []).length, 2, "高光讲义应强调核心公式 + 原理块");
const plainHtml = N.blocksHtml(N.find("limit-procedure").blocks, "limit-procedure");
assert.ok(!plainHtml.includes("hl-block"), "未标记讲义不应出现高光块");
assert.ok(N.search("高频").some((a) => a.id === "ftc"), "搜索未覆盖高光标签");

const htmlSrc = fs.readFileSync(path.join(WEB, "index.html"), "utf8");
const appSrc = fs.readFileSync(path.join(WEB, "app.js"), "utf8");
const swSrc = fs.readFileSync(path.join(WEB, "sw.js"), "utf8");
const buildSrc = fs.readFileSync(path.join(ROOT, "tools", "build_preview.py"), "utf8");
const i18nSrc = fs.readFileSync(path.join(WEB, "i18n.js"), "utf8");
for (const token of ['src="highlights.js"', 'id="notesHlFilter"', ".hl-banner", ".hl-badge"]) {
  assert.ok(htmlSrc.includes(token), "页面缺少高光接线：" + token);
}
assert.ok(appSrc.includes("NOTES.blocksHtml(a.blocks, id)"), "正文渲染未传入讲义 id");
assert.ok(appSrc.includes("hlBadgesHtml") && appSrc.includes("hl-banner"), "导航 / 正文未渲染高光");
assert.ok(swSrc.includes("./highlights.js"), "SW 未预缓存 highlights.js");
assert.ok(buildSrc.includes('"highlights.js"'), "构建脚本未纳入 highlights.js");
assert.ok(i18nSrc.includes('"只看高光"') && i18nSrc.includes('"考点高光"'), "i18n 缺少高光词条");

console.log("figures: 37 SVG +", wfKeys.length, "Desmos paired; highlights:", hlIds.length,
  "articles (", core.length, "core ) OK");
