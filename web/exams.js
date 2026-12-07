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
    ]
  };
})();
