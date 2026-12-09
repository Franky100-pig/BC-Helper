"use strict";
/* 讲义原理层：按讲义 id 提供「为什么成立」的直觉解释。
 * 中文优先，英文逐条对应；正文不写公式源码，用 Unicode 数学符号直接表达，
 * 这样中英切换、全文搜索与 KaTeX 解析都不会互相干扰。
 * notes.js 会把对应条目前后拼成一个 note-why 块，搜索索引也包含这里。 */
window.BC_WHY = {
  "label": { "zh": "原理 · Why", "en": "Why it works" },
  "articles": {
    "limit-instant": {
      "zh": "平均变化率是割线斜率；让右端点沿曲线滑向固定点，割线就转成切线。这里不能把 h 直接代成 0（会得到 0/0，信息不够），而是先看 h 不为 0 时比值趋向什么。记法：割线转切线，平均率的极限就是瞬时率。",
      "en": "An average rate is the slope of a secant line. Slide the second point toward the fixed point and the secant turns into a tangent. You cannot plug in h = 0 because that gives 0/0; watch the trend for nonzero h instead. Memory hook: secant to tangent, average rate to instantaneous rate."
    },
    "limit-def": {
      "zh": "极限只问「x 靠近 a 时函数往哪去」，不问「在 a 处函数是什么」。左右两侧必须到达同一个高度 L，极限才存在；空心点、实心点和 f(a) 都不改变这个判断。记法：x 趋近 a，但 x 不等于 a。",
      "en": "A limit asks where the function is heading as x approaches a, not what happens at a. Both sides must approach the same height L. Holes, filled dots, and the value of f(a) do not change the limit. Memory hook: x approaches a but never equals a."
    },
    "limit-manip": {
      "zh": "0/0 不是「不存在」，而是「信息被一个同时趋于 0 的因子遮住了」。因式分解后约掉共同因子，相当于在 a 附近（但不在 a 点）化简，极限就露出来了；根式用共轭，∞/∞ 则提取最高次项。记法：先消掉制造 0/0 的因子，再代入。",
      "en": "0/0 does not mean nonexistent; it means a factor tending to zero is hiding the answer. Canceling that common factor simplifies the expression near a (but not at a). Use a conjugate for radicals and factor out the highest power for ∞/∞. Memory hook: remove the factor that made 0/0, then substitute."
    },
    "limit-procedure": {
      "zh": "先代入看是不是定式：得到有限数就直接结束；得到 0/0 或 ∞/∞ 才是未定式，再考虑因式分解、共轭或洛必达；左右结果不同或无限振荡则判 DNE。记法：代入 → 分类 → 选工具。",
      "en": "Substitute first. A finite number ends the problem. Only 0/0 or ∞/∞ are indeterminate and call for factoring, conjugates, or L'Hopital. Different one-sided results or endless oscillation mean DNE. Memory hook: substitute, classify, then choose a tool."
    },
    "squeeze": {
      "zh": "如果 f 被上下两个都趋向 L 的函数夹住，几何上中间也被挤到 L。常见信号是 sin 或 cos 这类有界因子乘一个趋于 0 的量。记法：有界 × 趋零 = 趋零。",
      "en": "If f is trapped between two functions that both approach L, it is forced toward L too. A typical signal is a bounded factor such as sin or cos multiplied by something approaching zero. Memory hook: bounded times vanishing equals vanishing."
    },
    "limit-from-graph": {
      "zh": "让眼睛跟着 x 从左、右分别走向 a，看 y 是否趋向同一高度。空心点、实心点和 f(a) 只描述那一点，不决定极限。记法：跟着 x 走，不盯住 a 处的点。",
      "en": "Follow x with your eyes from the left and from the right, and check whether y approaches the same height. Open circles, filled dots, and f(a) describe the point itself, not the limit. Memory hook: follow x, do not stare at the point a."
    },
    "limit-from-table": {
      "zh": "表格只给离散数值，所以从 a 的两侧取越来越近的 x，观察 f(x) 是否稳定到同一个数。表格只能估计趋势，不能替代证明。记法：两侧逼近同一数，极限就是这个数。",
      "en": "A table gives only sampled values, so pick x values approaching a from both sides and see whether f(x) settles on one number. A table estimates a trend but does not prove it. Memory hook: both sides approach one number, and that number is the limit."
    },
    "limit-properties": {
      "zh": "极限能和加减乘除、乘方、开方交换顺序，是因为函数值靠近时，运算结果也会靠近。前提是各部分的极限都存在，且分母的极限不为 0。记法：先拆成简单极限，再合起来。",
      "en": "Limits commute with sums, products, powers, and roots because close inputs give close outputs after those operations. Each piece must have a limit, and a denominator's limit must be nonzero. Memory hook: split into simple limits, then recombine."
    },
    "limit-representations": {
      "zh": "图看左右趋势，表看数值逼近，式看代数化简，文字看「趋近」「最终」这些词。四种语言回答的是同一个问题：靠近某点时往哪去。记法：形式变了，问题没变。",
      "en": "A graph shows left and right trends, a table shows numerical approach, an expression shows algebra, and words signal approach or eventual behavior. All four answer the same question: where is the function heading near a point? Memory hook: the wording changes, the question does not."
    },
    "types-of-discontinuity": {
      "zh": "先看极限是否存在：存在但函数值缺失或不对，是可去间断（一个洞）；左右极限不同，是跳跃；某侧趋于无穷，是无穷间断。记法：极限在吗？左右相等吗？有限吗？",
      "en": "First ask whether the limit exists. If it exists but the value is missing or wrong, the discontinuity is removable (a hole). Different one-sided limits make a jump; unbounded behavior makes an infinite discontinuity. Memory hook: limit exists? sides agree? finite?"
    },
    "continuity-at-point": {
      "zh": "连续要求三件事同时成立：f(a) 有定义、极限存在、两者相等。图像上就是曲线经过那个实心点，既不断开也不多出一个孤立点。记法：函数值 = 极限值。",
      "en": "Continuity needs three things at once: f(a) is defined, the limit exists, and they are equal. Graphically the curve passes through the filled point with no break and no stray dot. Memory hook: function value equals limit value."
    },
    "continuity-on-interval": {
      "zh": "区间上连续就是区间内每一点都连续。闭区间端点没有「外侧」，只能从区间内部靠近，所以端点用单侧极限判断。记法：端点只看内侧。",
      "en": "Continuity on an interval means continuity at every point inside it. An endpoint has no outside, so approach it only from within the interval and use a one-sided limit. Memory hook: at endpoints, look inward."
    },
    "removable-discontinuity": {
      "zh": "约分得到的新公式通常只是在原函数上挖了一个洞；把该点的函数值补成极限值，图像就接上了。记法：洞可以用极限值补好。",
      "en": "After canceling a common factor, the simplified formula differs from the original only by a hole. Redefining that one point to equal the limit closes the gap. Memory hook: fill the hole with the limit value."
    },
    "infinite-limits": {
      "zh": "x 趋近 a 时 f 无界增长，图像上出现竖直渐近线 x = a。常见原因是分母趋 0 而分子不趋 0；要分别检查左右符号，正无穷和负无穷可能不同。记法：分母趋零，先看符号。",
      "en": "As x approaches a, f can grow without bound, giving a vertical asymptote x = a. A common cause is a denominator approaching zero while the numerator does not. Check signs from both sides because positive and negative infinity may differ. Memory hook: denominator to zero, check the sign."
    },
    "limits-at-infinity": {
      "zh": "x 跑到很远时，最高次项主导，低次项与常数被淹没；有理函数就比较分子分母的最高次。记法：谁增长最快，谁决定结局。",
      "en": "For x far out, the leading term dominates and lower-order terms fade away; for rational functions compare the highest powers. Memory hook: the fastest-growing term decides the ending."
    },
    "intermediate-value-theorem": {
      "zh": "连续图像从 f(a) 走到 f(b) 不能瞬移，所以中间每个高度都会经过；若 f(a) 与 f(b) 异号，区间内必有零点。记法：连续 = 不能跳过高度。",
      "en": "A continuous graph cannot teleport from f(a) to f(b), so it passes through every height in between. If f(a) and f(b) have opposite signs, a zero must lie inside the interval. Memory hook: continuous means no skipped heights."
    },
    "deriv-def": {
      "zh": "差商是割线斜率；h 趋 0 时割线转成切线，得到瞬时变化率。关键不是代 h = 0，而是先化简差商再看趋势。记法：平均变化率的极限就是导数。",
      "en": "The difference quotient is a secant slope; as h approaches zero the secant becomes a tangent and gives the instantaneous rate. Do not plug in h = 0; simplify first, then take the limit. Memory hook: derivative is the limit of average rates."
    },
    "deriv-rules": {
      "zh": "基本导数都由差商的极限推出；乘积、商、链式法则描述的是小变化如何线性叠加。复杂函数先拆成基本块，再把小变化按法则组合。记法：先分层，再逐层乘加。",
      "en": "Basic derivative formulas come from limits of difference quotients. Product, quotient, and chain rules describe how small changes combine linearly. Break a complex function into pieces and apply the rules layer by layer. Memory hook: split first, then multiply and add."
    },
    "estimate-deriv": {
      "zh": "没有公式时，用邻近两点的高度差除以水平差来估计切线斜率；中心差商 f(a+h) − f(a−h) 除以 2h 通常比单侧差商更准。记法：斜率 = 高度差 / 水平差。",
      "en": "Without a formula, estimate slope by rise over run using nearby points. The centered difference f(a+h) minus f(a-h) over 2h is usually more accurate than a one-sided quotient. Memory hook: slope is height change divided by horizontal change."
    },
    "chain-layers": {
      "zh": "外层的变化量等于外层斜率乘以内层变化量；多层复合就是每层导数相乘。记法：像剥洋葱一样从外到内，每层导数乘起来。",
      "en": "The outer function changes by its slope times the inner change, so a composition multiplies the derivatives layer by layer. Memory hook: peel the onion from outside in and multiply the layers."
    },
    "implicit-rates": {
      "zh": "方程把 x 和 y 绑在一起，y 是 x 的隐藏函数，所以对 y 求导时必须乘 y'。求某点斜率时先求导解出 y′，再代入坐标。记法：见到 y 求导，就挂一个 y'。",
      "en": "An equation ties y to x even when y is not solved explicitly. Since y changes with x, differentiating y requires a factor of y'. Find the derivative first, then substitute the point. Memory hook: every derivative of y carries a y prime."
    },
    "log-diff": {
      "zh": "取对数把乘积变加法、指数变乘法，再隐函数求导得到 y′/y = (ln y)′，最后乘回 y。记法：先用对数压平结构，求导后再乘回原函数。",
      "en": "A logarithm turns products into sums and exponents into coefficients. Implicit differentiation then gives y prime over y, so multiply by y at the end. Memory hook: flatten with logs, then multiply back."
    },
    "inverse-deriv": {
      "zh": "反函数图像是原函数关于直线 y = x 的镜像，交换 x 与 y 会把斜率变成倒数；反三角函数的分母正是从 1 减去或加上平方得到的。记法：交换坐标，斜率取倒数。",
      "en": "An inverse reflects a graph across y = x, swapping x and y and inverting slopes. The denominators in inverse trig derivatives come from those reciprocal slopes. Memory hook: swap coordinates, invert the slope."
    },
    "higher-deriv": {
      "zh": "对导数再求导，看的是「变化率本身怎样变化」。位置、速度、加速度就是最直观的一条链；f″ 大于 0 表示 f′ 在增大。记法：一阶看升降，二阶看弯曲。",
      "en": "Differentiating a derivative describes how the rate itself changes. Position, velocity, and acceleration form the clearest chain. A positive second derivative means the first derivative is increasing. Memory hook: first derivative for rising or falling, second for bending."
    },
    "related-rates": {
      "zh": "几何或物理关系先写成等式，再对时间 t 求导，链式法则把不同量的变化率连起来。数值一定要等求导之后再代入，否则常数会把导数变成 0。记法：先写关系，后求导，最后代数。",
      "en": "Write the geometric or physical relationship first, then differentiate with respect to t; the chain rule connects the rates. Substitute numbers only after differentiating. Memory hook: relationship first, differentiate second, substitute last."
    },
    "lhopital": {
      "zh": "0/0 或 ∞/∞ 时，函数值本身不够用，要看分子分母各自的一阶变化速度，也就是切线斜率之比；若仍是未定式就再来一次。记法：比的是变化速度，不是函数值。",
      "en": "For 0/0 or ∞/∞, function values alone are not enough; compare how fast numerator and denominator change, which is the ratio of their tangent slopes. Repeat if the result is still indeterminate. Memory hook: compare rates, not values."
    },
    "straight-motion": {
      "zh": "位置求导得速度，速度求导得加速度；速度带符号表示方向，速率是它的绝对值。位移积分速度，路程积分速率。记法：求导降一级，积分升一级。",
      "en": "Differentiating position gives velocity, and differentiating velocity gives acceleration. Velocity carries direction; speed is its absolute value. Integrate velocity for displacement and speed for distance. Memory hook: differentiate down a level, integrate up a level."
    },
    "linearization": {
      "zh": "可导曲线在一点附近看起来像它的切线，所以用 L(x) = f(a) + f′(a)(x − a) 估计附近函数值。离 a 越近越准，f″ 越大弯得越快，误差越大。记法：小范围内用切线替曲线。",
      "en": "A differentiable curve looks like its tangent line near a point, so L(x) = f(a) + f'(a)(x - a) estimates nearby values. It improves as x nears a and worsens when f'' is large. Memory hook: replace a curve by its tangent over a small range."
    },
    "mvt": {
      "zh": "把割线函数减掉后，两端变为等高，Rolle 定理保证中间有一点切线水平；加回割线就说那一点的切线与整段割线平行。整段的平均变化率，总有一刻由瞬时变化率实现。记法：平均一定在某个瞬间出现。",
      "en": "Subtract the secant line so both endpoints have equal height; Rolle's theorem gives a horizontal tangent, and adding the secant back makes that tangent parallel to the original chord. The average rate over an interval is attained at some instant. Memory hook: an average happens at some moment."
    },
    "evt-critical": {
      "zh": "闭区间上连续保证最大最小一定取到；内部极值处切线水平或导数不存在，端点也可能取胜。记法：候选点 = 端点 + 临界点，逐个代入比大小。",
      "en": "Continuity on a closed interval guarantees absolute extrema exist. An interior extremum has a horizontal tangent or no derivative, while endpoints can also win. Memory hook: candidates are endpoints plus critical points; compare their values."
    },
    "first-deriv": {
      "zh": "f′ 的正负就是切线斜率的正负，局部告诉函数升降；中值定理把局部符号推广到整段区间。只有符号翻转才产生极值，不变号就不是。记法：先画 f′ 的符号表。",
      "en": "The sign of f' is the sign of the tangent slope and tells whether f is locally rising or falling; the Mean Value Theorem extends that to intervals. An extremum requires a sign change. Memory hook: make a sign chart for f' first."
    },
    "concavity-inflexion": {
      "zh": "f′ 描述 f 的斜率，f″ 描述斜率本身如何变化。f″ 为正表示斜率变大，图像凹向上；f″ 变号时弯曲方向改变，就是拐点。记法：一阶看升降，二阶看斜率的变化。",
      "en": "f' describes the slope of f, while f'' describes how that slope changes. Positive f'' means slopes increase and the graph is concave up; a sign change in f'' is an inflection point. Memory hook: first derivative for rising or falling, second derivative for changing slopes."
    },
    "graph-connection": {
      "zh": "f 的升降来自 f′ 的正负；f′ 的升降又来自 f″ 的正负，也就是 f 的凹凸。从最高阶往低阶读更稳：先看斜率怎么变，再还原函数形状。记法：斜率的变化率决定弯曲。",
      "en": "The rise and fall of f comes from the sign of f'; the rise and fall of f' comes from f'', which is the concavity of f. Read from higher order down: see how slopes change, then reconstruct the shape. Memory hook: the rate of change of slope controls bending."
    },
    "optimization": {
      "zh": "约束条件把两个变量变成一个，得到单变量函数；在闭区间上全局最值只可能出现在端点或临界点。记法：先用约束消元，再比较候选点。",
      "en": "A constraint lets you rewrite two variables as one, producing a single-variable function. On a closed interval, global extrema occur only at endpoints or critical points. Memory hook: eliminate with the constraint, then compare candidates."
    },
    "implicit-relation": {
      "zh": "隐函数只是把 y 藏进方程里，局部仍可看成 y(x)，所以对 y 求导要乘 y′。水平切线对应 y′ = 0，竖直切线对应 y′ 的分母为 0。记法：方程是约束，y 仍是 x 的函数。",
      "en": "An implicit relation hides y inside an equation, but locally y is still a function of x, so differentiating y introduces y'. A horizontal tangent has y' = 0; a vertical one has a zero denominator in y'. Memory hook: the equation is a constraint and y still depends on x."
    },
    "int-def": {
      "zh": "不定积分问「谁的导数是它」，定积分问「无限细条的面积和是多少」。表面像两件事，微积分基本定理会证明它们其实是同一件事的两种看法。记法：一个找原函数，一个做累加。",
      "en": "An indefinite integral asks whose derivative is the integrand, while a definite integral asks for the limit of infinitely many thin slices. They look different, but the Fundamental Theorem connects them. Memory hook: one finds an antiderivative, the other accumulates."
    },
    "ftc": {
      "zh": "把区间切成小段，每一小段的面积约等于 F 的端点差；全部相加后中间项抵消，只剩 F(b) − F(a)。反过来，累积函数 A(x) 在 x 处的瞬时增加速度，就是当时的高度 f(x)，所以 A′ = f。记法：面积由端点差算出；累积的导数就是被积函数。",
      "en": "Cut the interval into small pieces; each piece is approximately a change in F. Adding them telescopes the interior terms away and leaves F(b) minus F(a). Conversely, the instantaneous growth of the accumulation function at x is the current height f(x), so A' = f. Memory hook: area comes from endpoint difference; the derivative of accumulation is the integrand."
    },
    "int-formulas": {
      "zh": "每条积分公式都是把一条导数公式倒过来读。xⁿ 积分时幂次升一级再除以新幂，只有 n = −1 例外，因为 ln x 的导数正好是 1/x。记法：问自己「谁的导数是它？」",
      "en": "Every integration formula is a derivative formula read backwards. Integrating xⁿ raises the power and divides by the new power, except for n = -1 because the derivative of ln x is 1/x. Memory hook: ask whose derivative gives this integrand."
    },
    "u-sub": {
      "zh": "链式法则说复合函数的导数是外层导数乘以内层导数；换元就是把它倒过来：当内层与内层导数同时出现，把内层导数与 dx 合成 du。记法：反向链式法则。",
      "en": "The Chain Rule says the derivative of a composite is the outer derivative times the inner derivative. Substitution runs it backward: when an inner function and its derivative both appear, replace that derivative with du. Memory hook: reverse the Chain Rule."
    },
    "parts": {
      "zh": "乘积求导 (uv)′ = u′v + uv′，移项积分就得到 ∫u dv = uv − ∫v du。选择 u 的原则是「越导越简单」，让剩下要积的部分更容易。记法：把难积的因子放进 d 后面。",
      "en": "From the Product Rule (uv)' = u'v + uv', rearranging gives ∫u dv = uv - ∫v du. Choose u so differentiation simplifies it and the remaining integral is easier. Memory hook: put the hard-to-integrate factor after the d."
    },
    "trig-int": {
      "zh": "三角积分不是背一堆新公式，而是用恒等式把高次或混合式降级：sin² + cos² = 1 用来降次，奇偶次幂则留一个因子配合 du。记法：先恒等变形，再换元。",
      "en": "Trigonometric integrals rely on identities rather than many new rules: sin² + cos² = 1 lowers powers, and odd or even powers leave a factor to pair with du. Memory hook: rewrite with identities first, then substitute."
    },
    "partial-frac": {
      "zh": "部分分式就是通分的逆过程：把复杂分母拆成简单因式，每块都能单独积分。一次因式积分出对数，不可约二次式常积分出反正切。记法：拆回零件，逐块处理。",
      "en": "Partial fractions undo combining fractions: split a complicated denominator into simpler factors and integrate each piece. Linear factors give logarithms and irreducible quadratics often give arctangents. Memory hook: take it back to parts, then integrate piece by piece."
    },
    "var-bounds": {
      "zh": "基本定理说从 a 到 x 的积分对 x 求导就是 f(x)。上限变成 u(x) 时，还要乘 u 的变化率 u′；下限贡献负号。记法：上限代入后乘上限导数，减去下限代入后乘下限导数。",
      "en": "The Fundamental Theorem says the derivative of an integral from a to x is f(x). When the upper limit is u(x), multiply by its rate u'; the lower limit contributes with a minus sign. Memory hook: evaluate at the upper limit times its derivative, minus the lower limit times its derivative."
    },
    "bounds-direct": {
      "zh": "题目前面没有 d/dx 时，就真的要算出原函数。积分变量是 t，x 只是上限的参数，先把 t 积完得到 F(t)，再把上下限代进去相减。记法：先积分后代入，不要和变上限求导混淆。",
      "en": "Without a d/dx in front, you must actually find an antiderivative. The integration variable is t and x only appears in the limits, so integrate t first to get F(t), then substitute the limits and subtract. Memory hook: integrate first, substitute second; do not confuse this with differentiating a variable limit."
    },
    "accumulation": {
      "zh": "把 f 看作「每秒流入多少升」这样的变化率，∫ₐˣ f(t)dt 就是从 a 到 x 净流进的总量。A′(x) = f(x) 只是说：在 x 这一刻，总量增长的速度就是当时的流入速度；位移累积速度、路程累积速率也是同一件事。记法：积分把变化率还原成净变化。",
      "en": "Think of f as a rate such as liters per second; the integral from a to x is the net amount accumulated over that time. A'(x) = f(x) simply says the instant growth rate of the total equals the current inflow rate. Displacement from velocity and distance from speed are the same idea. Memory hook: integration turns a rate back into net change."
    },
    "riemann": {
      "zh": "曲线下的面积算不准，是因为边界弯；先把区间切成窄条，每条用矩形近似，误差随宽度变小。让条数趋于无穷、宽度趋于 0，近似和就变成精确积分。记法：切窄条 → 求和 → 取极限。",
      "en": "Area under a curved boundary is hard to compute directly, so slice the interval into thin strips and approximate each by a rectangle. As the strips get narrower the error shrinks; letting the number of strips grow without bound turns the approximation into the exact integral. Memory hook: slice, sum, take a limit."
    },
    "intprops": {
      "zh": "这些性质都能从面积直觉推出来：把区间拆开等于把两块面积相加；常数可以提到积分外是矩形的等比例放大；上下限对调改变 Δx 的符号，所以积分变号。奇函数在对称区间一正一负正好抵消，偶函数左右相同所以翻倍。记法：面积能加能减，方向决定正负。",
      "en": "Each property follows from area intuition. Splitting an interval adds two areas; pulling out a constant scales every rectangle. Reversing the limits flips the sign of Δx, so the integral changes sign. An odd function cancels over symmetric limits, while an even function doubles. Memory hook: areas add and subtract, direction sets the sign."
    },
    "longdivision": {
      "zh": "有理函数分子次数不低于分母时，先长除拆成「多项式 + 真分式」：多项式部分直接积，剩下真分式再用部分分式或配方。不可约二次式配成 (x − h)² + k²，正好对应反正切公式。记法：先降次，再配方。",
      "en": "When the numerator's degree is at least the denominator's, polynomial division rewrites the fraction as a polynomial plus a proper fraction. Integrate the polynomial directly, then handle the remainder by partial fractions or completing the square. An irreducible quadratic becomes (x - h) squared plus k squared, matching the arctangent formula. Memory hook: lower the degree first, then complete the square."
    },
    "area-volume": {
      "zh": "面积是「高 × 宽」的累加，体积是「截面积 × 厚度」的累加。第一步永远是画草图并选好切片方向，再把一片写成微元。记法：切一片，写微元，积分。",
      "en": "Area accumulates height times width, and volume accumulates cross-sectional area times thickness. Always sketch first, choose a slicing direction, and write one slice as a differential element. Memory hook: slice, write the element, integrate."
    },
    "improper": {
      "zh": "无穷区间或瑕点处不能直接套用基本定理，因为端点不是一个普通数。先用有限端点 t 算积分，再让 t 趋于无穷或瑕点；只有极限有限才叫收敛。记法：先算到 t，再取极限。",
      "en": "An infinite interval or a singular endpoint is not an ordinary endpoint, so you cannot apply the Fundamental Theorem directly. Integrate to a finite t first, then let t approach infinity or the singular point; convergence means that limit is finite. Memory hook: integrate to t, then take a limit."
    },
    "param-polar": {
      "zh": "参数与极坐标并没有新积分，只是微元换了写法：参数曲线用 y(t)x′(t)dt 累加面积，极坐标用 ½r²dθ 累加小扇形。弧长始终是勾股定理的 √(dx² + dy²)。记法：先写对微元，再积分。",
      "en": "Parametric and polar integrals are the same accumulation idea with new elements: a parametric curve uses y(t)x'(t)dt for area, and polar coordinates use one half r squared d theta for thin sectors. Arc length is always a Pythagorean element. Memory hook: write the correct element, then integrate."
    },
    "diffeq": {
      "zh": "可分离方程 y′ = f(x)g(y) 中，把含 y 的部分和含 x 的部分分到两边，各自积分。本质是链式法则：dy/dx 乘 dx 后变成 dy。记法：变量分家，两边积分。",
      "en": "For a separable equation y' = f(x)g(y), move the y terms to one side and the x terms to the other, then integrate both sides. This is the Chain Rule in reverse: dy/dx paired with dx becomes dy. Memory hook: separate variables, integrate both sides."
    },
    "diffeq-model": {
      "zh": "建模就是把「每单位时间变化多少」翻译成导数。与自身成正比写成 ky，流入减流出写成 rate in minus rate out，接近上限则乘逻辑斯蒂因子。记法：先定变量单位，再写变化率。",
      "en": "Modeling translates a sentence about change per unit time into a derivative. Proportional growth becomes ky, inflow minus outflow becomes a difference of rates, and approaching a cap adds a logistic factor. Memory hook: set variables and units first, then write the rate."
    },
    "verify-solution": {
      "zh": "验证解不需要解方程：候选函数求导后连同原函数代回微分方程，若左右恒等再检查初值即可。记法：代回去看是否相等，而不是重新解一遍。",
      "en": "To verify a solution you do not solve the equation. Differentiate the candidate, substitute it and its derivative back into the differential equation, and then check the initial value. Memory hook: plug it back in and see whether both sides agree."
    },
    "exp-model": {
      "zh": "y′ = ky 表示变化速度与当前数量成正比：量越大增长越快，量越小衰减越慢。解是 y₀e^(kt)，因为 e^(kt) 的导数仍带一个 k 倍。记法：比例常数进指数。",
      "en": "y' = ky says the rate is proportional to the current amount: more quantity means faster growth, and less quantity means slower decay. The solution is y0 times e to the kt because the derivative of e to the kt brings down another k. Memory hook: the proportional constant goes into the exponent."
    },
    "slope-euler": {
      "zh": "斜率场给每个点一个小箭头，指出解的走向；欧拉法沿当前斜率走一小步 h，再在新点重复。步长越小通常越准，但步数更多。记法：看斜率，走一步，再重复。",
      "en": "A slope field gives a small direction at each point. Euler's method follows the current slope for a short step h, updates the point, and repeats. Smaller steps usually improve accuracy but require more work. Memory hook: read slope, step, repeat."
    },
    "average-accum": {
      "zh": "平均值就是总量除以区间长度；连续情形下把离散求和换成积分。累积函数 A(x) 的导数等于变化率 f(x)，所以积分把变化率还原成净变化。记法：先积总量，再除以 b − a。",
      "en": "An average is total amount divided by interval length; for a continuous function, replace the discrete sum by an integral. Since A'(x) = f(x), integration turns a rate back into net change. Memory hook: integrate for the total, then divide by b minus a."
    },
    "param-polar-deriv": {
      "zh": "参数方程中 x 与 y 都随 t 变化，所以 dy/dx = (dy/dt)/(dx/dt)。极坐标只要先写成 x = r cosθ、y = r sinθ，就回到同一条参数链。记法：先找共同参数，再相除。",
      "en": "In parametric form both x and y change with t, so dy/dx is dy/dt divided by dx/dt. Polar curves become parametric by writing x = r cos theta and y = r sin theta. Memory hook: find the shared parameter, then divide."
    },
    "series-basics": {
      "zh": "级数看的是部分和序列的极限，而不是一堆数永无止境地相加。几何级数能精确求和，是因为部分和有固定公式，|r| < 1 时余项趋 0；aₙ → 0 只是必要条件。记法：看部分和最终去哪。",
      "en": "A series is the limit of its sequence of partial sums. A geometric series has an exact sum because its partial sums follow a fixed formula and the remainder vanishes when |r| is less than 1. Having a term go to zero is necessary but not enough. Memory hook: watch where the partial sums settle."
    },
    "integral-ptest": {
      "zh": "把 aₙ 看成 f(n)，矩形条面积可以夹住级数的尾部；若反常积分有限，尾巴的和也有限。p > 1 时尾部衰减足够快，p ≤ 1 时不够。记法：离散和与连续面积比快慢。",
      "en": "View aₙ as f(n); rectangular areas can bracket the tail of a series. If the improper integral is finite, the tail sum is finite too. For p greater than 1 the tail decays fast enough, but for p at most 1 it does not. Memory hook: compare discrete sums with continuous area."
    },
    "alternating-series": {
      "zh": "正负交替让部分和左右包围真实和；项的绝对值递减趋 0 时，包围圈越来越小，所以收敛。误差不超过第一个被丢掉的项。记法：交错 + 递减 + 趋零 = 收敛。",
      "en": "Alternating signs make partial sums straddle the true sum. When the magnitudes decrease to zero, the straddle narrows and the series converges. The error is at most the first omitted term. Memory hook: alternating plus decreasing to zero gives convergence."
    },
    "power-series": {
      "zh": "比值法看相邻两项之比，极限约为 |x − a|/R：小于 1 时项越来越小，级数收敛；大于 1 时发散，等于 1 的端点必须单独试。记法：区间内部看比值，端点单独判。",
      "en": "The Ratio Test compares consecutive terms; the limit behaves like |x - a| divided by R. Below 1 the terms shrink and the series converges, above 1 it diverges, and endpoints need separate tests. Memory hook: use the ratio inside the interval and test endpoints separately."
    },
    "taylor-series": {
      "zh": "在中心点让多项式与原函数的值、一阶导、二阶导……逐阶相等，它就会在低阶上越来越像原函数；n! 来自反复积分时幂次带来的因子。记法：匹配导数，逐阶贴合。",
      "en": "Match the polynomial and the function at the center: same value, same first derivative, same second derivative, and so on. The more orders matched, the closer the approximation; factorials come from repeated integration of powers. Memory hook: match derivatives order by order."
    }
  }
};
