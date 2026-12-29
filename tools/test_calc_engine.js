"use strict";

/* 数值引擎测试：node tools/test_calc_engine.js（CI 与本地都能跑）。 */
const assert = require("assert");
const calc = require("../web/calc-engine.js");

let passed = 0;
function close(actual, expected, label, tol) {
  tol = tol || 1e-6;
  assert.ok(
    Math.abs(actual - expected) <= tol,
    label + ": 期望 " + expected + "，得到 " + actual
  );
  passed++;
}
function ok(res, label) {
  assert.ok(res.ok, label + ": " + (res.error || ""));
  passed++;
}
function bad(src, label, opts) {
  const res = calc.evaluate(src, opts);
  assert.ok(!res.ok, label + ": 本应失败却成功 → " + res.text);
  passed++;
}

// 基础运算与隐式乘法
close(calc.evaluate("2+3*4").value, 14, "优先级");
close(calc.evaluate("2(3+4)").value, 14, "隐式乘法-括号");
close(calc.evaluate("2x", { x: 5 }).value, 10, "隐式乘法-变量");
close(calc.evaluate("3pi").value, 3 * Math.PI, "隐式乘法-常量");
close(calc.evaluate("-2^2").value, -4, "一元负号与幂优先级");
close(calc.evaluate("2^3^2").value, 512, "幂右结合");
close(calc.evaluate("5!").value, 120, "阶乘");
close(calc.evaluate("2**3").value, 8, "双星号幂运算");

// 函数与角度制
close(calc.evaluate("sin(30)", { deg: true }).value, 0.5, "DEG 正弦");
close(calc.evaluate("sin(pi/6)", { deg: false }).value, 0.5, "RAD 正弦");
close(calc.evaluate("sqrt(2)^2").value, 2, "平方根");
close(calc.evaluate("log(100)").value, 2, "常用对数");
close(calc.evaluate("ln(e)").value, 1, "自然对数");
close(calc.evaluate("asin(0.5)", { deg: true }).value, 30, "DEG 反正弦");

// Ans
close(calc.evaluate("ans+1", { ans: 41 }).value, 42, "Ans 记忆");

// d/dx
ok(calc.evaluate("d/dx(x^2,3)"), "导数-幂函数");
close(calc.evaluate("d/dx(x^2,3)").value, 6, "导数-幂函数值");
close(calc.evaluate("d/dx(sin(x),0)").value, 1, "导数-正弦");
close(calc.evaluate("d/dx(x^3+2x,1)").value, 5, "导数-多项式");

// ∫
ok(calc.evaluate("∫(x^2,0,1)"), "积分-幂函数");
close(calc.evaluate("∫(x^2,0,1)").value, 1 / 3, "积分-幂函数值");
close(calc.evaluate("∫(x,0,2)").value, 2, "积分-线性");
close(calc.evaluate("∫(sin(x),0,pi)").value, 2, "积分-正弦");
close(calc.evaluate("∫(1/x,1,e)").value, 1, "积分-对数");

// 分数 / 小数显示
assert.strictEqual(calc.evaluate("1/3").text, "0.33333333333", "小数显示");
assert.strictEqual(calc.evaluate("1/3", { frac: true }).text, "1/3", "分数显示");
assert.strictEqual(calc.evaluate("22/7", { frac: true }).text, "3 1/7", "分数显示-带分数");
assert.strictEqual(calc.evaluate("1.5", { frac: true }).text, "1 1/2", "分数显示-带分数2");
assert.strictEqual(calc.evaluate("sqrt(2)", { frac: true }).text, calc.evaluate("sqrt(2)").text, "无理数不硬凑分数");
passed += 5;

// 错误处理
bad("1/0", "除零");
bad("sqrt(-1)", "负数开方");
bad("d/dx(x^2)", "导数参数不足");
bad("sin(", "括号未闭合");
bad("1.2.3", "多个小数点");
bad("asin(2)", "反正弦定义域");
bad("ln(-1)", "对数定义域");
bad("tan(90)", "正切渐近线 DEG", { deg: true });
bad("tan(pi/2)", "正切渐近线 RAD");
close(calc.evaluate("tan(90)").value, Math.tan(90), "RAD 下 tan(90) 仍可计算");

