"use strict";
/* 讲义数据自检：id 唯一、分类合法、公式可被 KaTeX 解析。 */
const assert = require("node:assert/strict");
const path = require("node:path");

global.window = {};
require(path.join(__dirname, "..", "web", "why.js"));
require(path.join(__dirname, "..", "web", "notes.js"));
const notes = global.window.BC_NOTES;
const katex = require(path.join(__dirname, "..", "web", "vendor", "katex", "katex.min.js"));

const articles = notes.articles;
assert.ok(articles.length >= 15, "讲义篇数不足");

// 全文搜索：正文 / 提示 / 图示文字也算命中，且多关键词取交集。
assert.equal(typeof notes.search, "function", "讲义未暴露全文搜索接口");
assert.ok(notes.search("比较判别法").some((a) => a.id === "improper"),
  "搜索未覆盖正文提示（广义积分的比较判别法）");
assert.ok(notes.search("欧拉法").some((a) => a.id === "slope-euler"), "搜索未命中正文关键词");
assert.ok(notes.search("洛必达 未定式").some((a) => a.id === "lhopital"), "多关键词搜索失败");
assert.equal(notes.search("").length, 0, "空搜索不应返回全部文章");

const ids = articles.map((a) => a.id);
assert.equal(new Set(ids).size, ids.length, "讲义 id 重复");
const catIds = new Set(notes.categories.map((c) => c.id));
assert.equal(notes.categories.length, 10, "应按 AP Calculus BC CED 的 10 个 Unit 组织");
for (let i = 1; i <= 10; i++) {
  assert.ok(notes.categories.some((c) => c.id === "u" + i), "缺少官方 Unit " + i);
}
const required = [
  "limit-instant", "limit-def", "limit-manip", "limit-procedure", "squeeze",
  "limit-from-graph", "limit-from-table", "limit-properties", "limit-representations",
  "types-of-discontinuity", "continuity-at-point", "continuity-on-interval",
  "removable-discontinuity", "infinite-limits", "limits-at-infinity", "intermediate-value-theorem",
  "chain-layers", "implicit-rates", "related-rates", "log-diff", "inverse-deriv", "param-polar-deriv",
  "u-sub", "parts", "trig-int", "partial-frac", "var-bounds", "bounds-direct",
  "accumulation", "riemann", "intprops", "longdivision",
  "area-volume", "improper", "param-polar", "diffeq", "average-accum",
];
required.forEach((id) => assert.ok(notes.find(id), "缺少考点：" + id));

const decode = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const INLINE = /class="tex">([^<]*)</g;
const formulas = [];

articles.forEach((a) => {
  assert.ok(catIds.has(a.cat), a.id + " 分类未登记");
  assert.ok(a.title && a.tag && a.lead && a.blocks.length, a.id + " 元信息不完整");
  const cat = notes.categories.find((c) => c.id === a.cat);
  (a.topics || []).forEach((no) => {
    assert.ok(cat.topics.some((t) => t.n === no), a.id + " 标注了不存在的官方主题 " + no);
  });
  a.blocks.forEach((b) => {
    if (b && b.roadmap) assert.ok(catIds.has(b.roadmap), a.id + " 总览指向未知 Unit");
    if (b && b.fig) {
      assert.ok(notes.figures[b.fig], a.id + " 引用了不存在的图示 " + b.fig);
      const svg = notes.figures[b.fig];
      assert.ok(/^<svg[\s>]/.test(svg) && svg.includes("</svg>"), a.id + " 图示 " + b.fig + " 不是完整 SVG");
      assert.ok(!/<script|on\w+=/.test(svg), a.id + " 图示 " + b.fig + " 含不安全标记");
    }
  });
  const html = notes.blocksHtml(a.blocks);
  assert.ok(html.length > 100, a.id + " 正文过短");
  // 原理层：每篇正文讲义都要有一条直觉解释，且能渲染。
  if (!a.id.endsWith("overview")) {
    const withWhy = notes.find(a.id);
    assert.ok(withWhy.blocks[0] && withWhy.blocks[0].why, a.id + " 缺少原理说明");
    const whyHtml = notes.blocksHtml(withWhy.blocks.slice(0, 1));
    assert.ok(whyHtml.includes("note-why") && whyHtml.includes(withWhy.blocks[0].why),
      a.id + " 原理说明未渲染");
    assert.ok(notes.searchText(withWhy).includes(withWhy.blocks[0].why),
      a.id + " 原理说明未进入搜索索引");
  }
  a.blocks.forEach((b) => {
    const chunks = [];
    if (typeof b === "string") chunks.push(b);
    else {
      if (b.tex) formulas.push(b.tex);
      ["h", "tip"].forEach((k) => { if (b[k]) chunks.push(b[k]); });
      if (b.ul) chunks.push(...b.ul);
      if (b.steps) chunks.push(...b.steps);
    }
    chunks.forEach((s) => {
      let m;
      INLINE.lastIndex = 0;
      while ((m = INLINE.exec(s))) formulas.push(decode(m[1]));
    });
  });
});

