"use strict";
/* 原理层动态图自检：图数据完整、双语说明不串味、渲染与挂载接线不丢。 */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const WEB = path.join(__dirname, "..", "web");
global.window = {};
require(path.join(WEB, "why.js"));
require(path.join(WEB, "why-figures.js"));
require(path.join(WEB, "why-desmos.js"));
require(path.join(WEB, "notes.en.js"));
require(path.join(WEB, "notes.js"));

const figures = global.window.BC_WHY_FIGURES;
const articleIds = new Set(Object.keys(global.window.BC_WHY.articles));
const notes = global.window.BC_NOTES;
const ids = Object.keys(figures);

assert.ok(ids.length >= 30, "动态图数量不足：" + ids.length);
ids.forEach((id) => {
  assert.ok(articleIds.has(id), id + " 没有对应的原理讲义");
  const def = figures[id];
  assert.ok(def.viewport && ["xmin", "xmax", "ymin", "ymax"].every((k) =>
    Number.isFinite(def.viewport[k])), id + " 视窗范围不合法");
  assert.ok(def.viewport.xmin < def.viewport.xmax && def.viewport.ymin < def.viewport.ymax,
    id + " 视窗上下 / 左右颠倒");
  assert.ok(Array.isArray(def.expressions) && def.expressions.length >= 2,
    id + " 表达式太少，撑不起动态演示");
  def.expressions.forEach((e, i) => {
    assert.equal(typeof e.latex, "string", id + " 第 " + i + " 条表达式缺 latex");
    assert.ok(e.latex.trim().length > 0, id + " 第 " + i + " 条 latex 为空");
    assert.ok(!/\b[xy]\d\b/.test(e.latex), id + " 第 " + i + " 条用了多字符变量名（Desmos 会报 Too many variables）");
    if (e.slider) {
      assert.ok(Number.isFinite(e.slider.min) && Number.isFinite(e.slider.max) &&
        e.slider.min < e.slider.max && e.slider.step > 0, id + " 第 " + i + " 条滑块范围不合法");
    }
  });
  assert.ok(def.caption && def.caption.zh && def.caption.en, id + " 缺少双语图注");
  assert.ok(/[\u4e00-\u9fff]/.test(def.caption.zh), id + " 中文图注没写中文");
  assert.ok(!/[\u4e00-\u9fff]/.test(def.caption.en), id + " 英文图注残留中文");
  const hasSlider = def.expressions.some((e) => e.slider);
  assert.ok(hasSlider, id + " 没有滑块，谈不上动态展示");
});

// 渲染接线：原理块自动带图，图注按语言切换，说明也进搜索索引。
ids.slice(0, 6).forEach((id) => {
  const article = notes.find(id);
  assert.ok(article.blocks[0] && article.blocks[0].why && article.blocks[0].fig === id,
    id + " 原理块未引用动态图");
  const html = notes.blocksHtml(article.blocks.slice(0, 1));
  assert.ok(html.includes('class="why-fig"') && html.includes('data-why-fig="' + id + '"'),
    id + " 动态图未渲染");
  assert.ok(html.includes(figures[id].caption.zh), id + " 中文图注未渲染");
  assert.ok(notes.searchText(article).includes(figures[id].caption.zh),
    id + " 图注未进入搜索索引");
});
assert.ok(notes.search("玫瑰线").some((a) => a.id === "param-polar"), "图注关键词未被搜索到");

// 英文模式：图注不能残留中文（find/blocksHtml 都走 enMode 分支）。
global.window.BC_I18N = { getLang: () => "en" };
["ftc", "mvt", "riemann", "taylor-series"].forEach((id) => {
  const html = notes.blocksHtml(notes.find(id).blocks.slice(0, 1));
  assert.ok(html.includes(figures[id].caption.en), id + " 英文图注未渲染");
  assert.ok(!/[\u4e00-\u9fff]/.test(html), id + " 英文模式残留中文图注");
});

// 挂载器与页面接线：离线降级、重置、切讲义后重新 mount 都要在。
const mountSrc = fs.readFileSync(path.join(WEB, "why-desmos.js"), "utf8");
assert.ok(/sliderBounds\s*=\s*init\.slider/.test(mountSrc), "重置按钮未恢复滑块初值");
assert.ok(/squareUnits/.test(mountSrc) && /getBoundingClientRect/.test(mountSrc), "等比例视窗未处理");
assert.ok(/retry|Retry/.test(mountSrc), "加载失败缺少重试入口");
assert.ok(/isConnected/.test(mountSrc), "切讲义后的旧节点未跳过");
const appSrc = fs.readFileSync(path.join(WEB, "app.js"), "utf8");
assert.ok(/BC_WHY_DESMOS\.mountAll\(box\)/.test(appSrc), "讲义渲染后未挂载动态图");

console.log("why-figures: " + ids.length + " 张动态图，结构与双语接线通过");