// 考场报错也要跟随语言（正切渐近线旧文案曾硬编码中文）。
globalThis.BC_I18N = { t: (s) => s === "正切函数在该角度无定义" ? "Tangent is undefined at this angle" : s };
const enTan = calc.evaluate("tan(90)", { deg: true });
assert.ok(!enTan.ok && /Tangent is undefined/.test(enTan.error || ""), "英文模式正切报错未翻译");
delete globalThis.BC_I18N;
passed++;

// Desmos LaTeX
assert.strictEqual(calc.graphLatex("x^2+2x"), "x^{2}+2x", "LaTeX-多项式");
assert.strictEqual(calc.graphLatex("sin(x)"), "\\sin\\left(x\\right)", "LaTeX-三角");
assert.strictEqual(calc.graphLatex("sqrt(x)"), "\\sqrt{x}", "LaTeX-根号");
assert.strictEqual(calc.graphLatex("d/dx(x^2,3)"), "x^{2}", "LaTeX-导数取内层函数");
assert.strictEqual(calc.graphLatex("abs(x)"), "\\left|x\\right|", "LaTeX-绝对值");
assert.strictEqual(calc.graphLatex("exp(x)"), "e^{x}", "LaTeX-指数");
passed += 6;

// 绘图源提取（canvas 降级与 d/dx、∫ 联动）
assert.strictEqual(calc.graphSource("x^2+2x"), "x^2+2x", "graphSource-普通表达式");
assert.strictEqual(calc.graphSource("d/dx(sin(x),0)"), "sin(x)", "graphSource-导数取内层");
assert.strictEqual(calc.graphSource("∫(x^2,0,1)"), "x^2", "graphSource-积分取内层");
assert.strictEqual(calc.graphSource("d/dx(max(2,3),1)"), "max(2,3)", "graphSource-函数内逗号不误切");
assert.strictEqual(calc.graphSource(""), "", "graphSource-空输入");
passed += 5;

// 引擎打开即启动：bridge 在页面加载时 boot，compute 仍 await ensureReady 兜底
const fs = require("fs");
const os = require("os");
const path = require("path");
const cp = require("child_process");
const bridgeSrc = fs.readFileSync(path.join(__dirname, "../web/bridge.js"), "utf8");
const appSrc = fs.readFileSync(path.join(__dirname, "../web/app.js"), "utf8");
const htmlSrc = fs.readFileSync(path.join(__dirname, "../web/index.html"), "utf8");
assert.ok(/window\.BC\.ensureReady\s*=/.test(bridgeSrc), "bridge 缺少 ensureReady 接口");
assert.ok(/\nboot\(\);\s*$/m.test(bridgeSrc.replace(/\/\/.*$/gm, "")),
  "bridge 应在页面加载时自动 boot()");
assert.ok(/await window\.BC\.ensureReady\(\)/.test(appSrc), "compute 未等待引擎就绪");
assert.ok(/id="compute"[^>]*class="primary"[^>]*>\s*计算/.test(htmlSrc) &&
  !/id="compute"[^>]*disabled/.test(htmlSrc), "计算按钮不应初始 disabled");
passed += 4;

