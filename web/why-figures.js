"use strict";
/* 讲义「原理」层的 Desmos 动态图。
 *
 * 组织方式参考 LA-Helper：按讲义 id 提供 { expressions, viewport, caption }，
 * 每条 expressions 是一组 Desmos setExpression 参数。滑块写成 slider:{min,max,step}，
 * 由 why-desmos.js 在挂载时转成 sliderBounds。caption 按语言取，不写进两版 notes.js。
 *
 * Desmos 语法坑（LA-Helper 已踩过）：
 *  - 变量名只能是单个字母；x1 / t0 会被拆成多个变量而报错，统一用 a,b,c,h,k,n,t。
 *  - 裸 polygon(...) 不画；只有 \operatorname{polygon}(...) 可靠（线段 / 填充多边形）。
 *  - r=... 会被当极坐标方程；画普通函数别用 r 当函数名。
 *  - squareUnits 只给讲角度 / 垂直 / 等比例的图；函数图像故意让 Desmos 拉伸铺满。
 */
window.BC_WHY_FIGURES = (function () {
  function dx(latex, extra) { return Object.assign({ latex: latex }, extra || {}); }
  function seg(x1, y1, x2, y2) {
    return "\\operatorname{polygon}((" + x1 + "," + y1 + "),(" + x2 + "," + y2 + "))";
  }
  function poly(pts) { return "\\operatorname{polygon}(" + pts + ")"; }
  // 斜率场：Desmos 的「列表 + 限制域」写法不画线段（实测 getState 无报错但画面空白），
  // 所以像 LA-Helper 一样显式生成 5×5 条 \operatorname{polygon} 短线段，保证可见。
  function slopeField() {
    var out = [];
    for (var xi = -2; xi <= 2; xi++) {
      for (var yi = -2; yi <= 2; yi++) {
        var m = xi - yi;
        var norm = Math.sqrt(1 + m * m);
        var sx = 0.22 / norm, sy = m * 0.22 / norm;
        out.push(dx(seg((xi - sx).toFixed(3), (yi - sy).toFixed(3),
                        (xi + sx).toFixed(3), (yi + sy).toFixed(3)),
                    { color: GREY, lineWidth: 1.5, lineOpacity: 0.7 }));
      }
    }
    return out;
  }
  var BLUE = "#2d70b3", GREEN = "#388c46", RED = "#c74440";
  var PINK = "#d6336c", GREY = "#9aa4ae", ORANGE = "#e69500";
  var figs = {};

  /* ---------------- Unit 1 · 极限与连续 ---------------- */
  figs["limit-instant"] = {
    viewport: { xmin: -1, xmax: 4, ymin: -1, ymax: 8 },
    expressions: [
      dx("a=1"), dx("h=2", { id: "h", slider: { min: 0.1, max: 3, step: 0.1 } }),
      dx("f(x)=x^2-2x+3", { color: BLUE, lineWidth: 3 }),
      dx("(a,f(a))", { color: RED, pointSize: 8 }),
      dx("(a+h,f(a+h))", { color: RED, pointSize: 8 }),
      dx("y=f(a)+\\frac{f(a+h)-f(a)}{h}(x-a)", { color: RED, lineStyle: "DASHED" }),
      dx("y=f(a)+f'(a)(x-a)", { color: PINK, lineWidth: 3 })
    ],
    caption: {
      zh: "拖 h → 0：红色割线绕固定点转过去，越来越贴粉色切线。0/0 不能直接代，要看 h 不为 0 时的趋势。",
      en: "Drag h toward 0: the red secant pivots around the fixed point and settles onto the pink tangent. You cannot plug in h = 0; watch the trend instead."
    }
  };

  figs["limit-def"] = {
    viewport: { xmin: -4, xmax: 4, ymin: -3, ymax: 5 },
    expressions: [
      dx("c=0", { id: "c", slider: { min: -2, max: 4, step: 0.5 } }),
      dx("y=\\frac{x^2-1}{x-1}\\{x\\ne1\\}", { color: BLUE, lineWidth: 3 }),
      dx("(1,2)", { color: BLUE, pointStyle: "open", pointSize: 10 }),
      dx("(1,c)", { color: RED, pointSize: 10 }),
      dx("y=2", { color: GREY, lineStyle: "DASHED" })
    ],
    caption: {
      zh: "x 从两侧靠近 1，曲线都升到空心点的高度 2。拖红点改 f(1)，极限始终是 2 —— 极限不看那一点的值。",
      en: "From both sides the curve rises to height 2 at the open circle. Drag the red point to change f(1); the limit stays 2 because a limit ignores the value at the point."
    }
  };

  figs["squeeze"] = {
    viewport: { xmin: -1, xmax: 1, ymin: -1, ymax: 1 },
    squareUnits: true,
    expressions: [
      dx("a=0.5", { id: "a", slider: { min: 0.05, max: 1, step: 0.05 } }),
      dx("y=\\left|x\\right|", { color: GREEN }),
      dx("y=-\\left|x\\right|", { color: GREEN }),
      dx("y=x\\sin(\\frac{1}{x})\\{x\\ne0\\}", { color: BLUE, lineWidth: 3 }),
      dx("(a,a\\sin(\\frac{1}{a}))", { color: PINK, pointSize: 8 }),
      dx(seg("a", "\\left|a\\right|", "a", "-\\left|a\\right|"), { color: GREY, lineStyle: "DASHED" })
    ],
    caption: {
      zh: "振荡曲线被上下两条绿色边界夹住。拖 a → 0，上下界都收紧到 0，中间再怎么抖也只能趋向 0。",
      en: "The oscillating curve is trapped between the two green boundaries. Drag a toward 0: both bounds tighten to zero, so the middle is forced to zero however wildly it wiggles."
    }
  };

  figs["continuity-at-point"] = {
    viewport: { xmin: -2, xmax: 6, ymin: -2, ymax: 8 },
    expressions: [
      dx("c=4", { id: "c", slider: { min: 0, max: 8, step: 0.5 } }),
      dx("y=\\frac{x^2-4}{x-2}\\{x\\ne2\\}", { color: BLUE, lineWidth: 3 }),
      dx("(2,4)", { color: BLUE, pointStyle: "open", pointSize: 10 }),
      dx("(2,c)", { color: RED, pointSize: 10 }),
      dx("y=4", { color: GREY, lineStyle: "DASHED" })
    ],
    caption: {
      zh: "连续要三件事同时成立：极限存在、f(2) 有定义、两者相等。只有把红点拖到 c = 4 时曲线才真正接上。",
      en: "Continuity needs three things at once: the limit exists, f(2) is defined, and they agree. Only when you drag the red point to c = 4 does the curve actually connect."
    }
  };

  figs["types-of-discontinuity"] = {
    viewport: { xmin: -4, xmax: 4, ymin: -3, ymax: 3 },
    expressions: [
      dx("m=1", { id: "m", slider: { min: 1, max: 3, step: 1 } }),
      dx("y=\\frac{x^2-1}{x-1}\\{m=1\\}", { color: BLUE, lineWidth: 3 }),
      dx("(1,2)", { color: BLUE, pointStyle: "open", pointSize: 9 }),
      dx("y=\\frac{\\left|x\\right|}{x}\\{m=2\\}", { color: GREEN, lineWidth: 3 }),
      dx("y=\\frac{1}{x-3}\\{m=3\\}", { color: RED, lineWidth: 3 })
    ],
    caption: {
      zh: "切换 m = 1 / 2 / 3：可去（一个洞）、跳跃（左右高度不同）、无穷（竖直渐近线）。判断顺序：极限在吗？左右相等吗？有限吗？",
      en: "Switch m = 1 / 2 / 3: removable (a hole), jump (different one-sided heights), infinite (vertical asymptote). Ask in order: does the limit exist, do the sides agree, is it finite?"
    }
  };

  figs["infinite-limits"] = {
    viewport: { xmin: -5, xmax: 5, ymin: -4, ymax: 4 },
    expressions: [
      dx("a=1", { id: "a", slider: { min: -3, max: 3, step: 0.5 } }),
      dx("y=\\frac{1}{x-a}\\{x\\ne a\\}", { color: BLUE, lineWidth: 3 }),
      dx("x=a", { color: PINK, lineStyle: "DASHED" })
    ],
    caption: {
      zh: "分母趋 0、分子不趋 0 时，x = a 成为竖直渐近线。拖 a 看渐近线移动，并分别检查左右：一侧 +∞、另一侧可能是 −∞。",
      en: "When the denominator tends to zero but the numerator does not, x = a becomes a vertical asymptote. Drag a and check each side separately: one may go to +∞ while the other goes to −∞."
    }
  };

  figs["limits-at-infinity"] = {
    viewport: { xmin: -10, xmax: 10, ymin: 0, ymax: 6 },
    expressions: [
      dx("t=2", { id: "t", slider: { min: -9, max: 9, step: 0.5 } }),
      dx("f(x)=\\frac{3x^2+2x-1}{x^2-x+2}", { color: BLUE, lineWidth: 3 }),
      dx("y=3", { color: GREEN, lineStyle: "DASHED" }),
      dx("(t,f(t))", { color: PINK, pointSize: 8 })
    ],
    caption: {
      zh: "把 t 拖到很远：低次项和常数被淹没，曲线贴向水平线 y = 3。谁增长最快，谁决定无穷远处的结局。",
      en: "Drag t far out: lower-order terms and constants fade away and the curve hugs y = 3. The fastest-growing term decides the behavior at infinity."
    }
  };

  figs["intermediate-value-theorem"] = {
    viewport: { xmin: -2.8, xmax: 2.8, ymin: -4, ymax: 4 },
    expressions: [
      dx("k=0", { id: "k", slider: { min: -2.5, max: 2.5, step: 0.1 } }),
      dx("f(x)=x^3-3x", { color: BLUE, lineWidth: 3 }),
      dx("y=k", { color: PINK, lineStyle: "DASHED" }),
      dx("(-2,f(-2))", { color: GREEN, pointSize: 9 }),
      dx("(2,f(2))", { color: GREEN, pointSize: 9 })
    ],
    caption: {
      zh: "连续曲线从 f(−2) = −2 走到 f(2) = 2，不能瞬移。拖水平线 y = k，只要 k 落在两个端点高度之间，就一定会撞上曲线。",
      en: "A continuous curve going from f(−2) = −2 to f(2) = 2 cannot teleport. Drag the horizontal line y = k: whenever k lies between the endpoint heights, it must cross the curve."
    }
  };

  /* ---------------- Unit 2 · 导数 ---------------- */
  figs["deriv-def"] = {
    viewport: { xmin: -3, xmax: 4, ymin: -2, ymax: 2 },
    expressions: [
      dx("a=1", { id: "a", slider: { min: -2, max: 2, step: 0.25 } }),
      dx("h=1", { id: "h", slider: { min: 0.15, max: 2.5, step: 0.05 } }),
      dx("f(x)=\\sin(x)", { color: BLUE, lineWidth: 3 }),
      dx("(a,f(a))", { color: RED, pointSize: 8 }),
      dx("(a+h,f(a+h))", { color: RED, pointSize: 8 }),
      dx("y=f(a)+\\frac{f(a+h)-f(a)}{h}(x-a)", { color: RED, lineStyle: "DASHED" }),
      dx("y=f(a)+f'(a)(x-a)", { color: PINK, lineWidth: 3 })
    ],
    caption: {
      zh: "红色差商就是割线斜率；h 缩到 0 时割线转成粉色切线。导数不是把 h 代成 0，而是差商的极限。",
      en: "The red difference quotient is a secant slope; as h shrinks to 0 the secant becomes the pink tangent. A derivative is the limit of quotients, not h plugged in as zero."
    }
  };

  figs["estimate-deriv"] = {
    viewport: { xmin: -1, xmax: 4, ymin: -4, ymax: 8 },
    expressions: [
      dx("a=1"), dx("h=1.5", { id: "h", slider: { min: 0.2, max: 2, step: 0.1 } }),
      dx("f(x)=x^3-2x", { color: BLUE, lineWidth: 3 }),
      dx("(a-h,f(a-h))", { color: GREEN, pointSize: 8 }),
      dx("(a+h,f(a+h))", { color: GREEN, pointSize: 8 }),
      dx("y=f(a)+\\frac{f(a+h)-f(a-h)}{2h}(x-a)", { color: GREEN, lineWidth: 3 }),
      dx("y=f(a)+\\frac{f(a+h)-f(a)}{h}(x-a)", { color: RED, lineStyle: "DASHED" }),
      dx("y=f(a)+f'(a)(x-a)", { color: GREY, lineStyle: "DASHED" })
    ],
    caption: {
      zh: "绿色中心差商同时用左右两点，红色单侧差商只用右边。拖 h：绿色通常更贴灰色真切线，因为两侧的误差部分抵消了。",
      en: "The green centered quotient uses both sides; the red one-sided quotient uses only the right. Drag h: green usually hugs the grey true tangent better because errors from the two sides partly cancel."
    }
  };

  figs["inverse-deriv"] = {
    viewport: { xmin: -3, xmax: 3, ymin: -3, ymax: 3 },
    squareUnits: true,
    expressions: [
      dx("a=0", { id: "a", slider: { min: -1.5, max: 1.5, step: 0.1 } }),
      dx("y=e^x", { color: BLUE, lineWidth: 3 }),
      dx("y=x", { color: GREY, lineStyle: "DASHED" }),
      dx("(a,e^a)", { color: BLUE, pointSize: 9 }),
      dx("(e^a,a)", { color: GREEN, pointSize: 9 }),
      dx("y=e^a+e^a(x-a)", { color: BLUE, lineStyle: "DASHED" }),
      dx("y=a+\\frac{1}{e^a}(x-e^a)", { color: GREEN, lineStyle: "DASHED" })
    ],
    caption: {
      zh: "绿色点是蓝色点关于 y = x 的镜像。拖 a：两条切线的斜率始终互为倒数 —— 反函数交换坐标，斜率就取倒数。",
      en: "The green point mirrors the blue one across y = x. Drag a: the two tangent slopes stay reciprocals. An inverse swaps coordinates, so it inverts slopes."
    }
  };

  figs["higher-deriv"] = {
    viewport: { xmin: -1, xmax: 4, ymin: -2, ymax: 6 },
    expressions: [
      dx("k=1", { id: "k", slider: { min: 0, max: 3.5, step: 0.1 } }),
      dx("s(t)=\\frac{1}{3}t^3-t^2+2t", { color: BLUE, lineWidth: 3 }),
      dx("v(t)=s'(t)", { color: GREEN }),
      dx("a(t)=v'(t)", { color: PINK }),
      dx("(k,s(k))", { color: BLUE, pointSize: 9 }),
      dx("(k,v(k))", { color: GREEN, pointSize: 9 }),
      dx("(k,a(k))", { color: PINK, pointSize: 9 })
    ],
    caption: {
      zh: "同一时刻 k 的三个点：位置（蓝）、速度（绿）、加速度（粉）。拖 k 看一阶是升降、二阶是弯曲；速度变号时位置才掉头。",
      en: "At the same instant k: position (blue), velocity (green), acceleration (pink). Drag k: the first derivative gives rise or fall, the second gives bending. Position turns around only when velocity changes sign."
    }
  };

  figs["linearization"] = {
    viewport: { xmin: -2, xmax: 5, ymin: -3, ymax: 3 },
    expressions: [
      dx("a=1", { id: "a", slider: { min: -1.5, max: 3.5, step: 0.1 } }),
      dx("f(x)=\\ln(x+2)", { color: BLUE, lineWidth: 3 }),
      dx("y=f(a)+f'(a)(x-a)", { color: PINK, lineWidth: 3 }),
      dx("(a,f(a))", { color: PINK, pointSize: 9 })
    ],
    caption: {
      zh: "拖动切点 a：粉色切线只在附近替换蓝色曲线。离 a 越远越不准；曲线弯得越快（|f″| 大），误差涨得越快。",
      en: "Drag the tangency point a: the pink line replaces the blue curve only nearby. The error grows as you move away from a, and grows faster where the curve bends more (large |f''|)."
    }
  };

  /* ---------------- Unit 3 · 导数应用 ---------------- */
  figs["mvt"] = {
    viewport: { xmin: -0.8, xmax: 3.8, ymin: -1, ymax: 8 },
    expressions: [
      dx("c=1", { id: "c", slider: { min: 0.1, max: 2.9, step: 0.05 } }),
      dx("f(x)=x^3-3x^2+2x+1", { color: BLUE, lineWidth: 3 }),
      dx("(0,f(0))", { color: GREEN, pointSize: 9 }),
      dx("(3,f(3))", { color: GREEN, pointSize: 9 }),
      dx("y=\\frac{f(3)-f(0)}{3}x+f(0)", { color: GREEN, lineStyle: "DASHED" }),
      dx("y=f'(c)(x-c)+f(c)", { color: PINK, lineWidth: 3 }),
      dx("(c,f(c))", { color: PINK, pointSize: 9 })
    ],
    caption: {
      zh: "绿色是 [0, 3] 上的割线（斜率 2）。拖 c：当 c = 2 时粉色切线恰好与它平行 —— 整段的平均变化率，真的在某个瞬间出现了。",
      en: "Green is the secant on [0, 3] (slope 2). Drag c: at c = 2 the pink tangent becomes parallel. The average rate over the whole interval is actually attained at one instant."
    }
  };

  figs["evt-critical"] = {
    viewport: { xmin: -2.8, xmax: 2.8, ymin: -3, ymax: 6 },
    expressions: [
      dx("k=-2.5", { id: "k", slider: { min: -2.5, max: 2.5, step: 0.05 } }),
      dx("f(x)=x^4-4x^2+2", { color: BLUE, lineWidth: 3 }),
      dx("y=f'(x)", { color: GREY, lineStyle: "DASHED" }),
      dx("(-2,f(-2))", { color: GREEN, pointSize: 9 }),
      dx("(2,f(2))", { color: GREEN, pointSize: 9 }),
      dx("(-\\sqrt{2},f(-\\sqrt{2}))", { color: PINK, pointSize: 9 }),
      dx("(0,f(0))", { color: PINK, pointSize: 9 }),
      dx("(\\sqrt{2},f(\\sqrt{2}))", { color: PINK, pointSize: 9 }),
      dx("(k,f(k))", { color: ORANGE, pointSize: 10 })
    ],
    caption: {
      zh: "拖橙色点扫过 [−2, 2]：绝对值最值只可能落在端点（绿）或导数为 0 的内部点（粉）。比较这些候选点的函数值，不用把区间每一点都看一遍。",
      en: "Drag the orange point across [−2, 2]: an absolute extremum can only be an endpoint (green) or an interior critical point (pink). Compare those candidates; you never need to inspect every point."
    }
  };

  figs["first-deriv"] = {
    viewport: { xmin: -3, xmax: 3, ymin: -5, ymax: 6 },
    expressions: [
      dx("a=-2", { id: "a", slider: { min: -2.5, max: 2.5, step: 0.1 } }),
      dx("f(x)=x^3-3x", { color: BLUE, lineWidth: 3 }),
      dx("y=f'(x)", { color: GREEN }),
      dx("(a,f(a))", { color: BLUE, pointSize: 9 }),
      dx("(a,f'(a))", { color: GREEN, pointSize: 9 })
    ],
    caption: {
      zh: "拖 a：绿色 f′ 在横轴上方时蓝色 f 上升，在下方时 f 下降。只有 f′ 真正变号的地方才是极值；只是碰到 0 不算。",
      en: "Drag a: where green f' is above the axis, blue f rises; below it, f falls. An extremum needs an actual sign change, not merely a zero of f'."
    }
  };

  figs["concavity-inflexion"] = {
    viewport: { xmin: -3, xmax: 3, ymin: -6, ymax: 6 },
    expressions: [
      dx("k=-2", { id: "k", slider: { min: -2.5, max: 2.5, step: 0.1 } }),
      dx("f(x)=x^3-3x", { color: BLUE, lineWidth: 3 }),
      dx("y=f''(x)", { color: PINK }),
      dx("y=f'(k)(x-k)+f(k)", { color: GREEN, lineStyle: "DASHED" }),
      dx("(k,f(k))", { color: GREEN, pointSize: 9 }),
      dx("(k,f''(k))", { color: PINK, pointSize: 9 })
    ],
    caption: {
      zh: "粉色是 f″，也就是斜率的变化速度。k < 0 时 f″ < 0、切线压在曲线上方（凹向下）；k > 0 时反过来。x = 0 处 f″ 变号，就是拐点。",
      en: "Pink is f'', the rate at which slopes change. For k < 0 it is negative and the tangent sits above the curve (concave down); for k > 0 the roles reverse. f'' changes sign at x = 0, the inflection point."
    }
  };

  figs["graph-connection"] = {
    viewport: { xmin: -4, xmax: 4, ymin: -2, ymax: 2 },
    expressions: [
      dx("k=1", { id: "k", slider: { min: -4, max: 4, step: 0.1 } }),
      dx("f(x)=\\sin(x)", { color: BLUE, lineWidth: 3 }),
      dx("y=f'(x)", { color: GREEN }),
      dx("y=f''(x)", { color: PINK }),
      dx("(k,f(k))", { color: BLUE, pointSize: 8 }),
      dx("(k,f'(k))", { color: GREEN, pointSize: 8 }),
      dx("(k,f''(k))", { color: PINK, pointSize: 8 })
    ],
    caption: {
      zh: "同一个 k 处读三个高度：蓝 f、绿 f′、粉 f″。f 的峰对应 f′ 过零；f′ 的峰又对应 f″ 过零。从最高阶往下读，形状就还原出来了。",
      en: "At the same k, read three heights: blue f, green f', pink f''. A peak of f matches a zero of f'; a peak of f' matches a zero of f''. Read from the highest derivative down to reconstruct the shape."
    }
  };

  figs["optimization"] = {
    viewport: { xmin: -1, xmax: 11, ymin: -5, ymax: 30 },
    expressions: [
      dx("k=3", { id: "k", slider: { min: 0, max: 10, step: 0.1 } }),
      dx("A(x)=x(10-x)", { color: BLUE, lineWidth: 3 }),
      dx("y=25", { color: GREEN, lineStyle: "DASHED" }),
      dx("(k,A(k))", { color: PINK, pointSize: 9 }),
      dx("(5,25)", { color: GREEN, pointSize: 9 })
    ],
    caption: {
      zh: "周长固定 20 的矩形：一边 k，另一边 10 − k，面积 A(k) = k(10 − k)。拖 k，顶点在 k = 5 给出最大值 25。约束先消元，再比较候选点。",
      en: "A rectangle with perimeter 20 has sides k and 10 − k, so A(k) = k(10 − k). Drag k: the vertex at k = 5 gives the maximum 25. Eliminate with the constraint, then check candidates."
    }
  };

  /* ---------------- Unit 5/6 · 积分 ---------------- */
  figs["int-def"] = {
    viewport: { xmin: -4, xmax: 5, ymin: -1, ymax: 4 },
    expressions: [
      dx("a=-1", { id: "a", slider: { min: -3, max: 0, step: 0.25 } }),
      dx("b=2", { id: "b", slider: { min: 1, max: 4, step: 0.25 } }),
      dx("k=0", { id: "k", slider: { min: -3, max: 4, step: 0.1 } }),
      dx("f(x)=\\frac{x}{4}+1.5", { color: BLUE, lineWidth: 3 }),
      dx("x=a", { color: GREEN, lineStyle: "DASHED" }),
      dx("x=b", { color: GREEN, lineStyle: "DASHED" }),
      dx(seg("k", "0", "k", "f(k)"), { color: PINK, lineWidth: 4 }),
      dx("(k,f(k))", { color: PINK, pointSize: 8 })
    ],
    caption: {
      zh: "区间 [a, b] 内拖 k：粉色细条是「高 f(k) × 宽 dx」的一个微元。定积分就是把这些细条无限切细后加起来。",
      en: "Drag k inside [a, b]: the pink strip is one element of height f(k) and width dx. A definite integral sums such strips after slicing them infinitely thin."
    }
  };

  figs["ftc"] = {
    viewport: { xmin: -0.5, xmax: 4.5, ymin: -0.5, ymax: 5 },
    expressions: [
      dx("k=3", { id: "k", slider: { min: 0, max: 4, step: 0.05 } }),
      dx("f(x)=\\frac{x}{2}", { color: GREEN, lineWidth: 3 }),
      dx("A(x)=\\int_{0}^{x}f(t)dt", { color: BLUE, lineWidth: 3 }),
      dx(seg("k", "0", "k", "f(k)"), { color: PINK, lineWidth: 4 }),
      dx("(k,f(k))", { color: GREEN, pointSize: 9 }),
      dx("(k,A(k))", { color: BLUE, pointSize: 9 }),
      dx("y=A(k)+f(k)(x-k)", { color: BLUE, lineStyle: "DASHED" })
    ],
    caption: {
      zh: "蓝色 A 是累积面积，绿色 f 是被积函数。拖 k：蓝色曲线在 k 处的切线（虚线）斜率，正好等于绿色细条的高度 f(k) —— 这就是 A′ = f，也是面积能由端点差算出的原因。",
      en: "Blue A accumulates area; green f is the integrand. Drag k: the slope of A's tangent at k equals exactly the height f(k) of the green strip. That is A' = f, and why area can be computed from an endpoint difference."
    }
  };

  figs["accumulation"] = {
    viewport: { xmin: -0.5, xmax: 7, ymin: -3, ymax: 5 },
    expressions: [
      dx("k=2", { id: "k", slider: { min: 0, max: 6.28, step: 0.05 } }),
      dx("f(t)=\\frac{1}{2}+\\sin(t)", { color: GREEN, lineWidth: 3 }),
      dx("A(x)=\\int_{0}^{x}f(t)dt", { color: BLUE, lineWidth: 3 }),
      dx(seg("k", "0", "k", "f(k)"), { color: PINK, lineWidth: 4 }),
      dx("(k,f(k))", { color: GREEN, pointSize: 8 }),
      dx("(k,A(k))", { color: BLUE, pointSize: 8 })
    ],
    caption: {
      zh: "把 f 想成流入速度：绿色在横轴上方时总量增加，落到下方时总量减少。拖 k 看蓝色累计量 A 的升降 —— A′(k) = f(k) 说的是瞬时增长快慢。",
      en: "Think of f as an inflow rate: when green is above the axis the total grows, and when it dips below the total shrinks. Drag k and watch the blue total A: A'(k) = f(k) gives its instant growth rate."
    }
  };

  figs["riemann"] = {
    viewport: { xmin: -0.5, xmax: 4.5, ymin: 0, ymax: 3 },
    expressions: [
      dx("n=4", { id: "n", slider: { min: 1, max: 12, step: 1 } }),
      dx("f(x)=\\frac{x}{4}+1", { color: BLUE, lineWidth: 3 }),
      dx("y=f(\\operatorname{floor}(nx)/n)\\{0\\le x\\le4\\}", { color: PINK, lineWidth: 3 })
    ],
    caption: {
      zh: "粉色阶梯是左端点矩形：拖 n 增加条数，阶梯越来越贴蓝色曲线，矩形面积和就趋近真实积分。切窄条 → 求和 → 取极限。",
      en: "The pink staircase uses left-endpoint rectangles. Drag n to add strips: the steps hug the blue curve and the rectangle sum approaches the true integral. Slice, sum, then take a limit."
    }
  };

  figs["intprops"] = {
    viewport: { xmin: -3, xmax: 3, ymin: -3, ymax: 8 },
    expressions: [
      dx("k=1.5", { id: "k", slider: { min: 0.2, max: 2.8, step: 0.1 } }),
      dx("f(x)=x^3-x", { color: BLUE, lineWidth: 3 }),
      dx("g(x)=x^2-1", { color: GREEN, lineWidth: 3 }),
      dx("(k,f(k))", { color: BLUE, pointSize: 8 }),
      dx("(-k,f(-k))", { color: BLUE, pointSize: 8 }),
      dx("(k,g(k))", { color: GREEN, pointSize: 8 }),
      dx("(-k,g(-k))", { color: GREEN, pointSize: 8 })
    ],
    caption: {
      zh: "拖 k 看对称点：奇函数 f(−k) = −f(k)，左右面积正负抵消；偶函数 g(−k) = g(k)，左右面积完全相同，对称区间上直接翻倍。",
      en: "Drag k to compare symmetric points: for odd f, f(−k) = −f(k) and the two areas cancel; for even g, g(−k) = g(k) and the areas match, so symmetric integrals double."
    }
  };

  figs["var-bounds"] = {
    viewport: { xmin: -3, xmax: 3, ymin: -3, ymax: 3 },
    squareUnits: true,
    expressions: [
      dx("k=1", { id: "k", slider: { min: -2.5, max: 2.5, step: 0.1 } }),
      dx("g(x)=\\int_{1}^{x^2}\\sin(t)dt", { color: BLUE, lineWidth: 3 }),
      dx("h(x)=2x\\sin(x^2)", { color: GREEN, lineWidth: 3 }),
      dx("(k,g(k))", { color: BLUE, pointSize: 9 }),
      dx("(k,h(k))", { color: GREEN, pointSize: 9 })
    ],
    caption: {
      zh: "上限从 x 变成 x² 后，拖 k：蓝色 g 的切线斜率不再是 sin(k²)，而是绿色 2k·sin(k²) —— 上限代入后还要乘上限自己的导数。",
      en: "With the upper limit x², drag k: the slope of blue g is no longer sin(k²) but the green 2k·sin(k²). Evaluate at the upper limit and multiply by its derivative."
    }
  };

  figs["area-volume"] = {
    viewport: { xmin: -0.5, xmax: 5, ymin: -0.5, ymax: 3 },
    expressions: [
      dx("k=1", { id: "k", slider: { min: 0, max: 4, step: 0.1 } }),
      dx("w=0.5", { id: "w", slider: { min: 0.1, max: 1, step: 0.05 } }),
      dx("f(x)=\\sqrt{x}", { color: BLUE, lineWidth: 3 }),
      dx(poly("(k,0),(k+w,0),(k+w,f(k+w)),(k,f(k))"), { color: PINK, fillOpacity: 0.35 }),
      dx("(k,f(k))", { color: PINK, pointSize: 8 })
    ],
    caption: {
      zh: "粉色是一片切片：高约 f(k)，宽 dx。拖 k 选位置、拖 w 看片宽的影响。面积就是 Σ 高 × 宽；体积则把「高」换成截面积。",
      en: "The pink patch is one slice: height about f(k) and width dx. Drag k to move it and w to see the width effect. Area is a sum of height times width; volume replaces height by cross-sectional area."
    }
  };

  figs["improper"] = {
    viewport: { xmin: 0, xmax: 10, ymin: 0, ymax: 1.5 },
    expressions: [
      dx("t=4", { id: "t", slider: { min: 2, max: 20, step: 0.5 } }),
      dx("y=\\frac{1}{x^2}\\{x\\ge1\\}", { color: BLUE, lineWidth: 3 }),
      dx("y=1", { color: GREEN, lineStyle: "DASHED" }),
      dx(seg("t", "0", "t", "\\frac{1}{t^2}"), { color: PINK, lineWidth: 4 }),
      dx("(t,\\frac{1}{t^2})", { color: PINK, pointSize: 8 })
    ],
    caption: {
      zh: "先把上限停在有限的 t，算完再让 t → ∞。拖 t：粉色边界右移、曲线下的面积追向 1 却不再长大，所以 ∫₁^∞ 1/x² dx 收敛。",
      en: "Stop at a finite t, integrate, then let t → ∞. Drag t: the pink boundary moves right and the area approaches 1 without growing further, so the integral converges."
    }
  };

  figs["param-polar"] = {
    viewport: { xmin: -2.5, xmax: 2.5, ymin: -2.5, ymax: 2.5 },
    squareUnits: true,
    options: { degreeMode: false },
    expressions: [
      dx("t=0", { id: "t", slider: { min: 0, max: 6.28, step: 0.02 } }),
      dx("r=2\\sin(3\\theta)", { color: BLUE, lineWidth: 3 }),
      dx("(2\\sin(3t)\\cos(t),2\\sin(3t)\\sin(t))", { color: PINK, pointSize: 9 }),
      dx(seg("0", "0", "2\\sin(3t)\\cos(t)", "2\\sin(3t)\\sin(t)"), { color: GREY, lineStyle: "DASHED" })
    ],
    caption: {
      zh: "拖 t 让粉色点沿玫瑰线走：极坐标把点写成 (r cosθ, r sinθ)，面积微元也换成 ½r² dθ 的小扇形。换的是写法，累加的思想没变。",
      en: "Drag t to move the pink point along the rose curve: polar form writes a point as (r cosθ, r sinθ) and replaces the area element by a thin sector ½r² dθ. The notation changes; accumulation does not."
    }
  };

  figs["average-accum"] = {
    viewport: { xmin: -0.5, xmax: 3.7, ymin: 0, ymax: 4 },
    expressions: [
      dx("k=1", { id: "k", slider: { min: 0, max: 3.14, step: 0.05 } }),
      dx("f(x)=\\sin(x)+2", { color: BLUE, lineWidth: 3 }),
      dx("y=2+\\frac{2}{\\pi}", { color: PINK, lineStyle: "DASHED" }),
      dx(seg("k", "0", "k", "f(k)"), { color: GREY, lineWidth: 3 }),
      dx("(k,f(k))", { color: BLUE, pointSize: 8 })
    ],
    caption: {
      zh: "粉色水平线是平均值 f̄ = (1/(b−a))∫ₐᵇ f：它把起伏削平成同一高度，矩形面积仍等于曲线下面积。先积总量，再除以区间长度。",
      en: "The pink level is the average value: it flattens the wiggles to one height while keeping the rectangle's area equal to the area under the curve. Integrate the total first, then divide by the interval length."
    }
  };

  /* ---------------- Unit 6/7 · 微分方程 ---------------- */
  figs["slope-euler"] = {
    viewport: { xmin: -3, xmax: 3, ymin: -3, ymax: 3 },
    squareUnits: true,
    expressions: [
      dx("C=2", { id: "C", slider: { min: -3, max: 3, step: 0.25 } })
    ].concat(slopeField()).concat([
      dx("y=x-1+Ce^{-x}", { color: PINK, lineWidth: 3 }),
      dx("(0,-1+C)", { color: BLUE, pointSize: 9 })
    ]),
    caption: {
      zh: "灰色短线是斜率场：每一点的斜率 = x − y，指出解的走向。欧拉法就从蓝点出发，沿当前斜率走一小步再重复；拖 C 换一条解曲线。",
      en: "Grey segments form the slope field: at each point the slope is x − y, showing where a solution heads. Euler's method starts at the blue point, steps along the current slope, and repeats. Drag C to pick another solution."
    }
  };

  figs["exp-model"] = {
    viewport: { xmin: -4, xmax: 4, ymin: -1, ymax: 8 },
    expressions: [
      dx("C=1", { id: "C", slider: { min: 0.2, max: 4, step: 0.1 } }),
      dx("k=0.5", { id: "k", slider: { min: -2, max: 2, step: 0.1 } }),
      dx("y=Ce^{kx}", { color: BLUE, lineWidth: 3 }),
      dx("(0,C)", { color: PINK, pointSize: 9 })
    ],
    caption: {
      zh: "y′ = ky 说的是「变化速度与当前数量成正比」。拖 k：k > 0 越滚越快，k < 0 越衰越慢；拖 C 只改起点，不改形状。比例常数 k 进了指数。",
      en: "y' = ky says the rate is proportional to the amount present. Drag k: positive k accelerates growth, negative k slows the decay. Drag C to change the starting value without changing the shape: the constant goes into the exponent."
    }
  };

  figs["diffeq-model"] = {
    viewport: { xmin: -2, xmax: 6, ymin: -1, ymax: 9 },
    expressions: [
      dx("L=5", { id: "L", slider: { min: 2, max: 8, step: 0.5 } }),
      dx("C=4", { id: "C", slider: { min: 0.5, max: 8, step: 0.5 } }),
      dx("k=1", { id: "k", slider: { min: 0.2, max: 2, step: 0.1 } }),
      dx("y=\\frac{L}{1+Ce^{-kx}}", { color: BLUE, lineWidth: 3 }),
      dx("y=L", { color: GREEN, lineStyle: "DASHED" })
    ],
    caption: {
      zh: "逻辑斯蒂模型 y′ = ky(1 − y/L)：离上限 L 越近，因子 (1 − y/L) 越小，增长越慢。拖 L 看天花板，拖 C / k 看起步和快慢。",
      en: "The logistic model y' = ky(1 − y/L): the closer y gets to the cap L, the smaller the factor (1 − y/L) becomes, so growth slows. Drag L for the ceiling and C / k for the start and speed."
    }
  };

  /* ---------------- Unit 9/10 · 级数 ---------------- */
  figs["series-basics"] = {
    viewport: { xmin: 0, xmax: 13, ymin: 0, ymax: 2.5 },
    expressions: [
      dx("n=5", { id: "n", slider: { min: 1, max: 12, step: 1 } }),
      dx("y=2", { color: GREEN, lineStyle: "DASHED" }),
      dx("(n,2-2^{1-n})", { color: PINK, pointSize: 10 })
    ],
    caption: {
      zh: "几何级数 1 + 1/2 + 1/4 + … 的第 n 个部分和是 2 − 2^(1−n)。拖 n：部分和（粉点）一路逼近绿色极限 2。级数看的是部分和去哪，不是「一直加下去」。",
      en: "For 1 + 1/2 + 1/4 + …, the nth partial sum is 2 − 2^(1−n). Drag n: the pink point approaches the green limit 2. A series is about where partial sums settle, not adding forever."
    }
  };

  figs["alternating-series"] = {
    viewport: { xmin: 0, xmax: 16, ymin: 0, ymax: 1.5 },
    expressions: [
      dx("n=6", { id: "n", slider: { min: 1, max: 15, step: 1 } }),
      dx("S=\\sum_{i=1}^{n}\\frac{(-1)^{i+1}}{i}"),
      dx("y=\\ln(2)", { color: GREEN, lineStyle: "DASHED" }),
      dx("(n,S)", { color: PINK, pointSize: 10 })
    ],
    caption: {
      zh: "正负交替让部分和左右夹住绿色 ln 2。拖 n：项越来越小，包围圈收紧，所以收敛；误差不超过第一个被丢掉的项 1/(n+1)。",
      en: "Alternating signs make partial sums straddle the green ln 2. Drag n: the terms shrink and the straddle tightens, so the series converges with error at most the first omitted term 1/(n+1)."
    }
  };

  figs["taylor-series"] = {
    viewport: { xmin: -4, xmax: 4, ymin: -2, ymax: 2 },
    expressions: [
      dx("n=3", { id: "n", slider: { min: 1, max: 7, step: 2 } }),
      dx("f(x)=\\sin(x)", { color: BLUE, lineWidth: 3 }),
      dx("y=x\\{n\\ge1\\}", { color: PINK }),
      dx("y=x-\\frac{x^3}{6}\\{n\\ge3\\}", { color: PINK }),
      dx("y=x-\\frac{x^3}{6}+\\frac{x^5}{120}\\{n\\ge5\\}", { color: PINK }),
      dx("y=x-\\frac{x^3}{6}+\\frac{x^5}{120}-\\frac{x^7}{5040}\\{n\\ge7\\}", { color: PINK })
    ],
    caption: {
      zh: "拖 n = 1 → 7：每多匹配一阶导数，粉色多项式就在中心附近多贴一段。n! 来自反复积分时幂次带来的因子。",
      en: "Drag n = 1 → 7: each extra matched derivative makes the pink polynomial hug the blue sine over a wider interval. The factorials come from integrating powers again and again."
    }
  };

  figs["power-series"] = {
    viewport: { xmin: -3, xmax: 3, ymin: -0.5, ymax: 3 },
    expressions: [
      dx("k=0.5", { id: "k", slider: { min: -2.5, max: 2.5, step: 0.05 } }),
      dx("y=\\left|x\\right|", { color: BLUE, lineWidth: 3 }),
      dx("y=1", { color: PINK, lineStyle: "DASHED" }),
      dx("(k,\\left|k\\right|)", { color: PINK, pointSize: 9 })
    ],
    caption: {
      zh: "比值法看相邻两项之比，极限大致是 |x|/R。拖 k：蓝点在粉色 y = 1 下方时级数收敛，上方时发散；等于 1 的端点必须单独判。",
      en: "The Ratio Test gives a limit around |x|/R. Drag k: below the pink y = 1 line the series converges, above it diverges; the endpoints where it equals 1 need separate tests."
    }
  };

  /* ---------------- 补充：同样能靠图讲清的代数 / 建模原理 ---------------- */
  figs["related-rates"] = {
    viewport: { xmin: 0, xmax: 4.5, ymin: 0, ymax: 120 },
    expressions: [
      dx("r=2", { id: "r", slider: { min: 0.5, max: 4, step: 0.1 } }),
      dx("V(x)=\\frac{4}{3}\\pi x^3", { color: BLUE, lineWidth: 3 }),
      dx("y=V(r)+4\\pi r^2(x-r)", { color: PINK, lineStyle: "DASHED" }),
      dx("(r,V(r))", { color: PINK, pointSize: 9 })
    ],
    caption: {
      zh: "拖半径 r：蓝线是 V(r)，粉色切线的斜率 4πr² 正是球面积。所以 dV/dt = 4πr²·dr/dt —— r 越大，同样的半径增速带来的体积增速越大。先写关系，最后才代数。",
      en: "Drag the radius r: the blue curve is V(r), and the pink tangent slope 4πr² is the sphere's surface area. Hence dV/dt = 4πr²·dr/dt: a larger radius turns the same radial speed into a faster volume increase. Write the relation first; substitute last."
    }
  };

  figs["lhopital"] = {
    viewport: { xmin: -0.5, xmax: 2, ymin: -0.2, ymax: 1.5 },
    expressions: [
      dx("a=1", { id: "a", slider: { min: 0.05, max: 1.5, step: 0.05 } }),
      dx("y=1", { color: GREY, lineStyle: "DASHED" }),
      dx("y=\\sin(x)+\\cos(a)(x-a)", { color: RED, lineStyle: "DASHED" }),
      dx("y=x", { color: GREEN, lineStyle: "DASHED" }),
      dx("(a,\\frac{\\sin(a)}{a})", { color: PINK, pointSize: 9 })
    ],
    caption: {
      zh: "0/0 时函数值本身不够用。拖 a → 0：红色 sin 切线斜率 cos(a) 与绿色 x 切线斜率 1 之比趋近 1，粉点也贴近 y = 1。洛必达比的是变化速度，不是函数值。",
      en: "With 0/0 the function values alone are not enough. Drag a toward 0: the ratio of the red sine tangent's slope cos(a) to the green tangent's slope 1 tends to 1, and the pink point hugs y = 1. L'Hopital compares rates, not values."
    }
  };

  figs["straight-motion"] = {
    viewport: { xmin: 0, xmax: 5, ymin: 0, ymax: 10 },
    expressions: [
      dx("k=2", { id: "k", slider: { min: 0, max: 4.5, step: 0.1 } }),
      dx("v(t)=t+1", { color: GREEN, lineWidth: 3 }),
      dx("s(t)=\\frac{1}{2}t^2+t", { color: BLUE, lineWidth: 3 }),
      dx(seg("k", "0", "k", "v(k)"), { color: PINK, lineWidth: 4 }),
      dx("(k,v(k))", { color: GREEN, pointSize: 8 }),
      dx("(k,s(k))", { color: BLUE, pointSize: 8 })
    ],
    caption: {
      zh: "绿色是速度、蓝色是位置。拖 k：绿色细条是 v·dt，累积起来就是位移 s(k)；绿色直线越升越高，说明加速度恒为 1。求导降一级，积分升一级。",
      en: "Green is velocity and blue is position. Drag k: the green strip is v·dt, and its accumulation is the displacement s(k). The green line rises steadily, so acceleration is the constant 1. Differentiating steps down; integrating steps up."
    }
  };

  figs["implicit-relation"] = {
    viewport: { xmin: -3.5, xmax: 3.5, ymin: -3.5, ymax: 3.5 },
    squareUnits: true,
    expressions: [
      dx("a=1", { id: "a", slider: { min: -2.8, max: 2.8, step: 0.05 } }),
      dx("b=\\sqrt{9-a^2}"),
      dx("x^2+y^2=9", { color: BLUE, lineWidth: 3 }),
      dx("(a,b)", { color: PINK, pointSize: 9 }),
      dx("y=b-\\frac{a}{b}(x-a)", { color: PINK, lineStyle: "DASHED" })
    ],
    caption: {
      zh: "圆没写成 y = f(x)，但局部仍能把 y 看成 x 的函数。拖 a 沿上半圆走：隐函数求导给出 y′ = −x/y，粉色切线在 a = 0 水平、靠近两端变陡。见到 y 求导就挂 y′。",
      en: "The circle is not written as y = f(x), but locally y still depends on x. Drag a along the upper half: implicit differentiation gives y' = −x/y, so the pink tangent is horizontal at a = 0 and steep near the ends. Every derivative of y carries a y prime."
    }
  };

  figs["u-sub"] = {
    viewport: { xmin: -1, xmax: 3, ymin: -2, ymax: 2 },
    expressions: [
      dx("k=1", { id: "k", slider: { min: 0, max: 2.5, step: 0.05 } }),
      dx("u(x)=x^2", { color: GREEN }),
      dx("f(x)=2x\\cos(x^2)", { color: BLUE, lineWidth: 3 }),
      dx("F(x)=\\sin(x^2)", { color: PINK, lineWidth: 3 }),
      dx("(k,f(k))", { color: BLUE, pointSize: 8 }),
      dx("(k,F(k))", { color: PINK, pointSize: 8 })
    ],
    caption: {
      zh: "蓝色 2x·cos(x²) 里，2x 正好是内层 u = x² 的导数：换元就是把 du = 2x dx 合进去，让 sin(u) 直接积出来。拖 k 看原函数与导数的对应 —— 换元是反向链式法则。",
      en: "In the blue 2x·cos(x²), the factor 2x is exactly the derivative of the inner function u = x²: substitution folds du = 2x dx in, leaving sin(u) to integrate. Drag k to match antiderivative and derivative. Substitution is the Chain Rule backward."
    }
  };

  figs["diffeq"] = {
    viewport: { xmin: -3, xmax: 3, ymin: -3, ymax: 3 },
    squareUnits: true,
    expressions: [
      dx("C=2", { id: "C", slider: { min: -4, max: 4, step: 0.25 } }),
      dx("y=\\sqrt{x^2+C}\\{x^2+C\\ge0\\}", { color: BLUE, lineWidth: 3 }),
      dx("y=-\\sqrt{x^2+C}\\{x^2+C\\ge0\\}", { color: BLUE, lineWidth: 3 })
    ],
    caption: {
      zh: "y′ = x/y 中 x 与 y 缠在一起；分离变量得到 y dy = x dx，积分后是 y² − x² = C。拖 C 看整族双曲线：每个 C 是一条解曲线。本质是链式法则倒过来用。",
      en: "In y' = x/y the variables are tangled; separating gives y dy = x dx and integrating yields y² − x² = C. Drag C to move through the family of hyperbolas, one solution per C. This is the Chain Rule used backward."
    }
  };

  figs["param-polar-deriv"] = {
    viewport: { xmin: -3, xmax: 3, ymin: -5, ymax: 5 },
    expressions: [
      dx("t=1", { id: "t", slider: { min: -2, max: 2, step: 0.05 } }),
      dx("f(x)=x^3-3x", { color: BLUE, lineWidth: 3 }),
      dx("x(t)=t", { color: GREY }),
      dx("y(t)=f(t)", { color: GREY }),
      dx("(t,f(t))", { color: PINK, pointSize: 9 }),
      dx("y=f'(t)(x-t)+f(t)", { color: PINK, lineStyle: "DASHED" })
    ],
    caption: {
      zh: "参数方程里 x = t、y = f(t)，拖 t 看粉色点沿曲线走：dy/dx = (dy/dt)/(dx/dt) = f′(t)/1。极坐标先写成 x = r cosθ、y = r sinθ，也回到同一条参数链。先找共同参数，再相除。",
      en: "In parametric form x = t and y = f(t); drag t to move the pink point: dy/dx = (dy/dt)/(dx/dt) = f'(t)/1. Writing polar curves as x = r cosθ, y = r sinθ lands on the same chain. Find the shared parameter, then divide."
    }
  };

  figs["integral-ptest"] = {
    viewport: { xmin: 0, xmax: 9, ymin: 0, ymax: 1.2 },
    expressions: [
      dx("n=3", { id: "n", slider: { min: 1, max: 8, step: 1 } }),
      dx("y=\\frac{1}{x^2}\\{x\\ge1\\}", { color: BLUE, lineWidth: 3 }),
      dx("(n,\\frac{1}{n^2})", { color: PINK, pointSize: 9 })
    ],
    caption: {
      zh: "把 aₙ = 1/n² 看成曲线 f(x) = 1/x² 上第 n 根柱子的高度。拖 n：柱子高度下降得和反常积分的尾巴一样快；∫₁^∞ 1/x² dx 有限，所以级数也收敛。离散和与连续面积比快慢。",
      en: "View aₙ = 1/n² as the height of the nth bar on f(x) = 1/x². Drag n: the bars decay as fast as the tail of the improper integral; since the integral is finite, the series converges too. Compare discrete sums with continuous area."
    }
  };

  return figs;
})();
