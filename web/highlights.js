"use strict";
/* AP Calculus BC 考点高光层：按 CED 各单元权重、2024 官方 FRQ / CED 样题
 * 出现频率与常见失分点标出「高频」「难点」。中文原句与英文对照并存，
 * 与 why.js 一样和讲义正文分离，方便单独维护与测试。 */
window.BC_HIGHLIGHTS = {
  labels: {
    freq: { zh: "高频", en: "High-yield" },
    hard: { zh: "难点", en: "Tricky" },
    banner: { zh: "考点高光", en: "Exam spotlight" },
    filter: { zh: "只看高光", en: "Highlights only" },
    filterHint: { zh: "篇高光讲义", en: "highlighted notes" }
  },
  articles: {
    /* Unit 1 · Limits and Continuity */
    "limit-manip": {
      freq: true,
      zh: "0/0 与 ∞/∞ 的因式分解、有理化是选择题的常客，几乎每次测验都会出现。",
      en: "Factoring and rationalizing 0/0 and ∞/∞ forms show up constantly in MCQs."
    },
    "types-of-discontinuity": {
      freq: true,
      zh: "可去 / 跳跃 / 无穷三类间断点是图像题与选择题的固定考点，要会用左右极限判别。",
      en: "Removable, jump and infinite discontinuities are staple graph and MCQ questions; classify them with one-sided limits."
    },
    "intermediate-value-theorem": {
      freq: true, hard: true,
      zh: "IVT 是「证明存在零点」的标准写法：先说连续，再给出异号的两个函数值，最后下结论。",
      en: "IVT is the standard existence proof: state continuity, exhibit two values of opposite sign, then conclude a root exists."
    },

    /* Unit 2 · Definition and Fundamental Properties */
    "deriv-def": {
      freq: true,
      zh: "用差商极限求 f'(a) 或辨认极限的导数含义，在 FRQ 与选择题中都反复出现。",
      en: "Difference-quotient limits and recognizing a limit as f'(a) recur in both FRQ and MCQs."
    },
    "estimate-deriv": {
      freq: true,
      zh: "给表格用对称差商估计导数，是考场模式「给数据不给解析式」的常见考法。",
      en: "Estimating a derivative from a table with symmetric difference quotients is a common data-based question."
    },

    /* Unit 3 · Derivative Rules */
    "chain-layers": {
      freq: true, hard: true,
      zh: "复合函数嵌套求导最容易漏乘内层导数；FRQ 的表格题也常把链式法则藏在代值里。",
      en: "Nested compositions are the #1 source of missing inner factors; table-based FRQs also hide chain rule in substitution."
    },
    "implicit-rates": {
      freq: true, hard: true,
      zh: "隐函数求导在 CED 样题里直接出现；关键是 y 视为 x 的函数，每一项都要乘 y'。",
      en: "Implicit differentiation appears directly in CED sample MCQs; treat y as a function of x and attach y' to every y-term."
    },
    /* Unit 4 · Contextual Applications of Differentiation */
    "related-rates": {
      freq: true, hard: true,
      zh: "相关变化率几乎每年以文字题形式出现，难点是列几何关系、区分常量与随时间变化的量。",
      en: "Related rates appear nearly every year as a word problem; the hard part is choosing the geometric relation and telling constants from variables."
    },
    "lhopital": {
      freq: true, hard: true,
      zh: "洛必达只适用于 0/0 与 ∞/∞，每次都要先验证型；滥用是 BC 最常见的失分点之一。",
      en: "L'Hôpital's Rule only applies to 0/0 and ∞/∞ — verify the form before every use, a classic BC pitfall."
    },
    "straight-motion": {
      freq: true,
      zh: "位置、速度、加速度的导数关系与方向判断，在 MCQ 与运动情境 FRQ 中反复出现。",
      en: "Position–velocity–acceleration relationships and direction reasoning recur in MCQs and contextual motion FRQs."
    },
    /* Unit 5 · Analytical Applications of Differentiation (15–18%) */
    "mvt": {
      freq: true, hard: true,
      zh: "MVT 既要会求满足条件的 c，也要会用「连续 + 可导」写出存在性论证，FRQ Q3 常考。",
      en: "MVT asks both for the value of c and for a rigorous continuity + differentiability existence argument; common in FRQ Q3."
    },
    "evt-critical": {
      freq: true,
      zh: "闭区间绝对最值只看端点与内部临界点，候选点法是 FRQ 与选择题的基本功。",
      en: "On a closed interval, absolute extrema occur only at endpoints or interior critical points — the candidate test is essential."
    },
    "first-deriv": {
      freq: true,
      zh: "由 f' 符号表判断增减区间与极值，是单元五图像分析题的答题骨架。",
      en: "Reading increasing/decreasing intervals and local extrema from the sign of f' is the backbone of Unit 5 graph questions."
    },
    "concavity-inflexion": {
      freq: true, hard: true,
      zh: "f''=0 只是拐点的候选条件，必须检查两侧凹凸性是否真的改变；这是高频易错点。",
      en: "f'' = 0 only candidates an inflection point — you must verify a concavity change on both sides."
    },
    "graph-connection": {
      freq: true, hard: true,
      zh: "f、f'、f'' 三图互推是 FRQ 图像分析题（如 2024 Q3）的核心，要会横向对齐零点与极值。",
      en: "Translating among f, f' and f'' graphs drives graph-analysis FRQs (e.g. 2024 Q3); align zeros with extrema vertically."
    },
    "optimization": {
      freq: true, hard: true,
      zh: "最优化要先建单变量目标函数，再用候选点法或端点比较证明全局最优，只求临界点会扣分。",
      en: "Optimization requires building a one-variable objective and justifying the global maximum/minimum — critical points alone lose points."
    },
    /* Unit 6 · Integration and Accumulation of Change (17–20%) */
    "ftc": {
      freq: true, hard: true,
      zh: "全卷最核心的定理：FRQ Q1/Q2/Q4 都用到「变化率的积分 = 净变化」与变上限求导。",
      en: "The central theorem of the exam: FRQ Q1/Q2/Q4 all rely on 'integral of a rate = net change' and differentiating integrals."
    },
    "accumulation": {
      freq: true, hard: true,
      zh: "2024 FRQ Q1/Q4 直接以累积函数 A(x)=∫f 出题，要分清 A、A' 与平均值的含义。",
      en: "2024 FRQ Q1/Q4 center on A(x) = ∫f; keep A, A' and average value straight."
    },
    "riemann": {
      freq: true,
      zh: "表格给速率用左和 / 右和 / 梯形估计积分，并说明高估还是低估，是 FRQ Q1 的固定动作。",
      en: "Estimating an integral from a rate table with left/right/trapezoid sums and justifying over/under is a staple of FRQ Q1."
    },
    "u-sub": {
      freq: true, hard: true,
      zh: "换元要连带改限或回代；CED 样题里的根式积分就靠选对 u，符号和系数最容易错。",
      en: "Change the bounds or back-substitute; CED sample MCQs test choosing u for radical integrands, where signs and factors slip."
    },
    "parts": {
      freq: true, hard: true,
      zh: "2024 FRQ Q5 与 CED 样题都考分部积分；按 LIATE 选 u，循环型要移项合并。",
      en: "Tested in 2024 FRQ Q5 and CED MCQs; pick u with LIATE and solve cyclic integrals by moving the repeated term."
    },
    "var-bounds": {
      freq: true, hard: true,
      zh: "变上限（尤其上下限含 x）求导需链式法则乘上限导数、减下限导数项是高频失分点。",
      en: "Differentiating integrals with variable bounds needs the chain-rule factor for each limit — a top FRQ/MCQ error source."
    },
    "improper": {
      freq: true, hard: true,
      zh: "广义积分必须先写成极限再判断收敛，p 积分临界值 p=1 是选择题常考陷阱。",
      en: "Write an improper integral as a limit before evaluating; the p = 1 boundary is a classic MCQ trap."
    },
    "partial-frac": {
      hard: true,
      zh: "BC 独有价值的分母分解：重复因式与二次因式要配齐项，系数求解容易算错。",
      en: "A BC-specific algebraic skill: repeated linear and irreducible quadratic factors need complete decomposition and careful coefficients."
    },

    /* Unit 7 · Differential Equations (6–9%) */
    "diffeq": {
      freq: true, hard: true,
      zh: "可分离变量与逻辑斯蒂方程的长期行为在 FRQ Q3 / MCQ 中出现，别忘了讨论平衡解。",
      en: "Separable equations and logistic long-run behavior appear in FRQ Q3 and MCQs; don't forget equilibrium solutions."
    },
    "slope-euler": {
      freq: true, hard: true,
      zh: "斜率场辨认方程、分类临界点、欧拉法一步步迭代，是 2024 FRQ Q3/Q5 与 CED 样题的常客。",
      en: "Reading slope fields, classifying critical points and stepping through Euler's method feature in 2024 FRQ Q3/Q5 and CED MCQs."
    },
    "diffeq-model": {
      freq: true, hard: true,
      zh: "从文字情境写出 dy/dt 并解释解的实际意义，FRQ 评分点往往落在单位与初始条件上。",
      en: "Translating words into dy/dt and interpreting the solution: FRQ scoring points hinge on units and the initial condition."
    },

    /* Unit 8 · Applications of Integration (6–9%) */
    "area-volume": {
      freq: true, hard: true,
      zh: "旋转体体积（垫片 / 圆柱壳）与横向切片求面积在 CED 样题与 FRQ 中高频出现，选对积分变量是关键。",
      en: "Volumes of revolution (washers/shells) and area by horizontal slicing recur in CED MCQs and FRQs; choosing the integration variable is decisive."
    },
    "average-accum": {
      freq: true, hard: true,
      zh: "2024 FRQ Q1 直接考平均值公式 (1/(b−a))∫f；分母的区间长度最容易漏写。",
      en: "2024 FRQ Q1 tests the average value (1/(b−a))∫f; the interval length in the denominator is often forgotten."
    },

    /* Unit 9 · Parametric, Polar, and Vector-Valued (11–12%) */
    "param-polar-deriv": {
      freq: true, hard: true,
      zh: "参数二阶导要再除以 dx/dt，极坐标斜率用 dy/dθ 与 dx/dθ；CED 样题与 FRQ Q2 都考。",
      en: "Parametric second derivatives divide by dx/dt again; polar slope uses dy/dθ over dx/dθ — tested in CED MCQs and FRQ Q2."
    },
    "param-polar": {
      freq: true, hard: true,
      zh: "极坐标面积 (1/2)∫r² 与内环、参数弧长是 FRQ Q5/Q6 的常客，找对交点与积分上下限最易失分。",
      en: "Polar area (1/2)∫r², inner loops and parametric arc length anchor FRQ Q5/Q6; finding the correct intersection bounds is where points go."
    },

    /* Unit 10 · Infinite Sequences and Series (15–18%) */
    "series-basics": {
      freq: true,
      zh: "第 n 项发散检验必须第一步就做；几何级数求和是级数题的入口。",
      en: "The nth-term divergence test comes first in every series problem; geometric series is the entry point."
    },
    "integral-ptest": {
      freq: true, hard: true,
      zh: "p 级数判别与积分判别法在 FRQ Q6 常见，要会验证「正、连续、递减」三个前提。",
      en: "p-series and the integral test appear in FRQ Q6; remember to justify positive, continuous and decreasing."
    },
    "alternating-series": {
      freq: true, hard: true,
      zh: "交错误差界 |E|≤a_{n+1} 是 2024 FRQ Q6 与 CED 样题的直接考点，别与拉格朗日余项混用。",
      en: "The alternating series error bound |E| ≤ a_{n+1} is tested in 2024 FRQ Q6 and CED MCQs; don't mix it up with the Lagrange bound."
    },
    "power-series": {
      freq: true, hard: true,
      zh: "比值判别求收敛半径后，两个端点必须单独代入检验；端点漏判是 FRQ Q6 的高频扣分点。",
      en: "After the ratio test gives the radius, both endpoints must be checked separately — skipped endpoints are a top FRQ Q6 deduction."
    },
    "taylor-series": {
      freq: true, hard: true,
      zh: "麦克劳林展开、逐项求导与拉格朗日误差界在 2024 FRQ Q6 与 CED 样题中连着考，是 BC 压轴重点。",
      en: "Maclaurin series, term-by-term differentiation and the Lagrange error bound are chained together in 2024 FRQ Q6 and CED MCQs."
    }
  },
  info: function (id) {
    return Object.prototype.hasOwnProperty.call(this.articles, id) ? this.articles[id] : null;
  },
  lang: function () {
    return (typeof window !== "undefined" && window.BC_I18N &&
      window.BC_I18N.getLang && window.BC_I18N.getLang() === "en") ? "en" : "zh";
  },
  text: function (id) {
    var e = this.info(id);
    if (!e) return "";
    return this.lang() === "en" ? e.en : e.zh;
  },
  tags: function (id) {
    var e = this.info(id);
    if (!e) return [];
    var l = this.lang();
    var out = [];
    if (e.freq) out.push({ cls: "hl-freq", label: this.labels.freq[l] });
    if (e.hard) out.push({ cls: "hl-hard", label: this.labels.hard[l] });
    return out;
  }
};