// 总览按官方主题顺序显示覆盖状态：Unit 1 / 6 / 7 已分别 16/16、14/14、9/9 全覆盖
const u1Roadmap = notes.blocksHtml(notes.find("u1-overview").blocks);
assert.equal((u1Roadmap.match(/roadmap-item done/g) || []).length, 16, "Unit 1 应已全覆盖");
assert.equal((u1Roadmap.match(/roadmap-item todo/g) || []).length, 0, "Unit 1 不应还有待补主题");
assert.ok(u1Roadmap.includes('data-jump="squeeze"'), "Unit 1 总览缺少跳转到夹逼定理的按钮");
const u6Roadmap = notes.blocksHtml(notes.find("u6-overview").blocks);
assert.equal((u6Roadmap.match(/roadmap-item done/g) || []).length, 14, "Unit 6 应已全覆盖");
assert.equal((u6Roadmap.match(/roadmap-item todo/g) || []).length, 0, "Unit 6 不应还有待补主题");
assert.ok(u6Roadmap.includes('data-jump="u-sub"'), "总览缺少跳转到已覆盖讲义的按钮");

// Unit 1–6 已全部覆盖：2.3 / 3.6 / 4.6 / 5.12 四个空位已补齐
const roadmapDone = (u) => (notes.blocksHtml(notes.find(u + "-overview").blocks).match(/roadmap-item done/g) || []).length;
assert.equal(roadmapDone("u10"), 15, "Unit 10 应已全覆盖");
assert.equal(roadmapDone("u5"), 12, "Unit 5 应已全覆盖");
assert.equal(roadmapDone("u4"), 7, "Unit 4 应已全覆盖");
assert.equal(roadmapDone("u3"), 6, "Unit 3 应已全覆盖");
assert.equal(roadmapDone("u2"), 10, "Unit 2 应已全覆盖");
assert.equal(roadmapDone("u7"), 9, "Unit 7 应已全覆盖");
assert.equal((notes.blocksHtml(notes.find("u7-overview").blocks).match(/roadmap-item todo/g) || []).length, 0, "Unit 7 不应还有待补主题");
assert.ok(notes.blocksHtml(notes.find("u7-overview").blocks).includes('data-jump="diffeq-model"'), "总览缺少跳转到建模讲义的按钮");
assert.ok(notes.blocksHtml(notes.find("u7-overview").blocks).includes('data-jump="verify-solution"'), "总览缺少跳转到验证解讲义的按钮");
assert.ok(notes.blocksHtml(notes.find("u7-overview").blocks).includes('data-jump="exp-model"'), "总览缺少跳转到指数模型讲义的按钮");
assert.ok(articles.length >= 73, "讲义篇数不足");
assert.equal(Object.keys(notes.figures).length, 37, "图示数量不符");

formulas.forEach((tex) => {
  assert.doesNotThrow(
    () => katex.renderToString(tex, { throwOnError: true, strict: "ignore" }),
    "KaTeX 解析失败：" + tex.slice(0, 80),
  );
});

console.log("notes:", articles.length, "articles,", formulas.length, "formulas OK");
