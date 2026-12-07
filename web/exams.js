/* 真题精讲数据：2024 AP Calculus BC 官方公开 FRQ。
 * 题目为意译整理，解析/评分点为独立撰写；原文与官方评分标准见 meta.sources。
 * 所有说明文字用 $...$ 包数学片段，由 BC_I18N.mathText 交给 KaTeX 排版。 */
(function () {
  "use strict";
  var T = function (zh, en) { return { zh: zh, en: en }; };

  window.BC_EXAMS = {
    meta: {
      year: 2024,
      title: T("2024 AP Calculus BC 真题精讲", "2024 AP Calculus BC FRQ Walkthrough"),
      subtitle: T("官方公开 FRQ · 逐问拆思路，顺手把分拿满", "Official released FRQs · think clearly, earn every point"),
      note: T(
        "题目按原卷意译整理，解析与「易错 / 得分点」是独立写的，不代替官方评分标准。考试以 College Board 原文为准。",
        "Questions are paraphrased from the released exam. The walkthroughs and pitfall/scoring notes are independent study aids, not a substitute for the official scoring guidelines."
      ),
      sources: [
        { label: T("官方试题 PDF", "Official questions PDF"), url: "https://apcentral.collegeboard.org/media/pdf/ap24-frq-calculus-bc.pdf" },
        { label: T("官方评分标准", "Official scoring guidelines"), url: "https://apcentral.collegeboard.org/media/pdf/ap24-sg-calculus-bc.pdf" }
      ]
    },

    strategies: [
      {
        title: T("先抢 setup 分", "Bank the setup points first"),
        body: T(
          "写出正确的积分式、导数式、被积函数，本身就有分；算错通常只丢该问的答案分。考场先花 10 秒把式子摆对，再按计算器。",
          "A correct integral, derivative, or integrand earns its own point. An arithmetic slip usually costs only the answer point. Spend ten seconds setting up before touching the calculator."
        )
      },
      {
        title: T("解释题写满三件", "Interpretations need three pieces"),
        body: T(
          "「公式 / 数值 / 情境解释」常常各 1 分。解释必须同时说清对象和时间区间，例如「前 12 分钟咖啡的平均温度」，只写「平均温度」不够。",
          "Formula, value, and context are often separate points. Name both the quantity and the interval: 'the average temperature of the coffee over the first 12 minutes'."
        )
      },
      {
        title: T("累积题先问起点是谁", "Accumulation: find the starting value"),
        body: T(
          "见到 $F(b)=F(a)+\\int_a^b F'(t)\\,dt$，先圈出真正给初值的那个 $a$。2024 Q1(c) 给的是 $C(12)=55$，不是 $C(0)$，从 0 积分直接丢分。",
          "For $F(b)=F(a)+\\int_a^b F'(t)\\,dt$, circle the $a$ that actually has a given value. Q1(c) gives $C(12)=55$, not $C(0)$; integrating from 0 loses the initial-condition point."
        )
      },
      {
        title: T("理由题用「条件 → 符号 → 结论」", "Justify with condition → sign → conclusion"),
        body: T(
          "例如 $H'>0$ 再变 $H'<0$，所以 $t=\\pi$ 是相对极大值。只写结论不写符号变化，通常 0 分；写清区间上的符号才给分。",
          "Show $H'>0$ then $H'<0$, therefore $t=\\pi$ is a relative maximum. A bare conclusion usually earns nothing; the sign change on each interval is the point."
        )
      },
      {
        title: T("计算器题也要写算式", "Show the setup even on calculator parts"),
        body: T(
          "Part A 只按出数字、不写 $C(20)=C(12)+\\int_{12}^{20}C'(t)\\,dt$，可能拿不到 setup 分。小数按题目要求保留三位，每题最多因舍入扣 1 分。",
          "In Part A, a bare number without $C(20)=C(12)+\\int_{12}^{20}C'(t)\\,dt$ can miss the setup point. Give decimals to three places; at most one point per question is lost to rounding."
        )
      },
      {
        title: T("按时间块推进", "Respect the clock"),
        body: T(
          "Part A：30 分钟 2 题（可用计算器）；Part B：60 分钟 4 题（不可用计算器）。Part B 平均每题 15 分钟，卡住 3 分钟就先跳，最后回头补 setup 分。",
          "Part A: 2 questions in 30 minutes with a calculator. Part B: 4 questions in 60 minutes without one. That is about 15 minutes per Part B question; if stuck for three minutes, move on and come back for setup points."
        )
      }
    ],

    questions: [
      {
        n: 1,
        section: T("Part A · 可用计算器", "Part A · graphing calculator required"),
        points: 9,
        topics: T("变化率 · 黎曼和 · 平均值 · 累积函数 · 二阶导解释", "Rates of change · Riemann sums · average value · accumulation · second derivative"),
        prompt: T(
          "咖啡温度 $C(t)$（°C）随时间 $t$（分钟）递减。表格：$t=0,3,7,12$ 对应 $C=100,85,69,55$。$12\\le t\\le 20$ 时 $C'(t)=\\frac{-24.55e^{0.01t}}{t}$。",
          "Coffee temperature $C(t)$ (°C) decreases with time $t$ (minutes). Table: $t=0,3,7,12$ gives $C=100,85,69,55$. For $12\\le t\\le 20$, $C'(t)=\\frac{-24.55e^{0.01t}}{t}$."
        ),
        parts: [
          {
            label: "(a)", points: 2,
            task: T("用 $[3,7]$ 的平均变化率估计 $C'(5)$，写单位。", "Estimate $C'(5)$ using the average rate of change on $[3,7]$; include units."),
            approach: [
              T("看到「估计某点导数」，先找包含这个点的表格区间。", "For 'estimate the derivative at a point', first find a table interval containing that point."),
              T("用割线斜率代替切线斜率，再把 $t$ 的差和 $C$ 的差分别对上。", "Replace the tangent slope with a secant slope: divide the change in $C$ by the change in $t$."),
              T("题目要单位就写 °C/min，别只写数字。", "Write °C/min when units are requested; a bare number is not enough.")
            ],
            work: T("$C'(5)\\approx\\frac{C(7)-C(3)}{7-3}=\\frac{69-85}{4}=-4\\ ^\\circ\\mathrm{C/min}$", "$C'(5)\\approx\\frac{C(7)-C(3)}{7-3}=\\frac{69-85}{4}=-4\\ ^\\circ\\mathrm{C/min}$"),
            pitfalls: [T("拿 $[0,12]$ 或 $[7,12]$ 算平均变化率；漏单位。", "Using $[0,12]$ or $[7,12]$ instead of $[3,7]$; forgetting units.")],
            scoring: [T("割线式 1 分；单位 1 分。", "Secant expression: 1 point; units: 1 point.")]
          },
          {
            label: "(b)", points: 3,
            task: T("用三个子区间的左黎曼和估计 $\\int_0^{12}C(t)\\,dt$，并解释 $\\frac{1}{12}\\int_0^{12}C(t)\\,dt$。", "Use a left Riemann sum with three subintervals to approximate $\\int_0^{12}C(t)\\,dt$, then interpret $\\frac{1}{12}\\int_0^{12}C(t)\\,dt$."),
            approach: [
              T("区间宽度不等：$3,4,5$；左端点取 $0,3,7$，不要习惯性用等宽 3。", "Widths are $3,4,5$, not a constant 3; left endpoints are $0,3,7$."),
              T("积分单位是 °C·min；乘以 $1/12$ 才是平均温度。", "The integral has units °C·min; multiplying by $1/12$ gives average temperature."),
              T("解释要说「前 12 分钟内咖啡的平均温度」，对象 + 时间区间缺一不可。", "Say 'the average temperature of the coffee over the first 12 minutes'; both the quantity and interval are required.")
            ],
            work: T("$\\int_0^{12}C(t)\\,dt\\approx3(100)+4(85)+5(69)=985\\ ^\\circ\\mathrm{C\\cdot min}$, hence $\\frac{1}{12}\\int_0^{12}C(t)\\,dt\\approx82.083^\\circ\\mathrm{C}$", "$\\int_0^{12}C(t)\\,dt\\approx3(100)+4(85)+5(69)=985\\ ^\\circ\\mathrm{C\\cdot min}$, hence $\\frac{1}{12}\\int_0^{12}C(t)\\,dt\\approx82.083^\\circ\\mathrm{C}$"),
            pitfalls: [T("用右端点 55；把积分直接说成「平均温度」；用统一宽度 3。", "Using the right endpoint 55; calling the integral itself 'average temperature'; using a constant width of 3.")],
            scoring: [T("左和形式 1 分；数值 985 1 分；解释（平均温度 + 区间）1 分。", "Left-sum form: 1; value 985: 1; interpretation (average + interval): 1.")]
          },
          {
            label: "(c)", points: 3,
            task: T("求 $t=20$ 时的咖啡温度，写出计算 setup。", "Find the temperature at $t=20$; show the setup."),
            approach: [
              T("累积公式：$C(20)=C(12)+\\int_{12}^{20}C'(t)\\,dt$。", "Use accumulation: $C(20)=C(12)+\\int_{12}^{20}C'(t)\\,dt$."),
              T("初值是 $C(12)=55$（表格最后一格），不是 $C(0)$。", "The initial value is $C(12)=55$ from the table, not $C(0)$."),
              T("被积函数不能自己化简成多项式，交给计算器数值积分。", "Do not fake an antiderivative; evaluate the definite integral numerically.")
            ],
            work: T("$C(20)=55+\\int_{12}^{20}\\frac{-24.55e^{0.01t}}{t}\\,dt=55-14.671=40.329^\\circ\\mathrm{C}$", "$C(20)=55+\\int_{12}^{20}\\frac{-24.55e^{0.01t}}{t}\\,dt=55-14.671=40.329^\\circ\\mathrm{C}$"),
            pitfalls: [T("从 $0$ 积分到 $20$；把 $\\int_{12}^{20}C'$ 当作 $C(20)$ 而忘记 $+55$。", "Integrating from $0$ to $20$; treating $\\int_{12}^{20}C'$ as $C(20)$ and dropping $+55$.")],
            scoring: [T("积分式 1 分；使用初值 $C(12)$ 1 分；答案 1 分。", "Integral: 1; initial condition $C(12)$: 1; answer: 1.")]
          },
          {
            label: "(d)", points: 1,
            task: T("判断 $12<t<20$ 温度是「变化率递增」还是「变化率递减」，给理由。", "For $12<t<20$, determine whether the temperature is changing at an increasing or decreasing rate; justify."),
            approach: [
              T("题目给了 $C''$，问的是「变化率怎样变」，所以看 $C''$ 的符号。", "The question asks how the rate changes, so read the sign of $C''$."),
              T("在 $12<t<20$：$e^{0.01t}>0$、$t^2>0$、$100-t>0$，故 $C''>0$。", "On $12<t<20$: $e^{0.01t}>0$, $t^2>0$, and $100-t>0$, so $C''>0$."),
              T("$C''>0$ 说明 $C'$ 在增加；虽然 $C'<0$，温度仍在降，只是降得越来越慢。", "$C''>0$ means $C'$ is increasing; even though $C'<0$, the cooling slows down.")
            ],
            work: T("$C''(t)=\\frac{0.2455e^{0.01t}(100-t)}{t^2}>0\\Rightarrow C'\\ \\text{increasing}$", "$C''(t)=\\frac{0.2455e^{0.01t}(100-t)}{t^2}>0\\Rightarrow C'\\ \\text{increasing}$"),
            pitfalls: [T("把 $C''>0$ 写成「温度上升」；忽略 $C'$ 本身为负。", "Saying '$C''>0$ means the temperature rises'; ignoring that $C'$ is negative.")],
            scoring: [T("答案 + 理由 1 分。", "Answer with reason: 1 point.")]
          }
        ],
        takeaway: T("这一题 9 分里 6 分在「式子 + 解释」，真正的算术只有两个数字。", "Six of the nine points here are for setup and interpretation; only two are numeric answers.")
      },

      {
        n: 2,
        section: T("Part A · 可用计算器", "Part A · graphing calculator required"),
        points: 9,
        topics: T("参数运动 · 速率与路程 · FTC · 方向判断", "Parametric motion · speed and distance · FTC · direction"),
        prompt: T(
          "粒子位置 $(x(t),y(t))$（cm），$x'(t)=8t-t^2$，$y'(t)=-t+\\sqrt{t^{1.2}+20}$；$t=2$ 时在 $(3,6)$。",
          "A particle has position $(x(t),y(t))$ (cm), $x'(t)=8t-t^2$, $y'(t)=-t+\\sqrt{t^{1.2}+20}$; at $t=2$ it is at $(3,6)$."
        ),
        parts: [
          {
            label: "(a)", points: 2,
            task: T("求 $t=2$ 时的速率，写 setup。", "Find the speed at $t=2$; show the setup."),
            approach: [
              T("速率是速度向量的模：$\\sqrt{(x')^2+(y')^2}$，不是两个分量相加。", "Speed is the magnitude $\\sqrt{(x')^2+(y')^2}$, not the sum of components."),
              T("先分别算 $x'(2)=12$、$y'(2)\\approx2.722$，再平方求和开根。", "Compute $x'(2)=12$ and $y'(2)\\approx2.722$ first, then take the square root of the sum of squares.")
            ],
            work: T("$\\text{speed}(2)=\\sqrt{(8\\cdot2-2^2)^2+(-2+\\sqrt{2^{1.2}+20})^2}=12.305\\ \\mathrm{cm/s}$", "$\\text{speed}(2)=\\sqrt{(8\\cdot2-2^2)^2+(-2+\\sqrt{2^{1.2}+20})^2}=12.305\\ \\mathrm{cm/s}$"),
            pitfalls: [T("把 $x'(2)+y'(2)$ 当速率；只写答案不写根号式。", "Using $x'(2)+y'(2)$ as speed; giving the number without the radical setup.")],
            scoring: [T("setup 1 分；答案 1 分。", "Setup: 1; answer: 1.")]
          },
          {
            label: "(b)", points: 3,
            task: T("求 $0\\le t\\le 2$ 的总路程，写 setup。", "Find the total distance traveled on $0\\le t\\le 2$; show the setup."),
            approach: [
              T("总路程 = 速率的积分，不是位移向量的长度。", "Total distance integrates speed; it is not the length of the displacement vector."),
              T("被积函数直接抄 (a) 的根号式，上下限 $0$ 到 $2$。", "Reuse the speed integrand from (a) with limits $0$ and $2$."),
              T("单位 cm，数值保留三位小数。", "Answer in cm, to three decimal places.")
            ],
            work: T("$\\int_0^2\\sqrt{(8t-t^2)^2+(-t+\\sqrt{t^{1.2}+20})^2}\\,dt=15.902\\ \\mathrm{cm}$", "$\\int_0^2\\sqrt{(8t-t^2)^2+(-t+\\sqrt{t^{1.2}+20})^2}\\,dt=15.902\\ \\mathrm{cm}$"),
            pitfalls: [T("积 $x'(t)$ 或 $y'(t)$；用两点直线距离代替曲线路程。", "Integrating $x'(t)$ or $y'(t)$ alone; using straight-line distance instead of path length.")],
            scoring: [T("被积函数 1 分；上下限 1 分；答案 1 分。", "Integrand: 1; limits: 1; answer: 1.")]
          },
          {
            label: "(c)", points: 2,
            task: T("求 $t=0$ 时的 $y$ 坐标，写 setup。", "Find the $y$-coordinate at $t=0$; show the setup."),
            approach: [
              T("已知 $y(2)=6$，用 FTC 反推：$y(2)-y(0)=\\int_0^2 y'(t)\\,dt$。", "Given $y(2)=6$, invert FTC: $y(2)-y(0)=\\int_0^2 y'(t)\\,dt$."),
              T("所以 $y(0)=6-\\int_0^2 y'(t)\\,dt$，符号别反。", "Thus $y(0)=6-\\int_0^2 y'(t)\\,dt$; watch the sign.")
            ],
            work: T("$y(0)=6-\\int_0^2\\left(-t+\\sqrt{t^{1.2}+20}\\right)dt=6-7.174=-1.174\\ \\mathrm{cm}$", "$y(0)=6-\\int_0^2\\left(-t+\\sqrt{t^{1.2}+20}\\right)dt=6-7.174=-1.174\\ \\mathrm{cm}$"),
            pitfalls: [T("写成 $6+\\int$；把 $y(2)$ 当成 $y(0)$。", "Writing $6+\\int$; treating $y(2)$ as $y(0)$.")],
            scoring: [T("积分 setup 1 分；答案 1 分。", "Integral setup: 1; answer: 1.")]
          },
          {
            label: "(d)", points: 2,
            task: T("$2\\le t\\le 8$ 时粒子在第一象限，求所有「朝 $x$ 轴运动」的时刻并说明理由。", "For $2\\le t\\le 8$ the particle stays in the first quadrant. Find all times it moves toward the $x$-axis; justify."),
            approach: [
              T("在第一象限里，「朝 $x$ 轴」等价于 $y$ 坐标在减小，即 $y'(t)<0$。", "In the first quadrant, 'toward the $x$-axis' means $y$ is decreasing: $y'(t)<0$."),
              T("解 $-t+\\sqrt{t^{1.2}+20}<0$，两边为正时平方得 $t^{1.2}+20<t^2$。", "Solve $-t+\\sqrt{t^{1.2}+20}<0$; squaring gives $t^{1.2}+20<t^2$."),
              T("数值求根约 $5.222$，再和给定区间 $[2,8]$ 取交。", "Numerically the root is about $5.222$; intersect with $[2,8]$.")
            ],
            work: T("$y'(t)<0\\iff t^{1.2}+20<t^2\\iff 5.222<t\\le 8$", "$y'(t)<0\\iff t^{1.2}+20<t^2\\iff 5.222<t\\le 8$"),
            pitfalls: [T("用 $x'(t)<0$ 判断；写成 $y(t)<0$；忘记限制在 $[2,8]$。", "Using $x'(t)<0$; writing $y(t)<0$; ignoring the interval $[2,8]$.")],
            scoring: [T("条件 $y'<0$ 1 分；正确区间 1 分。", "Condition $y'<0$: 1; correct interval: 1.")]
          }
        ],
        takeaway: T("参数题的四个高频动作：速度取模、路程积速率、坐标用 FTC 反推、方向看对应分量符号。", "Four recurring moves: speed as magnitude, distance as integral of speed, coordinates via FTC, direction from the relevant component's sign.")
      }
    ]
  };
})();
