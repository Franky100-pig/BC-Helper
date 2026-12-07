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
      },

      {
        n: 3,
        section: T("Part B · 不可用计算器", "Part B · no calculator"),
        points: 9,
        topics: T("斜率场 · 临界点分类 · 分离变量", "Slope fields · classifying critical points · separation of variables"),
        prompt: T(
          "海水深度 $H(t)$（英尺，$t$ 为午后小时数）满足 $\\frac{dH}{dt}=\\frac12(H-1)\\cos\\frac t2$，且 $H(0)=4$；$0<t<5$ 时 $H(t)>1$。",
          "Seawater depth $H(t)$ (feet, $t$ hours after noon) satisfies $\\frac{dH}{dt}=\\frac12(H-1)\\cos\\frac t2$, with $H(0)=4$; for $0<t<5$, $H(t)>1$."
        ),
        parts: [
          {
            label: "(a)", points: 1,
            task: T("在给定斜率场上画出过 $(0,4)$ 的解曲线。", "Sketch the solution curve through $(0,4)$ on the given slope field."),
            approach: [
              T("从 $(0,4)$ 出发，沿着小线段的方向平滑连线，不要画成折线。", "Start at $(0,4)$ and connect direction segments smoothly; do not draw a polyline."),
              T("预判形状：$t<\\pi$ 时 $H'>0$，$t>\\pi$ 时 $H'<0$，所以曲线先升后降且始终在 $H=1$ 上方。", "Expect a rise then a fall: $H'>0$ for $t<\\pi$, $H'<0$ for $t>\\pi$, staying above $H=1$.")
            ],
            work: T("$H(t)$ 从 $4$ 上升到 $t=\\pi$ 处的极大值，再下降，渐近贴近 $H=1$。", "$H(t)$ rises from 4 to a maximum at $t=\\pi$, then decreases while staying above $H=1$."),
            pitfalls: [T("画成折线；穿过 $H=1$；极值点不在 $t=\\pi$。", "Drawing a polyline; crossing $H=1$; placing the peak away from $t=\\pi$.")],
            scoring: [T("曲线经过 $(0,4)$ 且符合斜率场即 1 分。", "One point for a smooth curve through $(0,4)$ consistent with the field.")]
          },
          {
            label: "(b)", points: 3,
            task: T("求 $0<t<5$ 时 $H$ 的临界点，并判断是相对极大、极小都不是。", "Find the critical point for $0<t<5$ and classify it."),
            approach: [
              T("因为 $H>1$，所以 $\\frac12(H-1)\\neq0$；$H'=0$ 只能来自 $\\cos\\frac t2=0$。", "Since $H>1$, the factor $\\frac12(H-1)$ is nonzero; $H'=0$ requires $\\cos\\frac t2=0$."),
              T("在 $0<t<5$ 解得 $t=\\pi$。", "On $0<t<5$ this gives $t=\\pi$."),
              T("看符号：$0<t<\\pi$ 时 $\\cos\\frac t2>0$，$\\pi<t<5$ 时 $\\cos\\frac t2<0$，故先增后减。", "Signs: $\\cos\\frac t2>0$ on $(0,\\pi)$ and $<0$ on $(\\pi,5)$, so $H$ increases then decreases.")
            ],
            work: T("$H'(t)=0\\iff\\cos\\frac t2=0\\iff t=\\pi$; $H'>0$ on $(0,\\pi)$, $H'<0$ on $(\\pi,5)$ $\\Rightarrow$ relative maximum.", "$H'(t)=0\\iff\\cos\\frac t2=0\\iff t=\\pi$; $H'>0$ on $(0,\\pi)$, $H'<0$ on $(\\pi,5)$ $\\Rightarrow$ relative maximum."),
            pitfalls: [T("只写 $t=\\pi$ 不写符号变化；把 $H=1$ 当作临界条件。", "Stating $t=\\pi$ without sign evidence; using $H=1$ as the critical condition.")],
            scoring: [T("考虑 $H'$ 符号 1 分；指出 $t=\\pi$ 1 分；符号变化 + 极大结论 1 分。", "Considers sign of $H'$: 1; identifies $t=\\pi$: 1; sign change with maximum: 1.")]
          },
          {
            label: "(c)", points: 5,
            task: T("用分离变量求满足 $H(0)=4$ 的特解。", "Use separation of variables to find the particular solution with $H(0)=4$."),
            approach: [
              T("分离：$\\frac{2}{H-1}\\,dH=\\cos\\frac t2\\,dt$，两边同时积分。", "Separate: $\\frac{2}{H-1}\\,dH=\\cos\\frac t2\\,dt$, then integrate both sides."),
              T("左边 $2\\ln|H-1|$，右边 $2\\sin\\frac t2+C$；别漏掉右边的系数 2。", "Left side $2\\ln|H-1|$, right side $2\\sin\\frac t2+C$; do not lose the factor 2."),
              T("因为 $H>1$，去绝对值；代 $H(0)=4$ 得 $\\ln3$ 的常数，再解出 $H$。", "Since $H>1$, drop the absolute value; $H(0)=4$ gives the $\\ln3$ constant, then solve for $H$.")
            ],
            work: T("$2\\ln|H-1|=2\\sin\\frac t2+C\\Rightarrow\\ln(H-1)=\\sin\\frac t2+\\ln3\\Rightarrow H(t)=1+3e^{\\sin(t/2)}$", "$2\\ln|H-1|=2\\sin\\frac t2+C\\Rightarrow\\ln(H-1)=\\sin\\frac t2+\\ln3\\Rightarrow H(t)=1+3e^{\\sin(t/2)}$"),
            pitfalls: [T("漏掉分离时的 2；保留 $|H-1|$ 后不做 $H>1$ 的讨论；忘写 $+1$。", "Dropping the factor 2; keeping $|H-1|$ without using $H>1$; forgetting the $+1$.")],
            scoring: [T("分离变量 1；左边原函数 1；右边原函数 1；常数与初值 1；解出 $H$ 1。", "Separation: 1; left antiderivative: 1; right antiderivative: 1; constant with initial condition: 1; solve for $H$: 1.")]
          }
        ],
        takeaway: T("微分方程题的分大多在过程：分离、两边积分、代初值、解出函数，四步各写一行。", "Most DE points are for process: separate, integrate both sides, apply the initial condition, solve for the function — one line each.")
      },

      {
        n: 4,
        section: T("Part B · 不可用计算器", "Part B · no calculator"),
        points: 9,
        topics: T("累积函数 · FTC · 导数关系 · 图像信息读取", "Accumulation · FTC · derivative relationships · reading a graph"),
        prompt: T(
          "$f$ 在 $[-6,7]$ 可导，$x=-2$ 处水平切线，$0\\le x\\le7$ 为直线；第二象限区域 $R$ 面积为 12。定义 $g(x)=\\int_0^x f(t)\\,dt$。",
          "$f$ is differentiable on $[-6,7]$, has a horizontal tangent at $x=-2$, and is linear on $0\\le x\\le7$. Region $R$ in Quadrant II has area 12. Let $g(x)=\\int_0^x f(t)\\,dt$."
        ),
        parts: [
          {
            label: "(a)", points: 3,
            task: T("求 $g(-6),g(4),g(6)$。", "Find $g(-6)$, $g(4)$, and $g(6)$."),
            approach: [
              T("$g(-6)=\\int_0^{-6}f=-\\int_{-6}^{0}f=-12$：区域在 $x$ 轴上方，所以带负号。", "$g(-6)=\\int_0^{-6}f=-\\int_{-6}^{0}f=-12$; the region lies above the $x$-axis, so the sign is negative."),
              T("$0\\le x\\le7$ 上直线过 $(0,2)$ 与 $(6,-1)$，故 $f(x)=2-\\frac x2$。", "On $0\\le x\\le7$ the line through $(0,2)$ and $(6,-1)$ gives $f(x)=2-\\frac x2$."),
              T("对这条直线直接算定积分，或数三角形面积。", "Integrate this line directly, or count signed triangle areas.")
            ],
            work: T("$g(-6)=-12$, $g(4)=\\int_0^4(2-\\frac t2)dt=4$, $g(6)=\\int_0^6(2-\\frac t2)dt=3$", "$g(-6)=-12$, $g(4)=\\int_0^4(2-\\frac t2)dt=4$, $g(6)=\\int_0^6(2-\\frac t2)dt=3$"),
            pitfalls: [T("把面积 12 直接写成 $g(-6)=12$；用梯形公式但高取错。", "Writing $g(-6)=12$ from the area; using the wrong height in a trapezoid.")],
            scoring: [T("三个值各 1 分。", "One point for each value.")]
          },
          {
            label: "(b)", points: 2,
            task: T("求 $0\\le x\\le6$ 上 $g$ 的所有临界点，说明理由。", "Find all critical points of $g$ on $0\\le x\\le6$; justify."),
            approach: [
              T("由 FTC，$g'(x)=f(x)$；临界点看 $f$ 的零点，不是 $f'$ 的零点。", "By FTC, $g'(x)=f(x)$; look for zeros of $f$, not of $f'$."),
              T("直线上 $f(x)=2-\\frac x2=0$ 得 $x=4$。", "On the line, $f(x)=2-\\frac x2=0$ gives $x=4$.")
            ],
            work: T("$g'(x)=f(x)=0\\iff x=4$, so the only critical point is $x=4$.", "$g'(x)=f(x)=0\\iff x=4$, so the only critical point is $x=4$."),
            pitfalls: [T("把 $x=-2$ 的水平切线当成 $g$ 的临界点；写成 $g'=f'$。", "Treating the horizontal tangent at $x=-2$ as a critical point of $g$; writing $g'=f'$.")],
            scoring: [T("FTC $g'=f$ 1 分；$x=4$ 加理由 1 分。", "FTC $g'=f$: 1; $x=4$ with reason: 1.")]
          },
          {
            label: "(c)", points: 4,
            task: T("$h(x)=\\int_{-6}^{x}f'(t)\\,dt$，求 $h(6),h'(6),h''(6)$。", "Let $h(x)=\\int_{-6}^{x}f'(t)\\,dt$. Find $h(6)$, $h'(6)$, and $h''(6)$."),
            approach: [
              T("FTC 给出 $h(x)=f(x)-f(-6)$，图上 $f(-6)=0.5$。", "FTC gives $h(x)=f(x)-f(-6)$, and the graph shows $f(-6)=0.5$."),
              T("再求两次导：$h'=f$，$h''=f'$；$[0,7]$ 上 $f$ 是直线，所以斜率恒为 $-\\frac12$。", "Differentiate twice: $h'=f$, $h''=f'$; since $f$ is linear on $[0,7]$, its slope is $-\\frac12$.")
            ],
            work: T("$h(6)=f(6)-f(-6)=-1-0.5=-1.5$, $h'(6)=f'(6)=-\\frac12$, $h''(6)=f''(6)=0$", "$h(6)=f(6)-f(-6)=-1-0.5=-1.5$, $h'(6)=f'(6)=-\\frac12$, $h''(6)=f''(6)=0$"),
            pitfalls: [T("以为 $h''$ 是 $f''$ 且不为 0；忘记减 $f(-6)$。", "Assuming $h''=f''$ is nonzero; forgetting to subtract $f(-6)$.")],
            scoring: [T("FTC 求 $h(6)$ 1 分；$h(6)$ 1 分；$h'(6)$ 1 分；$h''(6)$ 1 分。", "FTC for $h(6)$: 1; $h(6)$: 1; $h'(6)$: 1; $h''(6)$: 1.")]
          }
        ],
        takeaway: T("看到 $g(x)=\\int_a^x f$，立刻写 $g'=f$；看到 $h(x)=\\int_a^x f'$，立刻写 $h=f-f(a)$。", "If $g(x)=\\int_a^x f$, write $g'=f$; if $h(x)=\\int_a^x f'$, write $h=f-f(a)$.")
      },

      {
        n: 5,
        section: T("Part B · 不可用计算器", "Part B · no calculator"),
        points: 9,
        topics: T("弧长积分 · 积分解释 · 欧拉法 · 分部积分", "Arc length · interpreting an integral · Euler's method · integration by parts"),
        prompt: T(
          "$f$ 二阶可导，$f(0)=0$，且 $f'(0)=5,\ f'(\\pi)=6,\ f'(2\\pi)=0$。",
          "$f$ is twice differentiable with $f(0)=0$, $f'(0)=5$, $f'(\\pi)=6$, and $f'(2\\pi)=0$."
        ),
        parts: [
          {
            label: "(a)", points: 2,
            task: T("$h(x)=\\int_0^x\\sqrt{1+[f'(t)]^2}\\,dt$，求 $h'(\\pi)$。", "Let $h(x)=\\int_0^x\\sqrt{1+[f'(t)]^2}\\,dt$. Find $h'(\\pi)$."),
            approach: [
              T("FTC 直接把上限代进被积函数：$h'(x)=\\sqrt{1+[f'(x)]^2}$。", "FTC plugs the upper limit into the integrand: $h'(x)=\\sqrt{1+[f'(x)]^2}$."),
              T("表中 $f'(\\pi)=6$，代入得 $\\sqrt{37}$。", "From the table $f'(\\pi)=6$, so the value is $\\sqrt{37}$.")
            ],
            work: T("$h'(\\pi)=\\sqrt{1+6^2}=\\sqrt{37}$", "$h'(\\pi)=\\sqrt{1+6^2}=\\sqrt{37}$"),
            pitfalls: [T("把 $f'$ 当成 $f$；忘记根号或对 $6$ 再求导。", "Using $f$ instead of $f'$; forgetting the square root or differentiating 6 again.")],
            scoring: [T("FTC 1 分；答案 1 分。", "FTC: 1; answer: 1.")]
          },
          {
            label: "(b)", points: 2,
            task: T("$\\int_0^\\pi\\sqrt{1+[f'(x)]^2}\\,dx$ 描述了 $f$ 图像的什么信息？", "What does $\\int_0^\\pi\\sqrt{1+[f'(x)]^2}\\,dx$ tell you about the graph of $f$?"),
            approach: [
              T("认公式：$\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx$ 是弧长。", "Recognize $\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx$ as arc length."),
              T("区间必须写清楚：是 $[0,\\pi]$ 上从 $(0,0)$ 到 $(\\pi,6)$ 的那段曲线。", "Name the interval: the arc of $f$ from $(0,0)$ to $(\\pi,6)$ on $[0,\\pi]$.")
            ],
            work: T("它是 $y=f(x)$ 在 $0\\le x\\le\\pi$ 上的弧长（从 $(0,0)$ 到 $(\\pi,6)$）。", "It is the arc length of $y=f(x)$ on $0\\le x\\le\\pi$, from $(0,0)$ to $(\\pi,6)$."),
            pitfalls: [T("只写「长度」不说区间；说成曲线下的面积。", "Saying 'length' without the interval; calling it the area under the curve.")],
            scoring: [T("指出是 $f$ 的弧长 1 分；区间 $[0,\\pi]$ 1 分。", "Arc length of $f$: 1; interval $[0,\\pi]$: 1.")]
          },
          {
            label: "(c)", points: 2,
            task: T("从 $x=0$ 出发用两步等长欧拉法近似 $f(2\\pi)$。", "Use Euler's method from $x=0$ with two equal steps to approximate $f(2\\pi)$."),
            approach: [
              T("步长 $h=\\pi$，两点是 $x=0,\\pi,2\\pi$。", "Step size $h=\\pi$, giving $x=0,\\pi,2\\pi$."),
              T("每步用当前点的斜率：$y_{k}=y_{k-1}+f'(x_{k-1})\\cdot\\pi$。", "Each step uses the slope at the current point: $y_{k}=y_{k-1}+f'(x_{k-1})\\cdot\\pi$."),
              T("第二步必须 import 第一步算出的 $5\\pi$，不要再从头算。", "The second step must reuse the computed $5\\pi$, not restart from zero.")
            ],
            work: T("$f(\\pi)\\approx0+5\\pi=5\\pi$, $f(2\\pi)\\approx5\\pi+6\\pi=11\\pi$", "$f(\\pi)\\approx0+5\\pi=5\\pi$, $f(2\\pi)\\approx5\\pi+6\\pi=11\\pi$"),
            pitfalls: [T("只走一步；第二步用 $f'(0)$ 而不是 $f'(\\pi)$；把 $f'(2\\pi)=0$ 提前用掉。", "Taking only one step; using $f'(0)$ in step two; prematurely using $f'(2\\pi)=0$.")],
            scoring: [T("两步欧拉 setup 1 分；$11\\pi$ 1 分。", "Two-step Euler setup: 1; $11\\pi$: 1.")]
          },
          {
            label: "(d)", points: 3,
            task: T("求 $\\int (t+5)\\cos\\frac t4\\,dt$。", "Evaluate $\\int (t+5)\\cos\\frac t4\\,dt$."),
            approach: [
              T("分部积分：取 $u=t+5$，$dv=\\cos\\frac t4\\,dt$，则 $du=dt$，$v=4\\sin\\frac t4$。", "Integration by parts: $u=t+5$, $dv=\\cos\\frac t4\\,dt$, so $du=dt$ and $v=4\\sin\\frac t4$."),
              T("得到 $uv-\\int v\\,du=4(t+5)\\sin\\frac t4-4\\int\\sin\\frac t4\\,dt$。", "This gives $uv-\\int v\\,du=4(t+5)\\sin\\frac t4-4\\int\\sin\\frac t4\\,dt$."),
              T("最后一项再积一次是 $+16\\cos\\frac t4$，别漏常数 $C$。", "The remaining integral is $+16\\cos\\frac t4$; do not forget $+C$.")
            ],
            work: T("$\\int (t+5)\\cos\\frac t4\\,dt=4(t+5)\\sin\\frac t4+16\\cos\\frac t4+C$", "$\\int (t+5)\\cos\\frac t4\\,dt=4(t+5)\\sin\\frac t4+16\\cos\\frac t4+C$"),
            pitfalls: [T("把 $v$ 写成 $\\frac14\\sin\\frac t4$；分部后符号搞反；漏 $C$。", "Writing $v=\\frac14\\sin\\frac t4$; flipping the sign after IBP; omitting $C$.")],
            scoring: [T("选对 $u,dv$ 1 分；分部式 1 分；答案 1 分。", "Correct $u,dv$: 1; IBP expression: 1; answer: 1.")]
          }
        ],
        takeaway: T("这三问都在考「认公式 + 写清对象」：弧长、欧拉的当前斜率、分部积分的 $u$ 与 $dv$。", "These parts reward recognizing a formula and naming the object: arc length, the current Euler slope, and the chosen $u$ and $dv$.")
      },

      {
        n: 6,
        section: T("Part B · 不可用计算器", "Part B · no calculator"),
        points: 9,
        topics: T("级数收敛判别 · 交错级数误差 · 幂级数求导 · 比值判别", "Convergence tests · alternating series error · differentiating power series · ratio test"),
        prompt: T(
          "$f(x)=\\sum_{n=1}^{\\infty}\\frac{(n+1)x^n}{n^2 6^n}$ 收敛到 $f(x)$，收敛半径为 6。",
          "$f(x)=\\sum_{n=1}^{\\infty}\\frac{(n+1)x^n}{n^2 6^n}$ converges to $f(x)$ with radius of convergence 6."
        ),
        parts: [
          {
            label: "(a)", points: 2,
            task: T("判断 $x=6$ 处级数收敛还是发散，给理由。", "Determine whether the series converges at $x=6$; justify."),
            approach: [
              T("代入 $x=6$：$6^n$ 抵消，得到 $\\sum\\frac{n+1}{n^2}$。", "Substitute $x=6$: the $6^n$ cancels, leaving $\\sum\\frac{n+1}{n^2}$."),
              T("比较法：$\\frac{n+1}{n^2}>\\frac1n$，调和级数发散，所以原级数发散。", "Compare: $\\frac{n+1}{n^2}>\\frac1n$; the harmonic series diverges, so this series diverges.")
            ],
            work: T("$\\sum_{n=1}^{\\infty}\\frac{n+1}{n^2}$ diverges by comparison with $\\sum\\frac1n$.", "$\\sum_{n=1}^{\\infty}\\frac{n+1}{n^2}$ diverges by comparison with $\\sum\\frac1n$."),
            pitfalls: [T("把 $x=6$ 当成端点就一定收敛；只写「发散」不写比较对象。", "Assuming endpoint convergence automatically; stating 'diverges' without a comparison.")],
            scoring: [T("代入后的通项 1 分；比较调和级数并得出发散 1 分。", "Correct term at $x=6$: 1; comparison with harmonic and divergence: 1.")]
          },
          {
            label: "(b)", points: 2,
            task: T("$S_3=-\\frac{125}{144}$，证明 $|f(-3)-S_3|<\\frac1{50}$。", "Given $S_3=-\\frac{125}{144}$, show $|f(-3)-S_3|<\\frac1{50}$."),
            approach: [
              T("代入 $x=-3$ 得 $\\sum\\frac{n+1}{n^2}(-\\frac12)^n$：交错且绝对值递减趋于 0。", "At $x=-3$ the series is $\\sum\\frac{n+1}{n^2}(-\\frac12)^n$: alternating with decreasing magnitude tending to 0."),
              T("交错级数误差 ≤ 下一项绝对值 $|a_4|=\\frac{5}{4^2}(\\frac12)^4=\\frac5{256}$。", "Alternating error ≤ the first omitted term: $|a_4|=\\frac{5}{4^2}(\\frac12)^4=\\frac5{256}$."),
              T("$\\frac5{256}<\\frac1{50}$，结论成立。", "$\\frac5{256}<\\frac1{50}$, so the bound follows.")
            ],
            work: T("$|f(-3)-S_3|\\le|a_4|=\\frac5{256}<\\frac1{50}$", "$|f(-3)-S_3|\\le|a_4|=\\frac5{256}<\\frac1{50}$"),
            pitfalls: [T("用 $a_3$ 而不是 $a_4$；忘记验证交错且递减；$\\frac5{256}$ 算错。", "Using $a_3$ instead of $a_4$; skipping the alternating/decreasing check; miscomputing $\\frac5{256}$.")],
            scoring: [T("写出第 4 项 1 分；交错误差界 + 比较 1 分。", "Fourth term: 1; alternating error bound with comparison: 1.")]
          },
          {
            label: "(c)", points: 2,
            task: T("求 $f'$ 的 Maclaurin 级数通项与收敛半径。", "Find the general term of the Maclaurin series for $f'$ and its radius of convergence."),
            approach: [
              T("逐项求导：$\\frac{d}{dx}x^n=nx^{n-1}$，得到 $\\frac{(n+1)x^{n-1}}{n6^n}$。", "Differentiate term by term: $\\frac{d}{dx}x^n=nx^{n-1}$, giving $\\frac{(n+1)x^{n-1}}{n6^n}$."),
              T("幂级数逐项求导不改变收敛半径，仍是 6；也可用比值判别再算一次。", "Term-by-term differentiation preserves radius, so it is still 6; the ratio test confirms it.")
            ],
            work: T("$f'(x)=\\sum_{n=1}^{\\infty}\\frac{(n+1)x^{n-1}}{n6^n}$, radius $R=6$", "$f'(x)=\\sum_{n=1}^{\\infty}\\frac{(n+1)x^{n-1}}{n6^n}$, radius $R=6$"),
            pitfalls: [T("忘记约掉 $n$；把半径写成 $6n$ 或 3。", "Forgetting to cancel $n$; reporting $6n$ or 3 as the radius.")],
            scoring: [T("通项 1 分；半径 6 1 分。", "General term: 1; radius 6: 1.")]
          },
          {
            label: "(d)", points: 3,
            task: T("$g(x)=\\sum_{n=1}^{\\infty}\\frac{(x+1)^{2n}}{n^2 3^n}$，用比值判别求收敛半径。", "For $g(x)=\\sum_{n=1}^{\\infty}\\frac{(x+1)^{2n}}{n^2 3^n}$, use the ratio test to find the radius."),
            approach: [
              T("写 $\\left|\\frac{a_{n+1}}{a_n}\\right|=\\left|\\frac{(x+1)^2}{3}\\cdot\\frac{n^2}{(n+1)^2}\\right|$。", "Form $\\left|\\frac{a_{n+1}}{a_n}\\right|=\\left|\\frac{(x+1)^2}{3}\\cdot\\frac{n^2}{(n+1)^2}\\right|$."),
              T("取极限得 $\\frac{(x+1)^2}{3}<1$，所以 $|x+1|<\\sqrt3$。", "The limit gives $\\frac{(x+1)^2}{3}<1$, hence $|x+1|<\\sqrt3$."),
              T("中心是 $x=-1$，半径是 $\\sqrt3$，不是 3。", "The center is $x=-1$ and the radius is $\\sqrt3$, not 3.")
            ],
            work: T("$\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|=\\frac{(x+1)^2}{3}<1\\Rightarrow |x+1|<\\sqrt3$, so $R=\\sqrt3$", "$\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|=\\frac{(x+1)^2}{3}<1\\Rightarrow |x+1|<\\sqrt3$, so $R=\\sqrt3$"),
            pitfalls: [T("忘记是 $(x+1)^{2n}$，把半径写成 3；没取绝对值。", "Ignoring the $(x+1)^{2n}$ and reporting radius 3; omitting absolute values.")],
            scoring: [T("比值式 1 分；极限 1 分；半径 $\\sqrt3$ 1 分。", "Ratio setup: 1; limit: 1; radius $\\sqrt3$: 1.")]
          }
        ],
        takeaway: T("级数题三板斧：端点先代入、交错看误差界、幂级数比值别忘了 $(x+1)^{2n}$ 带来的平方根。", "Series toolkit: substitute at endpoints first, use the alternating error bound, and remember $(x+1)^{2n}$ produces a square root in the radius.")
      }
    ],

    /* 官方样题：AP Calculus AB and BC Course and Exam Description（2020，2026-27 修订）
     * 第 203–211 页的 22 道选择题；答案逐题对照 CED 第 216 页官方答案表。
     * 题干意译，解析与干扰项分析为独立撰写的备考笔记。 */
    mcq: {
      meta: {
        title: T("AP Calculus BC 选择题精讲 · 官方样题 22 题", "AP Calculus BC MCQ Walkthrough · 22 official sample questions"),
        subtitle: T("College Board CED 样题 · 练「怎么排除」而不只是算答案", "Official CED sample questions · practise elimination, not just computation"),
        note: T(
          "题目按官方样题意译整理；解析与干扰项分析是独立备考笔记，答案对照 CED 官方答案表。现行考试：Part A 29 题 62 分钟（无计算器）、Part B 13 题 38 分钟（可用计算器）。",
          "Questions are paraphrased from the official CED samples. Walkthroughs and distractor notes are independent study aids; answers follow the CED answer key. Current exam: Part A 29 questions / 62 minutes (no calculator), Part B 13 questions / 38 minutes (calculator)."
        ),
        sources: [
          { label: T("官方 CED（样题与答案表）", "Official CED (questions + answer key)"), url: "https://apcentral.collegeboard.org/media/pdf/ap-calculus-ab-and-bc-course-and-exam-description.pdf" },
          { label: T("2026-27 修订说明", "2026-27 clarifications"), url: "https://apcentral.collegeboard.org/media/pdf/ap-calculus-ab-bc-course-and-exam-description-clarifications.pdf" }
        ]
      },

      strategies: [
        {
          title: T("先写式子，再按计算器", "Set up first, calculate second"),
          body: T("选择题只收最终选项，但出错往往出在式子摆错。先在草稿上写 $\\int_a^b$、$F(b)=F(a)+\\int F'$ 或导数公式，再代入数字；这样检查时只看结构就能抓错。", "Only the final choice is graded, but most slips happen in the setup. Write the integral, accumulation formula, or derivative rule on scratch paper before substituting numbers, so a quick structural check can catch errors.")
        },
        {
          title: T("先看选项，再决定算多细", "Read the choices before computing"),
          body: T("四个选项本身就是提示：量纲不对、符号不对、端点没挪、少乘一个链法则因子的，通常一眼就能删。剩下两个再用精确计算分胜负。", "The four choices are hints: wrong units, wrong sign, wrong endpoint, or a missing chain-rule factor can often be eliminated on sight. Save precise computation for the final two.")
        },
        {
          title: T("图像题先读轴、开闭点和左右侧", "Graph questions: axes, open dots, one-sided limits"),
          body: T("实心点是函数值，空心点只影响极限。题目写 $x\\to1^+$ 就只看右边，另一侧的实心点再醒目也无关。", "A filled dot is the function value; an open dot only matters for limits. If the question says $x\\to1^+$, read the right-hand branch only—the dot on the other side is irrelevant.")
        },
        {
          title: T("表格题先写公式，再挑两列代值", "Table questions: formula first, then two columns"),
          body: T("表格只给 $f$、$f'$ 或 $f''$ 的零散值。先写出 $h'=f'g+fg'$ 这类公式，再去表里逐项找数；别凭「看起来在增」猜 $f''$ 的符号。", "Tables give scattered values of $f$, $f'$, or $f''$. Write the formula first, e.g. $h'=f'g+fg'$, then look up each factor. Do not guess the sign of $f''$ from an 'increasing-looking' table.")
        },
        {
          title: T("级数题先跑第 $n$ 项检验", "Series: run the nth-term test first"),
          body: T("只要 $a_n\\not\\to0$ 就立刻判发散，别急着做比值或积分判别。条件收敛要同时验证「原级数收敛」与「绝对值级数发散」，缺一不可。", "If $a_n\\not\\to0$, declare divergence immediately. Conditional convergence requires both convergence of the alternating series and divergence of the absolute series—one check alone is not enough.")
        },
        {
          title: T("按两遍法控制时间", "Use a two-pass strategy"),
          body: T("Part A 平均约 2 分 8 秒一题，Part B 约 2 分 55 秒一题。第一遍只做 30 秒内有思路的题；卡住就标记跳过，第二遍再啃。猜也别空着——选择题不倒扣。", "Budget about 2 min 8 sec per Part A question and 2 min 55 sec per Part B question. On the first pass, answer anything you can frame in 30 seconds; flag and skip the rest. Never leave a blank—there is no guessing penalty.")
        }
      ],

      questions: [
        {
          n: 1, section: T("Part A · 无计算器 (AB/BC)", "Part A · no calculator (AB/BC)"),
          unit: "U1", topic: T("极限 · 三角恒等式", "Limits · trig identity"),
          prompt: T("求 $\\lim_{x\\to0}\\frac{1-\\cos^2(2x)}{(2x)^2}$。", "Evaluate $\\lim_{x\\to0}\\frac{1-\\cos^2(2x)}{(2x)^2}$."),
          choices: [
            { key: "A", text: T("$0$", "$0$") },
            { key: "B", text: T("$\\frac14$", "$\\frac14$") },
            { key: "C", text: T("$\\frac12$", "$\\frac12$") },
            { key: "D", text: T("$1$", "$1$") }
          ],
          answer: "D",
          approach: [
            T("用 $1-\\cos^2 u=\\sin^2 u$，原式变成 $\\lim_{x\\to0}\\frac{\\sin^2(2x)}{(2x)^2}$。", "Use $1-\\cos^2 u=\\sin^2 u$ to get $\\lim_{x\\to0}\\frac{\\sin^2(2x)}{(2x)^2}$."),
            T("令 $u=2x$，标准极限 $\\frac{\\sin u}{u}\\to1$，平方后仍是 $1$。", "Let $u=2x$. Since $\\frac{\\sin u}{u}\\to1$, its square also tends to $1$.")
          ],
          traps: [
            T("A：直接代入得 $\\frac00$，不能当答案。", "A: direct substitution gives $\\frac00$, not a value."),
            T("B/C：把 $\\sin(2x)\\sim2x$ 记成 $\\sin(2x)\\sim x$，或忘记整体平方。", "B/C: recalling $\\sin(2x)\\sim x$, or forgetting to square the ratio.")
          ],
          pitfalls: [T("$1-\\cos^2$ 别写成 $1+\\cos^2$；分母是 $(2x)^2$ 不是 $2x^2$。", "Do not turn $1-\\cos^2$ into $1+\\cos^2$; the denominator is $(2x)^2$, not $2x^2$.")],
          takeaway: T("先恒等变形凑出标准极限的形状，再套 $\\frac{\\sin u}{u}\\to1$。", "First reshape into a standard limit, then apply $\\frac{\\sin u}{u}\\to1$.")
        },
        {
          n: 2, section: T("Part A · 无计算器 (AB/BC)", "Part A · no calculator (AB/BC)"),
          unit: "U2", topic: T("分段函数 · 可导性", "Piecewise functions · differentiability"),
          prompt: T("$x<-1$ 时 $f(x)=\\frac2x$；$-1\\le x\\le2$ 时 $f(x)=x^2-3$；$x>2$ 时 $f(x)=4x-3$。$f$ 在哪些 $x$ 处不可导？", "For $x<-1$, $f(x)=\\frac2x$; for $-1\\le x\\le2$, $f(x)=x^2-3$; for $x>2$, $f(x)=4x-3$. Where is $f$ not differentiable?"),
          choices: [
            { key: "A", text: T("只有 $x=-1$", "Only $x=-1$") },
            { key: "B", text: T("只有 $x=2$", "Only $x=2$") },
            { key: "C", text: T("$x=-1$ 和 $x=-2$", "Both $x=-1$ and $x=-2$") },
            { key: "D", text: T("处处可导", "Differentiable for all $x$") }
          ],
          answer: "B",
          approach: [
            T("分段内部都是多项式或有理函数，只需查接缝 $x=-1$ 与 $x=2$。", "Each piece is smooth inside; only the seams $x=-1$ and $x=2$ need checking."),
            T("$x=-1$：左极限 $-2$，函数值 $-2$；左导数 $-\\frac2{x^2}=-2$，右导数 $2x=-2$，可导。", "At $x=-1$: both one-sided limits and function value are $-2$; left derivative $-\\frac2{x^2}=-2$, right derivative $2x=-2$. Differentiable."),
            T("$x=2$：左侧 $f(2)=1$，右侧极限 $4(2)-3=5$，不连续，因此不可导。", "At $x=2$: $f(2)=1$ but the right-hand limit is $4(2)-3=5$. Discontinuous, hence not differentiable.")
          ],
          traps: [
            T("A：只验了 $x=-1$ 的导数相等，漏看 $x=2$ 的跳跃。", "A: checked the matching derivatives at $x=-1$ but missed the jump at $x=2$."),
            T("C：把「导数为 0 的点」和「不可导的点」混为一谈。", "C: confused zeros of the derivative with points of non-differentiability.")
          ],
          pitfalls: [T("可导必连续：先查连续性，连续再查左右导数，顺序不能反。", "Differentiability implies continuity: check continuity first, then one-sided derivatives.")],
          takeaway: T("分段接缝三件套：左极限、右极限、函数值；少一项都可能误判。", "At a seam, check left limit, right limit, and function value—missing any one can flip the answer.")
        },
        {
          n: 3, section: T("Part A · 无计算器 (AB/BC)", "Part A · no calculator (AB/BC)"),
          unit: "U2", topic: T("乘积法则 · 表格代值", "Product rule · table lookup"),
          prompt: T("表格给出 $f(1)=2,\\,f'(1)=-4,\\,g(1)=-5,\\,g'(1)=3$。若 $h(x)=f(x)g(x)+2g(x)$，求 $h'(1)$。", "A table gives $f(1)=2,\\,f'(1)=-4,\\,g(1)=-5,\\,g'(1)=3$. If $h(x)=f(x)g(x)+2g(x)$, find $h'(1)$."),
          choices: [
            { key: "A", text: T("$32$", "$32$") },
            { key: "B", text: T("$30$", "$30$") },
            { key: "C", text: T("$-6$", "$-6$") },
            { key: "D", text: T("$-16$", "$-16$") }
          ],
          answer: "A",
          approach: [
            T("先求导：$h'=f'g+fg'+2g'$，常数 2 要跟着求导。", "Differentiate first: $h'=f'g+fg'+2g'$; the constant factor 2 stays."),
            T("代入 $x=1$：$(-4)(-5)+2(3)+2(3)=20+6+6=32$。", "At $x=1$: $(-4)(-5)+2(3)+2(3)=20+6+6=32$.")
          ],
          traps: [
            T("B：漏掉 $+2g'$，或把 $2g$ 当成常数。", "B: dropped $+2g'$ or treated $2g$ as constant."),
            T("D：把 $f'(1)$ 当作 $f(1)$，乘积项算成 $2(-5)$。", "D: used $f'(1)$ where $f(1)$ belongs, giving $2(-5)$.")
          ],
          pitfalls: [T("表格题最容易「看到数就代」；先把公式写完整再查表。", "Table questions punish plugging numbers too early; finish the formula before looking up values.")],
          takeaway: T("乘积法则四项别漏：前导后 + 前 + 后导，再加常数倍那一项。", "Keep all product-rule terms: derivative of first times second, first times derivative of second, plus the constant-multiple term.")
        },
        {
          n: 4, section: T("Part A · 无计算器 (AB/BC)", "Part A · no calculator (AB/BC)"),
          unit: "U3", topic: T("隐函数求导", "Implicit differentiation"),
          prompt: T("若 $x^3-2xy+3y^2=7$，求 $\\frac{dy}{dx}$。", "If $x^3-2xy+3y^2=7$, find $\\frac{dy}{dx}$."),
          choices: [
            { key: "A", text: T("$\\frac{3x^2+4y}{2x}$", "$\\frac{3x^2+4y}{2x}$") },
            { key: "B", text: T("$\\frac{3x^2-2y}{2x-6y}$", "$\\frac{3x^2-2y}{2x-6y}$") },
            { key: "C", text: T("$\\frac{3x^2}{2x-6y}$", "$\\frac{3x^2}{2x-6y}$") },
            { key: "D", text: T("$\\frac{3x^2}{2-6y}$", "$\\frac{3x^2}{2-6y}$") }
          ],
          answer: "B",
          approach: [
            T("逐项求导：$3x^2-2(y+xy')+6yy'=0$。", "Differentiate term by term: $3x^2-2(y+xy')+6yy'=0$."),
            T("收集 $y'$：$(6y-2x)y'=2y-3x^2$，所以 $y'=\\frac{3x^2-2y}{2x-6y}$。", "Collect $y'$: $(6y-2x)y'=2y-3x^2$, hence $y'=\\frac{3x^2-2y}{2x-6y}$.")
          ],
          traps: [
            T("C：把 $-2xy$ 误当成 $-2y$，漏掉乘积法则里的 $-2xy'$。", "C: treated $-2xy$ as $-2y$, losing the $-2xy'$ product-rule term."),
            T("A：移项时符号弄反，分母缺了 $-6y$。", "A: sign error when collecting terms; denominator lost $-6y$.")
          ],
          pitfalls: [T("$x$ 和 $y$ 混在一起时，别先解出 $y$；直接对 $x$ 求导并收集 $y'$。", "Do not solve for $y$ first; differentiate with respect to $x$ and collect $y'$.")],
          takeaway: T("隐函数求导 = 乘积法则 + 链式法则 + 移项，最后检查分母符号。", "Implicit differentiation = product rule + chain rule + algebra; check the denominator sign at the end.")
        },
        {
          n: 5, section: T("Part A · 无计算器 (AB/BC)", "Part A · no calculator (AB/BC)"),
          unit: "U4", topic: T("相关变化率 · 圆柱体积", "Related rates · cylinder volume"),
          prompt: T("圆柱半径以 $2$ 单位/秒增长，高以 $5$ 单位/秒缩短。用 $r,h$ 表示体积 $V=\\pi r^2h$ 的变化率。", "A cylinder's radius grows at $2$ units/sec and its height shrinks at $5$ units/sec. Express $\\frac{dV}{dt}$ in terms of $r$ and $h$, given $V=\\pi r^2h$."),
          choices: [
            { key: "A", text: T("$-20\\pi r$", "$-20\\pi r$") },
            { key: "B", text: T("$-2\\pi rh$", "$-2\\pi rh$") },
            { key: "C", text: T("$4\\pi rh-5\\pi r^2$", "$4\\pi rh-5\\pi r^2$") },
            { key: "D", text: T("$4\\pi rh+5\\pi r^2$", "$4\\pi rh+5\\pi r^2$") }
          ],
          answer: "C",
          approach: [
            T("对 $V=\\pi r^2h$ 用乘积法则：$\\frac{dV}{dt}=\\pi(2r\\frac{dr}{dt}h+r^2\\frac{dh}{dt})$。", "Apply the product rule: $\\frac{dV}{dt}=\\pi(2r\\frac{dr}{dt}h+r^2\\frac{dh}{dt})$."),
            T("代入 $\\frac{dr}{dt}=2$、$\\frac{dh}{dt}=-5$，得 $4\\pi rh-5\\pi r^2$。", "Substitute $\\frac{dr}{dt}=2$ and $\\frac{dh}{dt}=-5$ to get $4\\pi rh-5\\pi r^2$."),
            T("半径增长贡献为正、高度缩短贡献为负，符号也能自查。", "Growth in radius contributes positively, shrinking height negatively—a sign sanity check.")
          ],
          traps: [
            T("D：忽略「高度 decreasing」的负号。", "D: ignored that the height is decreasing."),
            T("B：把 $r^2$ 直接当成 $r$ 求导。", "B: differentiated $r^2$ as $r$.")
          ],
          pitfalls: [T("题目没给 $r,h$ 的具体值时，答案就该是含 $r,h$ 的式子，不要硬凑数字。", "When no specific $r,h$ are given, the answer is an expression in $r,h$; do not invent numbers.")],
          takeaway: T("相关变化率：先写几何公式，再对时间求导，最后代带符号的速率。", "Related rates: geometry formula first, differentiate with respect to time, then substitute signed rates.")
        },
        {
          n: 6, section: T("Part A · 无计算器 (AB/BC)", "Part A · no calculator (AB/BC)"),
          unit: "U6", topic: T("黎曼和的极限", "Limit of Riemann sums"),
          prompt: T("哪一个极限等于 $\\int_2^6\\sqrt{x}\\,dx$？", "Which limit equals $\\int_2^6\\sqrt{x}\\,dx$?"),
          choices: [
            { key: "A", text: T("$\\lim_{n\\to\\infty}\\sum_{k=1}^n\\frac4n\\sqrt{\\frac{4k}{n}}$", "$\\lim_{n\\to\\infty}\\sum_{k=1}^n\\frac4n\\sqrt{\\frac{4k}{n}}$") },
            { key: "B", text: T("$\\lim_{n\\to\\infty}\\sum_{k=1}^n\\frac6n\\sqrt{\\frac{6k}{n}}$", "$\\lim_{n\\to\\infty}\\sum_{k=1}^n\\frac6n\\sqrt{\\frac{6k}{n}}$") },
            { key: "C", text: T("$\\lim_{n\\to\\infty}\\sum_{k=1}^n\\frac4n\\sqrt{2+\\frac{4k}{n}}$", "$\\lim_{n\\to\\infty}\\sum_{k=1}^n\\frac4n\\sqrt{2+\\frac{4k}{n}}$") },
            { key: "D", text: T("$\\lim_{n\\to\\infty}\\sum_{k=1}^n\\frac4n\\sqrt{2+\\frac{6k}{n}}$", "$\\lim_{n\\to\\infty}\\sum_{k=1}^n\\frac4n\\sqrt{2+\\frac{6k}{n}}$") }
          ],
          answer: "C",
          approach: [
            T("区间长度 $6-2=4$，所以 $\\Delta x=\\frac4n$，立刻删掉 B。", "The interval length is $6-2=4$, so $\\Delta x=\\frac4n$; eliminate B."),
            T("右端点 $x_k=2+k\\Delta x=2+\\frac{4k}{n}$，被积函数是 $\\sqrt{x_k}$，所以选 C。", "Right endpoints are $x_k=2+k\\Delta x=2+\\frac{4k}{n}$, and the integrand is $\\sqrt{x_k}$, giving C.")
          ],
          traps: [
            T("A：把 $x_k$ 写成 $\\frac{4k}{n}$，相当于区间从 0 开始。", "A: wrote $x_k=\\frac{4k}{n}$, which starts the interval at 0."),
            T("D：$\\Delta x$ 和步长里的系数不一致（4 与 6 混用）。", "D: mismatched $\\Delta x$ and the endpoint coefficient (4 vs 6).")
          ],
          pitfalls: [T("右端点从 $k=1$ 开始、左端点从 $k=0$ 开始；看清求和下标。", "Right endpoints start at $k=1$, left endpoints at $k=0$; read the summation index.")],
          takeaway: T("黎曼和三件事：$\\Delta x=\\frac{b-a}{n}$、$x_k=a+k\\Delta x$、函数值 $f(x_k)$。", "Riemann-sum checklist: $\\Delta x=\\frac{b-a}{n}$, $x_k=a+k\\Delta x$, and the value $f(x_k)$.")
        },
        {
          n: 7, section: T("Part A · 无计算器 (AB/BC)", "Part A · no calculator (AB/BC)"),
          unit: "U6", topic: T("微积分基本定理 · 累积函数", "FTC · accumulation function"),
          prompt: T("连续函数 $g$ 的图像在 $[0,8]$ 上于 $[0,1]$、$[3,7]$ 位于 $x$ 轴上方，其余在下方。若 $h(x)=\\int_3^x g(t)\\,dt$，$h$ 在哪些区间递增？", "A continuous function $g$ is above the $x$-axis on $[0,1]$ and $[3,7]$, and below it elsewhere on $[0,8]$. If $h(x)=\\int_3^x g(t)\\,dt$, where is $h$ increasing?"),
          choices: [
            { key: "A", text: T("只有 $[2,5]$", "Only $[2,5]$") },
            { key: "B", text: T("$[1,7]$", "$[1,7]$") },
            { key: "C", text: T("$[0,1]$ 和 $[3,7]$", "$[0,1]$ and $[3,7]$") },
            { key: "D", text: T("$[1,3]$ 和 $[7,8]$", "$[1,3]$ and $[7,8]$") }
          ],
          answer: "C",
          approach: [
            T("由 FTC，$h'(x)=g(x)$，所以 $h$ 递增当且仅当 $g(x)>0$。", "By the FTC, $h'(x)=g(x)$; $h$ increases exactly where $g(x)>0$."),
            T("图中 $g>0$ 在 $[0,1]$ 与 $[3,7]$，下限 3 不影响导数符号。", "The graph shows $g>0$ on $[0,1]$ and $[3,7]$; the lower limit 3 does not affect $h'$.")
          ],
          traps: [
            T("D：把「$g<0$ 的区间」当成 $h$ 递增的区间。", "D: mistaken the intervals where $g<0$ for where $h$ increases."),
            T("A：凭图像整体形状猜区间，没有逐点看 $g$ 的符号。", "A: guessed from the overall shape instead of checking the sign of $g$.")
          ],
          pitfalls: [T("下限是常数 3，不是变量；别写成 $h'=g(x)-g(3)$。", "The lower limit is the constant 3; do not write $h'=g(x)-g(3)$.")],
          takeaway: T("累积函数 $h(x)=\\int_a^x g$ 的增减只看 $g$ 的正负，与下限 $a$ 无关。", "For $h(x)=\\int_a^x g$, monotonicity depends only on the sign of $g$, not on the constant lower limit.")
        },
        {
          n: 8, section: T("Part A · 无计算器 (AB/BC)", "Part A · no calculator (AB/BC)"),
          unit: "U6", topic: T("换元积分 · 根式", "Substitution · radical"),
          prompt: T("求 $\\int\\frac{x}{\\sqrt{1-9x^2}}\\,dx$。", "Evaluate $\\int\\frac{x}{\\sqrt{1-9x^2}}\\,dx$."),
          choices: [
            { key: "A", text: T("$-\\frac19\\sqrt{1-9x^2}+C$", "$-\\frac19\\sqrt{1-9x^2}+C$") },
            { key: "B", text: T("$-\\frac1{18}\\ln\\sqrt{1-9x^2}+C$", "$-\\frac1{18}\\ln\\sqrt{1-9x^2}+C$") },
            { key: "C", text: T("$\\frac13\\arcsin(3x)+C$", "$\\frac13\\arcsin(3x)+C$") },
            { key: "D", text: T("$\\frac{x}{3}\\arcsin(3x)+C$", "$\\frac{x}{3}\\arcsin(3x)+C$") }
          ],
          answer: "A",
          approach: [
            T("令 $u=1-9x^2$，则 $du=-18x\\,dx$，即 $x\\,dx=-\\frac1{18}du$。", "Let $u=1-9x^2$, so $du=-18x\\,dx$ and $x\\,dx=-\\frac1{18}du$."),
            T("原式 $=-\\frac1{18}\\int u^{-1/2}du=-\\frac19u^{1/2}+C=-\\frac19\\sqrt{1-9x^2}+C$。", "The integral becomes $-\\frac1{18}\\int u^{-1/2}du=-\\frac19u^{1/2}+C=-\\frac19\\sqrt{1-9x^2}+C$.")
          ],
          traps: [
            T("B：把幂 $-1/2$ 当成 $-1$ 去取对数。", "B: treated the power $-\\frac12$ as $-1$ and integrated to a logarithm."),
            T("C：这是 $\\int\\frac{1}{\\sqrt{1-9x^2}}dx$ 的结果，分子多了 $x$ 就不对。", "C: that is the result for $\\int\\frac{1}{\\sqrt{1-9x^2}}dx$; the numerator here has an extra $x$.")
          ],
          pitfalls: [T("换元后别漏 $-18$ 这个系数；可以求导验算：$-\\frac19\\cdot\\frac{-18x}{2\\sqrt{1-9x^2}}=\\frac{x}{\\sqrt{1-9x^2}}$。", "Do not lose the $-18$ factor; verify by differentiating to recover the integrand.")],
          takeaway: T("看到「分子是分母内部的导数（差一个常数）」，优先换元而不是套反三角公式。", "When the numerator is (a multiple of) the derivative of the inner expression, substitute instead of reaching for an inverse-trig formula.")
        },
        {
          n: 9, section: T("Part A · 无计算器 (AB/BC)", "Part A · no calculator (AB/BC)"),
          unit: "U7", topic: T("斜率场 · 微分方程识别", "Slope field · identify the DE"),
          prompt: T("斜率场中，水平线段出现在 $y=2$ 与 $y=-2$，且 $y>2$ 时斜率为正、$-2<y<2$ 时为负。它对应哪个微分方程？", "A slope field has horizontal segments at $y=2$ and $y=-2$; slopes are positive for $y>2$ and negative for $-2<y<2$. Which differential equation matches?"),
          choices: [
            { key: "A", text: T("$\\frac{dy}{dx}=\\frac{y-2}{2}$", "$\\frac{dy}{dx}=\\frac{y-2}{2}$") },
            { key: "B", text: T("$\\frac{dy}{dx}=\\frac{y^2-4}{4}$", "$\\frac{dy}{dx}=\\frac{y^2-4}{4}$") },
            { key: "C", text: T("$\\frac{dy}{dx}=\\frac{x-2}{2}$", "$\\frac{dy}{dx}=\\frac{x-2}{2}$") },
            { key: "D", text: T("$\\frac{dy}{dx}=\\frac{x^2-4}{4}$", "$\\frac{dy}{dx}=\\frac{x^2-4}{4}$") }
          ],
          answer: "B",
          approach: [
            T("同一行（固定 $y$）斜率相同，说明右端只含 $y$，先删 C、D。", "Slopes are constant along horizontal rows, so the right side depends only on $y$; eliminate C and D."),
            T("水平线出现在 $y=\\pm2$，只有 $\\frac{y^2-4}{4}$ 在这两处为 0，故选 B。", "Horizontal segments occur at $y=\\pm2$; only $\\frac{y^2-4}{4}$ vanishes at both, so B.")
          ],
          traps: [
            T("A：零斜率只在 $y=2$，解释不了 $y=-2$ 那一行也是水平。", "A: vanishes only at $y=2$, so it cannot explain the horizontal row at $y=-2$."),
            T("C/D：斜率随 $x$ 变化，会得到竖直的「同斜率列」，与图不符。", "C/D: depend on $x$ and would produce columns of equal slope, which the field does not show.")
          ],
          pitfalls: [T("别只检查一条水平线；至少要验证两个不同的 $y$ 值。", "Do not check just one row; verify at least two different $y$ values.")],
          takeaway: T("斜率场识别三步：看是否只依赖 $y$、找零斜率行、再看正负区。", "Slope-field recipe: check $y$-dependence, find zero-slope rows, then verify signs between them.")
        },
        {
          n: 10, section: T("Part A · 无计算器 (AB/BC)", "Part A · no calculator (AB/BC)"),
          unit: "U8", topic: T("横向切片求面积", "Area by horizontal slices"),
          prompt: T("区域 $R$ 由 $x=e^y$、$x=10$、$y=1$、$y=2$ 围成。哪一个式子给出 $R$ 的面积？", "Region $R$ is bounded by $x=e^y$, $x=10$, $y=1$, and $y=2$. Which expression gives its area?"),
          choices: [
            { key: "A", text: T("$\\int_1^2 e^y\\,dy$", "$\\int_1^2 e^y\\,dy$") },
            { key: "B", text: T("$\\int_e^{e^2}\\ln x\\,dx$", "$\\int_e^{e^2}\\ln x\\,dx$") },
            { key: "C", text: T("$\\int_1^2(10-e^y)\\,dy$", "$\\int_1^2(10-e^y)\\,dy$") },
            { key: "D", text: T("$\\int_e^{10}(\\ln x-1)\\,dx$", "$\\int_e^{10}(\\ln x-1)\\,dx$") }
          ],
          answer: "C",
          approach: [
            T("边界给的是 $x=e^y$ 与竖线 $x=10$，横向切片最自然：右边界减左边界 $=10-e^y$。", "With boundaries given as $x=e^y$ and the vertical line $x=10$, horizontal slices are natural: right minus left is $10-e^y$."),
            T("$y$ 从 1 到 2，所以面积 $=\\int_1^2(10-e^y)\\,dy$。", "As $y$ runs from 1 to 2, the area is $\\int_1^2(10-e^y)\\,dy$.")
          ],
          traps: [
            T("A：只积分左边界，忘了减去 $e^y$。", "A: integrated the left boundary alone instead of subtracting $e^y$."),
            T("B/D：用 $x$ 切片时上下界写错，正确竖切要分段。", "B/D: wrong limits for vertical slices; a correct $x$-slice solution needs splitting.")
          ],
          pitfalls: [T("别盲目改成 $x$ 切片；题目给 $x=$ 形式的边界时，横向切片通常更快。", "Do not reflexively switch to $x$-slices; when boundaries are given as $x=$ functions, horizontal slices are usually easier.")],
          takeaway: T("面积题先问「哪条边更好写」：横向切片就是 $\\int(\\text{right}-\\text{left})\\,dy$（右减左）。", "For area, ask which boundaries are easiest: horizontal slices are $\\int(\\text{right}-\\text{left})\\,dy$.")
        },
        {
          n: 11, section: T("Part B · 可用计算器 (AB/BC)", "Part B · calculator allowed (AB/BC)"),
          unit: "U1", topic: T("图像 · 右极限", "Graphs · one-sided limits"),
          prompt: T("函数 $f$ 的图像在 $x=1$ 处：右支趋近空心点 $(1,2)$，实心点在 $(1,-1)$，左支趋近 $-2$。求 $\\lim_{x\\to1^+}f(x)$。", "The graph of $f$ has a right branch approaching an open circle at $(1,2)$, a filled dot at $(1,-1)$, and a left branch approaching $-2$. Find $\\lim_{x\\to1^+}f(x)$."),
          choices: [
            { key: "A", text: T("$-2$", "$-2$") },
            { key: "B", text: T("$-1$", "$-1$") },
            { key: "C", text: T("$2$", "$2$") },
            { key: "D", text: T("极限不存在", "The limit does not exist") }
          ],
          answer: "C",
          approach: [
            T("$x\\to1^+$ 只看 $x>1$ 的分支，沿右支走到空心点，纵坐标是 $2$。", "For $x\\to1^+$, follow only the branch with $x>1$; it approaches the open circle at height $2$."),
            T("空心点不影响极限；实心点 $(1,-1)$ 只是 $f(1)$ 的值。", "The open circle does not block the limit; the filled dot is merely $f(1)$.")
          ],
          traps: [
            T("A：看了左极限；B：把函数值当成极限。", "A: read the left-hand limit; B: confused the function value with the limit."),
            T("D：看到左右极限不同就判「不存在」，但题目只问右极限。", "D: saw unequal two-sided limits and declared DNE, but only the right limit was asked.")
          ],
          pitfalls: [T("上标 $+$ 和 $-$ 决定只看哪一侧；细看题面再动笔。", "The superscript $+$ or $-$ decides which side to read; check the notation before answering.")],
          takeaway: T("右极限看右边、左极限看左边、函数值看实心点——三件事分开看。", "Right limit = right branch, left limit = left branch, function value = filled dot. Keep them separate.")
        },
        {
          n: 12, section: T("Part B · 可用计算器 (AB/BC)", "Part B · calculator allowed (AB/BC)"),
          unit: "U4", topic: T("运动学 · 速度求导", "Kinematics · derivative of velocity"),
          prompt: T("质点速度 $v(t)=1.3t\\ln(0.2t+0.4)$（$t\\ge0$）。求 $t=1.2$ 时的加速度。", "A particle's velocity is $v(t)=1.3t\\ln(0.2t+0.4)$ for $t\\ge0$. Find its acceleration at $t=1.2$."),
          choices: [
            { key: "A", text: T("$-0.580$", "$-0.580$") },
            { key: "B", text: T("$-0.548$", "$-0.548$") },
            { key: "C", text: T("$-0.093$", "$-0.093$") },
            { key: "D", text: T("$0.660$", "$0.660$") }
          ],
          answer: "C",
          approach: [
            T("加速度是 $v'$，对 $1.3t\\ln(0.2t+0.4)$ 用乘积法则：$v'=1.3\\ln(0.2t+0.4)+1.3t\\cdot\\frac{0.2}{0.2t+0.4}$。", "Acceleration is $v'$. Product rule: $v'=1.3\\ln(0.2t+0.4)+1.3t\\cdot\\frac{0.2}{0.2t+0.4}$."),
            T("代入 $t=1.2$：$1.3\\ln(0.64)+\\frac{0.312}{0.64}\\approx-0.580+0.488=-0.093$。", "At $t=1.2$: $1.3\\ln(0.64)+\\frac{0.312}{0.64}\\approx-0.580+0.488=-0.093$.")
          ],
          traps: [
            T("A：只算了 $1.3\\ln(0.64)$，漏掉乘积法则第二项。", "A: computed only $1.3\\ln(0.64)$, omitting the second product-rule term."),
            T("B：内层 $0.2t+0.4$ 的导数漏乘 $0.2$。", "B: forgot the factor $0.2$ from the derivative of $0.2t+0.4$.")
          ],
          pitfalls: [T("计算器题也要写导数式；只按出数字无法在选项接近时判断是哪一步错了。", "Write the derivative even on calculator questions; a bare number cannot tell you which step went wrong when choices are close.")],
          takeaway: T("速度求导得加速度；$t\\ln(at+b)$ 的乘积法则两项都不能丢。", "Differentiate velocity for acceleration; both terms of $\\frac{d}{dt}[t\\ln(at+b)]$ matter.")
        },
        {
          n: 13, section: T("Part B · 可用计算器 (AB/BC)", "Part B · calculator allowed (AB/BC)"),
          unit: "U5", topic: T("平均值定理 · 符号判断", "Mean Value Theorem · sign reasoning"),
          prompt: T("二阶可导函数 $f$ 的 $f'$ 在 $x=-1,0,2,4,5$ 处分别为 $11,9,8,5,2$。哪项必然正确？", "A twice-differentiable $f$ has $f'$ values $11,9,8,5,2$ at $x=-1,0,2,4,5$. Which statement must be true?"),
          choices: [
            { key: "A", text: T("$f$ 在 $-1\\le x\\le5$ 上递增", "$f$ is increasing on $-1\\le x\\le5$") },
            { key: "B", text: T("$f$ 的图像在 $-1<x<5$ 上凹向下", "The graph of $f$ is concave down on $-1<x<5$") },
            { key: "C", text: T("存在 $c\\in(-1,5)$ 使 $f'(c)=-\\frac32$", "There is $c\\in(-1,5)$ with $f'(c)=-\\frac32$") },
            { key: "D", text: T("存在 $c\\in(-1,5)$ 使 $f''(c)=-\\frac32$", "There is $c\\in(-1,5)$ with $f''(c)=-\\frac32$") }
          ],
          answer: "D",
          approach: [
            T("对 $f'$ 在 $[-1,5]$ 上用平均值定理：端点斜率 $=\\frac{f'(5)-f'(-1)}{5-(-1)}=\\frac{2-11}{6}=-\\frac32$。", "Apply the MVT to $f'$ on $[-1,5]$: the endpoint slope is $\\frac{f'(5)-f'(-1)}{5-(-1)}=\\frac{2-11}{6}=-\\frac32$."),
            T("因此存在 $c$ 使 $f''(c)=-\\frac32$；$f$ 二阶可导保证 $f'$ 满足 MVT 条件。", "Hence some $c$ has $f''(c)=-\\frac32$; twice-differentiability gives the MVT hypotheses for $f'$.")
          ],
          traps: [
            T("C：把平均值定理作用在 $f'$ 上得到的 $f''$ 值，误当成 $f'$  itself 的值。", "C: mistook the MVT conclusion about $f''$ for a value of $f'$."),
            T("A：表格里 $f'>0$ 只在采样点成立，不能保证整个区间递增。", "A: $f'>0$ at sample points does not guarantee increase on the whole interval.")
          ],
          pitfalls: [T("「必然成立」型题目只能用定理保证；样例点之间可能发生任何事。", "For 'must be true' questions, only theorem-backed statements count—anything can happen between sample points.")],
          takeaway: T("表格给 $f'$ 的值却问 $f''$：先想平均值定理，算端点斜率。", "When a table of $f'$ asks about $f''$, think MVT and compute the endpoint slope.")
        },
        {
          n: 14, section: T("Part B · 可用计算器 (AB/BC)", "Part B · calculator allowed (AB/BC)"),
          unit: "U5", topic: T("拐点 · 二阶导零点", "Inflection points · zeros of $f''$"),
          prompt: T("$f'(x)=2+(2x-8)\\sin(x+3)$。$f$ 的图像在 $0<x<9$ 上有几个拐点？", "Given $f'(x)=2+(2x-8)\\sin(x+3)$, how many inflection points does the graph of $f$ have on $0<x<9$?"),
          choices: [
            { key: "A", text: T("一个", "One") },
            { key: "B", text: T("两个", "Two") },
            { key: "C", text: T("三个", "Three") },
            { key: "D", text: T("四个", "Four") }
          ],
          answer: "D",
          approach: [
            T("先求 $f''=2\\sin(x+3)+(2x-8)\\cos(x+3)$；拐点要求 $f''$ 变号，不只是 $f''=0$。", "Compute $f''=2\\sin(x+3)+(2x-8)\\cos(x+3)$; inflection requires a sign change, not merely $f''=0$."),
            T("用计算器求根并按符号表检查，零点约在 $x\\approx1.35,\\,3.63,\\,5.46,\\,8.23$，四处都变号。", "Use a calculator to find roots and check signs: approximately $x\\approx1.35,\\,3.63,\\,5.46,\\,8.23$, all sign changes.")
          ],
          traps: [
            T("A/B/C：漏掉靠右的零点，或把 $f'$ 的零点当成 $f''$ 的零点。", "A/B/C: missed a later root, or counted zeros of $f'$ instead of $f''$."),
            T("只解 $f'=0$ 会完全跑偏——题目问的是图像凹凸变化。", "Solving $f'=0$ misses the point: the question asks about concavity changes.")
          ],
          pitfalls: [T("计算器求根要覆盖整个区间 $(0,9)$，别只看前两个波峰。", "Cover the entire interval $(0,9)$ when root-finding; do not stop after the first two crossings.")],
          takeaway: T("拐点 = $f''$ 变号；先写对 $f''$，再用计算器数符号变化。", "Inflection = sign change of $f''$; write $f''$ correctly, then count sign changes with a calculator.")
        },
        {
          n: 15, section: T("Part B · 可用计算器 (AB/BC)", "Part B · calculator allowed (AB/BC)"),
          unit: "U8", topic: T("累积量 · 指数速率积分", "Accumulation · integral of exponential rate"),
          prompt: T("蜂蜜以 $r(t)=4e^{-0.35t}$ 盎司/分钟流入漏斗，$t$ 以分钟计。$t=0$ 到 $t=3$ 共流入多少盎司？", "Honey is poured at $r(t)=4e^{-0.35t}$ oz/min. How many ounces are poured from $t=0$ to $t=3$?"),
          choices: [
            { key: "A", text: T("$0.910$", "$0.910$") },
            { key: "B", text: T("$1.400$", "$1.400$") },
            { key: "C", text: T("$2.600$", "$2.600$") },
            { key: "D", text: T("$7.429$", "$7.429$") }
          ],
          answer: "D",
          approach: [
            T("总量是速率的积分：$\\int_0^3 4e^{-0.35t}\\,dt$。", "Total amount is the integral of the rate: $\\int_0^3 4e^{-0.35t}\\,dt$."),
            T("$=-\\frac4{0.35}\\left[e^{-0.35t}\\right]_0^3=\\frac4{0.35}(1-e^{-1.05})\\approx7.429$。", "$=-\\frac4{0.35}\\left[e^{-0.35t}\\right]_0^3=\\frac4{0.35}(1-e^{-1.05})\\approx7.429$.")
          ],
          traps: [
            T("A：这是 $r(3)$——某一时刻的速率，不是三分钟的总量。", "A: that is $r(3)$, a rate at one instant, not the three-minute total."),
            T("C：把指数系数 $0.35$ 误当成总量算出。", "C: came from mishandling the exponent coefficient $0.35$.")
          ],
          pitfalls: [T("单位核对：速率是盎司/分钟，积分后才是盎司。", "Check units: the rate is oz/min; only after integration do you get ounces.")],
          takeaway: T("「多少量」= 积分速率；「某时刻多快」= 直接代 $t$。", "'How much' integrates the rate; 'how fast at time $t$' substitutes into the rate.")
        },
        {
          n: 16, section: T("Part A · 无计算器 (BC only)", "Part A · no calculator (BC only)"),
          unit: "U6", topic: T("分部积分 · 由表格取值", "Integration by parts · table values"),
          prompt: T("表格给出 $f(2)=4,\\,f(5)=7,\\,f'(2)=2,\\,f'(5)=3$，且 $\\int_2^5 f(x)\\,dx=14$。求 $\\int_2^5 x f'(x)\\,dx$。", "A table gives $f(2)=4,\\,f(5)=7,\\,f'(2)=2,\\,f'(5)=3$, and $\\int_2^5 f(x)\\,dx=14$. Find $\\int_2^5 x f'(x)\\,dx$."),
          choices: [
            { key: "A", text: T("$13$", "$13$") },
            { key: "B", text: T("$27$", "$27$") },
            { key: "C", text: T("$\\frac{63}{2}$", "$\\frac{63}{2}$") },
            { key: "D", text: T("$41$", "$41$") }
          ],
          answer: "A",
          approach: [
            T("对 $\\int x f'(x)\\,dx$ 分部积分：取 $u=x,\\,dv=f'(x)dx$，得 $xf(x)-\\int f(x)dx$。", "Integrate by parts with $u=x$, $dv=f'(x)dx$: $xf(x)-\\int f(x)dx$."),
            T("代入上下限：$[xf(x)]_2^5=5\\cdot7-2\\cdot4=27$，再减 $\\int_2^5 f=14$，得 $27-14=13$。", "Evaluate $[xf(x)]_2^5=5\\cdot7-2\\cdot4=27$, then subtract $\\int_2^5 f=14$ to get $13$.")
          ],
          traps: [
            T("B：只算了边界项 $27$，忘记减去 $\\int f$。", "B: computed only the boundary term $27$ and forgot to subtract $\\int f$."),
            T("C：把 $f(2)=4$ 误当成 $f'(2)=2$ 参与边界项。", "C: used $f'(2)=2$ where $f(2)=4$ belongs in the boundary term.")
          ],
          pitfalls: [T("分部积分后先写出完整的 $[uv]_a^b-\\int v\\,du$，再查表代值。", "Write the full $[uv]_a^b-\\int v\\,du$ before substituting table values.")],
          takeaway: T("看到 $x f'(x)$ 就想分部积分；表格里给的 $\\int f$ 正是要减掉的那一项。", "See $x f'(x)$ and think integration by parts; the tabulated $\\int f$ is exactly the term to subtract.")
        },
        {
          n: 17, section: T("Part A · 无计算器 (BC only)", "Part A · no calculator (BC only)"),
          unit: "U7", topic: T("逻辑斯谛方程 · 长期行为", "Logistic equation · long-run behavior"),
          prompt: T("鱼群数量满足 $\\frac{dF}{dt}=0.04F\\left(1-\\frac{F}{5000}\\right)$，$F(0)=2000$。求 $\\lim_{t\\to\\infty}F(t)$。", "A fish population satisfies $\\frac{dF}{dt}=0.04F\\left(1-\\frac{F}{5000}\\right)$ with $F(0)=2000$. Find $\\lim_{t\\to\\infty}F(t)$."),
          choices: [
            { key: "A", text: T("$10{,}000$", "$10{,}000$") },
            { key: "B", text: T("$5{,}000$", "$5{,}000$") },
            { key: "C", text: T("$2{,}500$", "$2{,}500$") },
            { key: "D", text: T("$2{,}000$", "$2{,}000$") }
          ],
          answer: "B",
          approach: [
            T("标准逻辑斯谛形式 $\\frac{dF}{dt}=kF(1-\\frac{F}{L})$ 中，$L$ 是环境容纳量。", "In the standard logistic form $\\frac{dF}{dt}=kF(1-\\frac{F}{L})$, $L$ is the carrying capacity."),
            T("这里 $L=5000$；因 $F(0)=2000>0$，解单调递增趋于 $5000$。", "Here $L=5000$. Since $F(0)=2000>0$, the solution increases toward $5000$.")
          ],
          traps: [
            T("A：把 $0.04$ 的倒数 $25$ 与系数混乘得到 $10{,}000$。", "A: mixed the growth-rate coefficient with its reciprocal to get $10{,}000$."),
            T("D：把初值 $2000$ 当成极限；只有 $F'(0)=0$ 时才保持不变。", "D: treated the initial value as the limit; it is constant only if $F'(0)=0$.")
          ],
          pitfalls: [T("别解完整微分方程；逻辑斯谛题通常只读容纳量与初值符号。", "Do not solve the full DE; logistic questions usually need only the carrying capacity and the sign of the initial value.")],
          takeaway: T("逻辑斯谛 $\\frac{dP}{dt}=kP(1-P/L)$：$L$ 就是 $P>0$ 时的长期极限。", "For logistic $\\frac{dP}{dt}=kP(1-P/L)$, $L$ is the long-run limit whenever $P>0$.")
        },
        {
          n: 18, section: T("Part A · 无计算器 (BC only)", "Part A · no calculator (BC only)"),
          unit: "U9", topic: T("参数方程 · 二阶导", "Parametric equations · second derivative"),
          prompt: T("曲线由 $x(t)=t^2+3,\\,y(t)=\\sin(t^2)$ 定义。求用 $t$ 表示的 $\\frac{d^2y}{dx^2}$。", "A curve is given by $x(t)=t^2+3,\\,y(t)=\\sin(t^2)$. Find $\\frac{d^2y}{dx^2}$ in terms of $t$."),
          choices: [
            { key: "A", text: T("$-\\sin(t^2)$", "$-\\sin(t^2)$") },
            { key: "B", text: T("$-2t\\sin(t^2)$", "$-2t\\sin(t^2)$") },
            { key: "C", text: T("$\\cos(t^2)-2t^2\\sin(t^2)$", "$\\cos(t^2)-2t^2\\sin(t^2)$") },
            { key: "D", text: T("$2\\cos(t^2)-4t^2\\sin(t^2)$", "$2\\cos(t^2)-4t^2\\sin(t^2)$") }
          ],
          answer: "A",
          approach: [
            T("$\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)}=\\frac{2t\\cos(t^2)}{2t}=\\cos(t^2)$（$t\\ne0$，连续延拓到 $0$）。", "$\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)}=\\frac{2t\\cos(t^2)}{2t}=\\cos(t^2)$ for $t\\ne0$, with continuous extension at $0$."),
            T("再除一次 $x'(t)$：$\\frac{d^2y}{dx^2}=\\frac{-2t\\sin(t^2)}{2t}=-\\sin(t^2)$。", "Divide by $x'(t)$ again: $\\frac{d^2y}{dx^2}=\\frac{-2t\\sin(t^2)}{2t}=-\\sin(t^2)$.")
          ],
          traps: [
            T("B：只对 $t$ 求导，忘了再除以 $\\frac{dx}{dt}$。", "B: differentiated with respect to $t$ but forgot to divide by $\\frac{dx}{dt}$."),
            T("C：把 $\\frac{dy}{dx}$ 当成 $y(t)$ 直接套乘积法则。", "C: applied the product rule as if $\\frac{dy}{dx}$ were $y(t)$.")
          ],
          pitfalls: [T("参数二阶导必须「对 $t$ 求导后再除以 $x'(t)$」，两步都不能省。", "Parametric second derivative needs both differentiation in $t$ and division by $x'(t)$.")],
          takeaway: T("$\\frac{d^2y}{dx^2}=\\frac{\\frac{d}{dt}(\\frac{dy}{dx})}{\\frac{dx}{dt}}$；先化简一阶导会更省事。", "$\\frac{d^2y}{dx^2}=\\frac{\\frac{d}{dt}(\\frac{dy}{dx})}{\\frac{dx}{dt}}$; simplify $\\frac{dy}{dx}$ first.")
        },
        {
          n: 19, section: T("Part A · 无计算器 (BC only)", "Part A · no calculator (BC only)"),
          unit: "U10", topic: T("级数 · 条件收敛", "Series · conditional convergence"),
          prompt: T("下列哪个级数条件收敛？", "Which of the following series is conditionally convergent?"),
          choices: [
            { key: "A", text: T("$\\sum_{k=1}^{\\infty}(-1)^k\\frac{5}{k^3+1}$", "$\\sum_{k=1}^{\\infty}(-1)^k\\frac{5}{k^3+1}$") },
            { key: "B", text: T("$\\sum_{k=1}^{\\infty}(-1)^k\\frac{5}{k+1}$", "$\\sum_{k=1}^{\\infty}(-1)^k\\frac{5}{k+1}$") },
            { key: "C", text: T("$\\sum_{k=1}^{\\infty}(-1)^k\\frac{5k}{k+1}$", "$\\sum_{k=1}^{\\infty}(-1)^k\\frac{5k}{k+1}$") },
            { key: "D", text: T("$\\sum_{k=1}^{\\infty}(-1)^k\\frac{5k^2}{k+1}$", "$\\sum_{k=1}^{\\infty}(-1)^k\\frac{5k^2}{k+1}$") }
          ],
          answer: "B",
          approach: [
            T("B：$\\frac{5}{k+1}$ 递减趋于 0，交错级数判别法给出收敛；但绝对值级数是 $5$ 倍调和级数，发散——正是条件收敛。", "B: $\\frac{5}{k+1}$ decreases to 0, so alternating-series test gives convergence; the absolute series is $5$ times harmonic and diverges—conditional convergence."),
            T("先跑第 $n$ 项检验：C 的项趋于 $5$，D 的项趋于无穷，二者直接发散。", "Run the nth-term test first: C's terms tend to $5$, D's to infinity, so both diverge.")
          ],
          traps: [
            T("A：绝对值级数 $\\sum\\frac{5}{k^3+1}$ 是收敛的 $p$ 级数，属于绝对收敛。", "A: the absolute series $\\sum\\frac{5}{k^3+1}$ is a convergent $p$-series—absolute convergence."),
            T("看到交错号就选「条件收敛」是最常见的坑。", "Choosing conditional convergence just because of the alternating sign is the classic trap.")
          ],
          pitfalls: [T("条件收敛 = 原级数收敛 + 绝对值级数发散，两个条件缺一不可。", "Conditional convergence = original converges AND absolute series diverges; both checks are required.")],
          takeaway: T("级数判别顺序：第 $n$ 项 → 绝对收敛 → 交错判别；别一上来就用比值。", "Series checklist: nth-term test → absolute convergence → alternating test; do not jump straight to the ratio test.")
        },
        {
          n: 20, section: T("Part A · 无计算器 (BC only)", "Part A · no calculator (BC only)"),
          unit: "U10", topic: T("Maclaurin 级数 · 逐项求导", "Maclaurin series · term-by-term differentiation"),
          prompt: T("$f(x)=e^{2x}$。下列哪个是 $f'$ 的 Maclaurin 级数？", "Let $f(x)=e^{2x}$. Which is the Maclaurin series for $f'$?"),
          choices: [
            { key: "A", text: T("$1+x+\\frac{x^2}{2!}+\\cdots+\\frac{x^n}{n!}+\\cdots$", "$1+x+\\frac{x^2}{2!}+\\cdots+\\frac{x^n}{n!}+\\cdots$") },
            { key: "B", text: T("$2+2x+\\frac{2x^2}{2!}+\\cdots+\\frac{2x^n}{n!}+\\cdots$", "$2+2x+\\frac{2x^2}{2!}+\\cdots+\\frac{2x^n}{n!}+\\cdots$") },
            { key: "C", text: T("$1+2x+\\frac{(2x)^2}{2!}+\\cdots+\\frac{(2x)^n}{n!}+\\cdots$", "$1+2x+\\frac{(2x)^2}{2!}+\\cdots+\\frac{(2x)^n}{n!}+\\cdots$") },
            { key: "D", text: T("$2+2(2x)+\\frac{2(2x)^2}{2!}+\\cdots+\\frac{2(2x)^n}{n!}+\\cdots$", "$2+2(2x)+\\frac{2(2x)^2}{2!}+\\cdots+\\frac{2(2x)^n}{n!}+\\cdots$") }
          ],
          answer: "D",
          approach: [
            T("先求导：$f'(x)=2e^{2x}$，别忘了链式法则的 $2$。", "Differentiate first: $f'(x)=2e^{2x}$; do not forget the chain-rule factor $2$."),
            T("已知 $e^{2x}=\\sum_{n=0}^{\\infty}\\frac{(2x)^n}{n!}$，乘 2 得 $2+2(2x)+\\frac{2(2x)^2}{2!}+\\cdots$，即 D。", "Since $e^{2x}=\\sum_{n=0}^{\\infty}\\frac{(2x)^n}{n!}$, multiplying by 2 gives $2+2(2x)+\\frac{2(2x)^2}{2!}+\\cdots$, choice D.")
          ],
          traps: [
            T("A：写成了 $e^x$ 的级数。", "A: the series for $e^x$, not $e^{2x}$."),
            T("C：这是 $f$ 本身的级数，还没求导；B 把 $(2x)^n$ 误写成 $2x^n$。", "C: the series for $f$ itself; B incorrectly replaced $(2x)^n$ with $2x^n$.")
          ],
          pitfalls: [T("$(2x)^n=2^nx^n$，不能写成 $2x^n$；括号位置决定系数。", "$(2x)^n=2^nx^n$, not $2x^n$; parentheses determine the coefficient.")],
          takeaway: T("先求导再展开（或逐项求导）都可以，但链式法则的系数必须在。", "Differentiate then expand, or differentiate term by term—either way the chain-rule factor must survive.")
        },
        {
          n: 21, section: T("Part B · 可用计算器 (BC only)", "Part B · calculator allowed (BC only)"),
          unit: "U9", topic: T("极坐标面积 · 内环", "Polar area · inner loop"),
          prompt: T("极坐标曲线 $r=2+4\\sin\\theta$ 的内环（图中阴影）面积是多少？", "What is the area of the inner loop (shaded) of the polar curve $r=2+4\\sin\\theta$?"),
          choices: [
            { key: "A", text: T("$2.174$", "$2.174$") },
            { key: "B", text: T("$2.739$", "$2.739$") },
            { key: "C", text: T("$13.660$", "$13.660$") },
            { key: "D", text: T("$37.699$", "$37.699$") }
          ],
          answer: "A",
          approach: [
            T("内环边界由 $r=0$ 决定：$2+4\\sin\\theta=0\\Rightarrow\\sin\\theta=-\\frac12$，即 $\\theta=\\frac{7\\pi}{6},\\frac{11\\pi}{6}$。", "The inner loop starts and ends where $r=0$: $2+4\\sin\\theta=0\\Rightarrow\\sin\\theta=-\\frac12$, so $\\theta=\\frac{7\\pi}{6},\\frac{11\\pi}{6}$."),
            T("面积 $=\\frac12\\int_{7\\pi/6}^{11\\pi/6}(2+4\\sin\\theta)^2d\\theta=4\\pi-6\\sqrt3\\approx2.174$。", "Area $=\\frac12\\int_{7\\pi/6}^{11\\pi/6}(2+4\\sin\\theta)^2d\\theta=4\\pi-6\\sqrt3\\approx2.174$.")
          ],
          traps: [
            T("C：算成了其他叶瓣/整体区域的面积；D 像是把 $r=6$ 的圆面积拿来用。", "C: area of a different lobe/region; D looks like the area of a circle with radius $6$."),
            T("B：积分上下限取错（例如只扫了半个内环）。", "B: wrong integration limits, e.g. sweeping only half the loop.")
          ],
          pitfalls: [T("极坐标面积公式有 $\\frac12$；$r<0$ 时 $r^2$ 依然可用，但区间必须找对。", "The polar area formula has a factor $\\frac12$; $r^2$ works even when $r<0$, but the interval must be right.")],
          takeaway: T("极坐标面积三件事：解 $r=0$ 找边界、$\\frac12\\int r^2$、最后核数量级。", "Polar area checklist: solve $r=0$ for bounds, use $\\frac12\\int r^2$, then sanity-check the magnitude.")
        },
        {
          n: 22, section: T("Part B · 可用计算器 (BC only)", "Part B · calculator allowed (BC only)"),
          unit: "U10", topic: T("Taylor 余项 · Lagrange 误差界", "Taylor remainder · Lagrange error bound"),
          prompt: T("已知 $|f^{(4)}(x)|\\le\\frac{12}{5}$、$|f^{(5)}(x)|\\le\\frac32$（$0\\le x\\le2$）。$P_4$ 是 $f$ 在 $x=0$ 的四次 Taylor 多项式。哪个是能保证 $|f(2)-P_4(2)|\\le k$ 的最小 $k$？", "Given $|f^{(4)}(x)|\\le\\frac{12}{5}$ and $|f^{(5)}(x)|\\le\\frac32$ on $0\\le x\\le2$, with $P_4$ the fourth-degree Taylor polynomial at $x=0$, which is the smallest $k$ guaranteeing $|f(2)-P_4(2)|\\le k$?"),
          choices: [
            { key: "A", text: T("$\\frac{2^5}{5!}\\cdot\\frac32$", "$\\frac{2^5}{5!}\\cdot\\frac32$") },
            { key: "B", text: T("$\\frac{2^5}{5!}\\cdot\\frac{12}{5}$", "$\\frac{2^5}{5!}\\cdot\\frac{12}{5}$") },
            { key: "C", text: T("$\\frac{2^4}{4!}\\cdot\\frac32$", "$\\frac{2^4}{4!}\\cdot\\frac32$") },
            { key: "D", text: T("$\\frac{2^4}{4!}\\cdot\\frac{12}{5}$", "$\\frac{2^4}{4!}\\cdot\\frac{12}{5}$") }
          ],
          answer: "A",
          approach: [
            T("四次多项式的余项用下一阶导数：$|R_4(x)|\\le\\frac{M|x|^{5}}{5!}$，其中 $M$ 是 $|f^{(5)}|$ 的上界。", "The remainder after degree 4 uses the next derivative: $|R_4(x)|\\le\\frac{M|x|^{5}}{5!}$ with $M$ bounding $|f^{(5)}|$."),
            T("取 $M=\\frac32$、$x=2$，得 $k=\\frac{2^5}{5!}\\cdot\\frac32$。", "With $M=\\frac32$ and $x=2$, $k=\\frac{2^5}{5!}\\cdot\\frac32$.")
          ],
          traps: [
            T("B：误用 $|f^{(4)}|$ 的上界；四阶多项式的误差要看五阶导。", "B: used the bound on $|f^{(4)}|$; the error of a degree-4 polynomial involves the fifth derivative."),
            T("C/D：阶数写成 $4!$，那是三次多项式的余项量级。", "C/D: used $4!$, the remainder order for a degree-3 polynomial.")
          ],
          pitfalls: [T("「$n$ 次多项式的误差」$=(n+1)$ 阶导数、$(n+1)!$、$|x|^{n+1}$，三处同步加一。", "For a degree-$n$ polynomial, use derivative order $n+1$, factorial $(n+1)!$, and $|x|^{n+1}$—all three shift together.")],
          takeaway: T("Taylor 误差界：次数 + 1 是导数阶、阶乘和幂次；别被题目给的多个上界迷惑。", "Taylor error bound: degree + 1 gives the derivative order, factorial, and power; ignore extra bounds the problem throws in.")
        }
      ]
    }
  };
})();