// 冷启动优化：源顺序把国内常墙的 cdn.jsdelivr.net 放最后、预缓存预热 + 进度回调
const srcBlock = bridgeSrc.match(/const PYODIDE_SOURCES\s*=\s*\[([\s\S]*?)\];/);
assert.ok(srcBlock, "找不到 PYODIDE_SOURCES");
const srcOrder = (srcBlock[1].match(/https:\/\/[^"'\s]+/g) || []);
assert.ok(/fastly\.jsdelivr/.test(srcOrder[0] || ""), "fastly 镜像应排在 CDN 兜底之前");
assert.ok(!/cdn\.jsdelivr/.test(srcOrder[0] || ""), "国内常墙的 cdn.jsdelivr.net 不应排第一");
assert.ok(/cdn\.jsdelivr/.test(srcOrder[srcOrder.length - 1] || ""), "cdn.jsdelivr.net 应作为最后兜底");
assert.ok(/function primeEngineCache/.test(bridgeSrc), "缺少引擎缓存预热函数");
assert.ok(/postMessage\(\{ type: "BC_CACHE_PRIME" \}\)/.test(bridgeSrc), "未向 SW 发缓存预热消息");
assert.ok(/window\.BC\.boot\s*=\s*boot/.test(bridgeSrc), "未暴露手动启动/重启引擎入口");
assert.ok(/window\.BC\.onProgress/.test(bridgeSrc), "bridge 未转发引擎进度");
assert.ok(/window\.BC\.onProgress/.test(appSrc), "app 未消费引擎进度");
passed += 8;

// 并发保护与离线缓存预热：防止首次启动连点抢 Worker、重复下载 19 MB 引擎。
const desmosSrc = fs.readFileSync(path.join(__dirname, "../web/desmos.js"), "utf8");
const swSrc = fs.readFileSync(path.join(__dirname, "../web/sw.js"), "utf8");
assert.ok(/let computing = false;/.test(appSrc) && /if \(computing\) \{ pendingCompute = true; return; \}/.test(appSrc),
  "compute 缺少并发保护与重算排队");
assert.ok(/let computeSeq = 0;/.test(appSrc) && /if \(seq === computeSeq && !pendingCompute\) renderResult\(res\)/.test(appSrc),
  "compute 缺少最新请求序号校验");
assert.ok(!/\nfunction graphStatus\s*\(/.test(desmosSrc), "desmos.js 不应重复定义 graphStatus");
assert.ok(/refreshStatus: refreshGraphStatus/.test(desmosSrc), "desmos.js 未暴露状态栏刷新");
assert.ok(/api\/v1\.10\.2\/calculator\.js/.test(desmosSrc), "Desmos 应直连 v1.10.2，避免 302 跳转");
assert.ok(/DESMOS_TIMEOUT = 20000/.test(desmosSrc), "Desmos 超时不应短于 20 秒");
assert.ok(/addGraphRetry\(\)/.test(desmosSrc) && /graphRetry/.test(desmosSrc), "Desmos 失败时应提供手动重试");
assert.ok(/cache\.keys\(\)/.test(swSrc) && /missing/.test(swSrc), "SW 预热未跳过已缓存文件");
const buildSrc = fs.readFileSync(path.join(__dirname, "../tools/build_preview.py"), "utf8");
assert.ok(/const ENGINE_CACHE = "bc-engine-v1";/.test(swSrc), "SW 缺少独立的引擎缓存");
assert.ok(/bc-static-v5/.test(buildSrc) && /bc-engine-v1/.test(buildSrc),
  "构建脚本未按内容注入两个缓存名");
assert.ok(/digest_paths/.test(buildSrc) && /fetch_pyodide\.py/.test(buildSrc),
  "构建哈希未覆盖 vendor 与 Pyodide 版本");
passed += 10;

// KaTeX 补渲染：未在 katex 就绪前不能因为「讲义区为空」提前停掉重试定时器。
const notesMathFn = (appSrc.match(/function renderNotesMath\(\)[\s\S]*?\n}/) || [""])[0];
assert.ok(/if \(!window\.katex\) return false;/.test(notesMathFn), "KaTeX 未就绪时补渲染应返回 false");
assert.ok(notesMathFn.indexOf("if (!window.katex)") < notesMathFn.indexOf("if (!nodes.length)"),
  "KaTeX 就绪检查必须排在空节点检查之前");
assert.ok(/addEventListener\("load"/.test(appSrc), "缺少 KaTeX 加载完成后的兜底补渲染");
passed += 3;

// PWA 安装：manifest、花瓣图标、apple-touch-icon 与离线缓存都要齐。
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, "../web/manifest.json"), "utf8"));
assert.equal(manifest.display, "standalone", "manifest 应支持独立窗口安装");
assert.equal(manifest.start_url, "./", "manifest 缺少 start_url");
const purposes = manifest.icons.map((icon) => icon.purpose);
assert.ok(manifest.icons.some((icon) => icon.sizes === "192x192"), "缺少 192 图标");
assert.ok(manifest.icons.some((icon) => icon.sizes === "512x512"), "缺少 512 图标");
assert.ok(purposes.includes("maskable"), "缺少 maskable 图标");
assert.ok(/rel="manifest" href="manifest\.json"/.test(htmlSrc), "页面未挂 manifest");
assert.ok(/rel="apple-touch-icon"/.test(htmlSrc), "缺少 apple-touch-icon");
assert.ok(/name="theme-color"/.test(htmlSrc), "缺少主题色");
assert.ok(/var t = "light";/.test(htmlSrc) && /getItem\("bc-theme"\) \|\| "light"/.test(htmlSrc),
  "首次打开应默认浅色模式");
assert.ok(/\.\/manifest\.json/.test(swSrc) && /\.\/icons\/icon-192\.png/.test(swSrc), "SW 未预缓存 manifest 与图标");
assert.ok(/\(web \/ "icons"\)\.rglob/.test(buildSrc) && /OUT \/ "icons"/.test(buildSrc),
  "构建脚本未复制 / 哈希图标目录");
for (const icon of ["icon-192.png", "icon-512.png", "icon-maskable-512.png",
                    "apple-touch-icon.png", "favicon-32.png"]) {
  assert.ok(fs.existsSync(path.join(__dirname, "../web/icons", icon)), "缺少图标文件：" + icon);
  checksIcon(icon);
}
// 真题精讲必须进入构建与离线缓存，否则页面上线后白屏。
assert.ok(htmlSrc.includes('src="exams.js"') && htmlSrc.includes('data-view="exams"'),
  "页面未加载真题视图");
assert.ok(/\.\/exams\.js/.test(swSrc), "SW 未预缓存 exams.js");
assert.ok(/"exams\.js"/.test(buildSrc), "构建脚本未纳入 exams.js");
// 讲义原理层必须随页面一起缓存和构建，否则离线或换页后解释会消失。
assert.ok(htmlSrc.includes('src="why.js"'), "页面未加载讲义原理数据");
assert.ok(/\.\/why\.js/.test(swSrc), "SW 未预缓存 why.js");
assert.ok(/"why\.js"|why\.js/.test(buildSrc), "构建脚本未纳入 why.js");
assert.ok(/\.note-why/.test(htmlSrc), "页面缺少原理说明样式");
// 原理层的动态图同样要进页面、SW 与构建；少一处就会出现「有解释没图」。
for (const f of ["why-figures.js", "why-desmos.js", "highlights.js"]) {
  assert.ok(htmlSrc.includes('src="' + f + '"'), "页面未加载 " + f);
  assert.ok(new RegExp("\\./" + f.replace(/\./g, "\\.")).test(swSrc), "SW 未预缓存 " + f);
  assert.ok(buildSrc.includes('"' + f + '"'), "构建脚本未纳入 " + f);
}
assert.ok(/\.why-desmos-host/.test(htmlSrc), "页面缺少动态图样式");
assert.ok(/\.hl-banner/.test(htmlSrc) && /id="notesHlFilter"/.test(htmlSrc), "页面缺少考点高光样式或筛选按钮");
passed += 10;
// 选择题交互不能只在浏览器里「看起来能用」：切页、答题状态、进度都要有回归锁。
assert.ok(htmlSrc.includes('data-kind="mcq"') && htmlSrc.includes('id="mcqProgress"'),
  "页面缺少 FRQ / MCQ 切换或进度条");
assert.ok(/function renderMcqPage/.test(appSrc) && /exam\.mcqAnswers/.test(appSrc),
  "app.js 未接入选择题答题状态");
passed += 2;

// 光检查源码列表不够：真跑一次干净构建，确认高光脚本被写出且版本化 URL 同时进页面和 SW。
const root = path.resolve(__dirname, "..");
const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "bc-preview-check-"));
try {
  cp.execFileSync(process.env.PYTHON || "python3", [path.join(root, "tools", "build_preview.py")], {
    cwd: root,
    env: Object.assign({}, process.env, { BC_PREVIEW_OUT: outDir }),
    stdio: "pipe",
  });
  const builtHtml = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
  const builtSw = fs.readFileSync(path.join(outDir, "sw.js"), "utf8");
  const versioned = builtHtml.match(/src="highlights\.js\?v=([a-f0-9]{8})"/);
  assert.ok(versioned, "构建后的页面缺少带版本号的 highlights.js 引用");
  const v = versioned[1];
  assert.ok(fs.statSync(path.join(outDir, "highlights.js")).size > 0, "构建未写出 highlights.js");
  assert.ok(builtSw.includes('"./highlights.js?v=' + v + '"'), "生成的 SW 未预缓存版本化 highlights.js");
  assert.ok(builtSw.includes('const CACHE = "bc-static-' + v + '"'), "SW 缓存名与页面版本号不一致");
  passed += 4;
} finally {
  fs.rmSync(outDir, { recursive: true, force: true });
}

function checksIcon(name) {
  const buf = fs.readFileSync(path.join(__dirname, "../web/icons", name));
  assert.ok(buf.length > 200 && buf.subarray(1, 4).toString() === "PNG", "图标不是有效 PNG：" + name);
}

console.log("calc-engine: " + passed + " checks passed");
