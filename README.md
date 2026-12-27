<p align="center">
  <img src="web/icons/icon-192.png" alt="BC Helper · 五瓣玫瑰线图标" width="112">
</p>

# BC Helper

仿照 [LA Helper](https://github.com/Franky100-pig/LA-Helper) 做的微积分 BC 学习计算器。**中文优先，可一键切英文**：右上角 `EN / 中文` 按钮或 `?lang=en` 切换（记在 localStorage），界面、报错、引擎讲解与全部 73 篇讲义同步换语言；关键概念始终保留英文原名。四种分步计算：

- 求导 (derivative)：1–5 阶导数（覆盖 BC 考试需要），可选在 `x = a` 处求值
- 积分 (integral)：不定积分、定积分，方法偏好可选换元 (u-substitution) / 分部 (integration by parts)
- 极限 (limit)：有限点 / 左右极限 / `oo`、`-oo`，给出直接代入或洛必达步骤，并明确判定**收敛到有限值 / 发散到 ±∞ / 极限不存在**
- 级数 (series)：通项用 `n` 输入，依次尝试项判别、几何级数、p-级数、交错级数、比值、根值、积分判别与直接求和，给出**绝对收敛 / 条件收敛 / 发散 / 未能判定**及对应步骤

另外提供**考场模式 (exam mode)**：卡西欧 fx-991CN 风格键盘 + Desmos 绘图，还原「考场内建 Desmos + 实体计算器」的手感。

**在线预览：<https://franky100-pig.github.io/BC-Helper/>**

**桌面版**：到 [Releases](https://github.com/Franky100-pig/BC-Helper/releases) 下载 Windows x64 安装包 / 便携版，或 macOS Apple Silicon (arm64) / Intel (x64) DMG。桌面版把网页与 SymPy 引擎一起打包，首次打开即可离线用。macOS 安装包未签名：若被 Gatekeeper 拦下，右键「打开」或装好后运行 `xattr -cr "/Applications/BC Helper.app"`。

## 五种视图

- **分步计算 (Step-by-step)**：输入函数，输入框下实时显示标准数学排版预览（`d/dx`、`∫`、`lim`、`Σ`、上下限、次方、根号都按 KaTeX 排版），看带法则标签的逐步推导，适合平时学习
- **考场模式 (Exam)**：左手一个 991 风格计算器，右手一张 Desmos 图
  - 保留数字键、四则运算、`sin/cos/tan/ln/log/e^x/x²/√/π` 等常用键
  - `d/dx`、`∫` 独立按键：`d/dx(函数, 点)`、`∫(函数, 下限, 上限)` 走数值计算（五点差分 / 自适应 Simpson）
  - `DRG` 切**角度/弧度 (DEG/RAD)**，`d/c` 切**分数/小数**：切换时自动按新模式重算当前表达式并更新 Ans，Desmos 和图像区的角度徽标同步变化，不会出现一边 DEG 一边 RAD 的错配
  - `Ans` 记忆上一次结果；支持隐式乘法（`2x`、`3sin(x)`）
  - Desmos 连不上时（大陆网络常见）自动降级到内置 canvas 绘图，离线也有图看
- **小讲义 (Notes)**：按 College Board **AP Calculus BC CED（2026–27 澄清版，章节内容不变）的 10 个官方 Unit** 排序，共 **73 篇**（每 Unit 首篇是「总览 · 官方主题与进度」），含 **1218 条 KaTeX 公式**与 **37 张按真实函数坐标生成的内联 SVG 图示**（曲线、切线、符号表、黎曼和矩形、累积函数、斜率场、逻辑斯蒂 S 形曲线、建模 / 验证闭环、级数判别流程图等，深浅主题自适应、离线可用）。**中文 + 英文两版完全对齐**：73 篇正文、111 个官方主题名、图示内文字与进度标签都有译文；切到英文时公式与 `fig` / `roadmap` 键保持原样。总览按官方主题号列出覆盖状态，已覆盖可点按钮跳转，未覆盖标「待补」（英文为 To do）；侧边栏每个 Unit 点箭头即可折叠 / 展开。**侧栏搜索框按全文匹配**：标题、导语、正文、小标题、公式、例题步骤、提示、图注与图示文字都参与检索，多个词取交集，命中片段高亮；语言切换后搜索中/英文对应正文。每篇带逐步解析与常见坑，`#notes/<id>` 可分享。**63 篇正文讲义顶部都有独立的「原理 · Why」说明**：用一句话讲清定理/公式为什么成立、几何或物理意义，以及方便记忆的口诀（如 FTC 的「端点差 / 累积的导数就是被积函数」、MVT 的「平均一定在某个瞬间出现」），中英双语同步且纳入全文搜索。**其中 44 篇的「原理」块下直接嵌了可拖滑块的 Desmos 动态图**：割线转切线、夹逼收紧、FTC 累积面积、黎曼和阶梯、MVT 平行切线、f / f′ / f″ 联动、斜率场与欧拉法、泰勒逐阶逼近、逻辑斯蒂上限等，每张配中英图注与「重置示例」按钮；Desmos 连不上时保留文字原理和重试入口，图注也参与全文搜索。**36 篇 AP 高频或易错讲义打上「高频 / 难点」高光**：依据 CED 权重与 2024 官方 FRQ / CED 样题出现频率标注（其中 26 篇同时高频且难），侧栏「只看高光」可一键筛出重点，正文顶部给出中英考点理由，并额外强调核心公式与原理块；标签与理由同样纳入全文搜索，搜「高频」即可筛出。

  当前各 Unit 覆盖：

  | Unit | 主题 | Unit | 主题 |
  |---|---|---|---|
  | 1 · 极限与连续 | 16 / 16 | 6 · 积分与累积 | 14 / 14 |
  | 2 · 求导 | 10 / 10 | 7 · 微分方程 | 9 / 9 |
  | 3 · 复合 / 隐函数 / 反函数 | 6 / 6 | 8 · 积分应用 | 7 / 13 |
  | 4 · 导数应用 | 7 / 7 | 9 · 参数 / 极坐标 / 向量 | 5 / 9 |
  | 5 · 导数分析应用 | 12 / 12 | 10 · 无穷级数 | 15 / 15 |

  已覆盖的重点包括：Unit 1–7 与 Unit 10 已全覆盖（本轮补齐 Unit 7 的 7.1 建模、7.2 验证解、7.8 指数模型，并给逻辑斯蒂方程补上 S 形曲线配图；此前已补齐 2.3 数值估计导数、3.6 高阶导数、4.6 线性近似、5.12 隐函数关系的行为）；导数定义与各类求导法则、相关变化率、中值定理 / 极值 / 凹凸与拐点、换元 / 分部 / 部分分式 / 广义积分 / 函数上下限（区分「前面有 d/dx 的 FTC 求导」与「直接算 ∫₂^{sin²x} 的值」）、黎曼和与累积函数、微分方程建模 / 验证 / 斜率场 / 欧拉法 / 指数与逻辑斯蒂模型、面积体积与平均值、参数 / 极坐标，以及级数的各类判别法、幂级数收敛区间与泰勒误差。Unit 8 剩 6 个、Unit 9 剩 4 个官方主题仍标「待补」。
- **真题精讲 (Past Papers)**：页内可切 **FRQ / MCQ** 两种题型。
  - **FRQ**：2024 AP Calculus BC 官方公开全套 6 题（Part A 2 题可用计算器、Part B 4 题不可用，每题 9 分）。每问拆成「思路拆解 → 示范作答 → 易错点 → 评分点」，另配 6 条 FRQ 得分策略（先抢 setup 分、解释题写满三件、累积题先找初值、理由题写符号变化、计算器题也写算式、按时间块推进）。
  - **MCQ**：College Board **CED 官方样题 22 题**（AB/BC 共同 15 题 + BC only 7 题），答案逐题对照 CED 官方答案表。点选项才展开解析，先回忆再看思路；逐题给「思路拆解 / 干扰项为什么诱人 / 易错点 / 一句话收尾」，并配 6 条选择题策略（先写式子、读选项再算、看清左右极限与开闭点、表格先写公式、级数先跑第 $n$ 项、两遍法控时）。答题进度记在浏览器本地，可随时重做某一题。
  - 中文优先，英文版同步；公式走 KaTeX，数据集中放在 `web/exams.js`，原题与评分标准链接指向 College Board 官方 PDF。
- **关于 (About)**：图标、简介、作者 AP Calculus BC 5 分，以及 LA Helper 链接；中英双语。

## 设计原则

- **看过程，不只看答案**：每一步都带法则标签和公式，像 LA Helper 的矩阵步骤一样可对照课本；极限与级数还会单独给出「收敛 / 发散」结论
- **收敛判定有据可查**：级数按判定法优先级逐条尝试，步骤里写明用的是哪一项判别、ρ 或 p 的值；含 `(-1)^n` 时 SymPy 符号极限易失败，另有大 n 幅值兜底，避免把交错级数误判成收敛
- **本地计算**：表达式不上传，SymPy 跑在浏览器里（Pyodide/WASM）；页面打开就会在 Web Worker 里启动引擎（WASM 编译 + SymPy import 不占主线程），讲义和考场模式全程秒开。若在引擎就绪前点「计算」，这次计算会自动排队等它并显示分阶段进度；引擎就绪后自动把文件写进浏览器缓存，下次离线也能算。首算通常 10 秒左右，文案按保守的「约 20 秒」显示；考场模式的数值引擎是纯 JS，零网络
- **中文优先，英文无缝切换**：默认全中文；点 `EN` 或加 `?lang=en` 切成全英文。`core/i18n.py` 的法则名 / 说明 / 报错、`web/i18n.js` 的界面文案、`notes.en.js` 的讲义译文三处一起切；缺省 `lang=zh`，旧接口与测试行为不变
- **使用人数（仅网页版页脚）**：页脚显示「N 人用 BC Helper 学微积分」（英文模式为 "N people learning calculus with BC Helper"），由免费第三方计数器（[Abacus](https://github.com/jasoncodes/abacus)）提供。打开网页只发一次匿名 +1（同一浏览器 localStorage 去重，之后只读），不含表达式、题目或任何个人信息，无 cookie；拿不到 localStorage 或接口失败时整行隐藏，绝不显示 0 或报错。桌面版无此计数
- **装一次，离线可用**：Service Worker 会在页面空闲时把页面、KaTeX 和整个 Python 引擎（约 19 MB）后台写进浏览器缓存——不用等到点「计算」，看首页 / 讲义的几秒里就下好了。第一次打开后，同一个浏览器再打开是秒开，断网也能求导积分；状态栏会显示「✓ 引擎已装到浏览器 · N 个文件在本地」。站点带 `manifest.json` 与五瓣玫瑰线（`r = cos(5θ)`）生成的多尺寸图标，浏览器菜单里选「安装应用 / 添加到主屏幕」即可当本地 App 打开；图标源文件由 `tools/gen_icon.py` 生成（当前为粉色系）。首次打开默认浅色，右上角可切深色，选择记在 localStorage。
- **考场手感**：991 深色机身 + 液晶屏 + 独立 d/dx / ∫ 键，Desmos 画函数图像

## 运行

```bash
pip install -r requirements-dev.txt
pytest
node tools/test_calc_engine.js        # 考场模式数值引擎测试
node tools/test_counter.js            # 匿名计数器逻辑
node tools/test_i18n.js               # 双语字典 / 73 篇英文讲义 / 英文公式自检
python tools/fetch_katex.py           # 讲义公式自检需要本地 KaTeX
node tools/test_notes.js              # 讲义篇目 + 1218 条公式 + 37 张图示自检
node tools/test_why_figures.js        # 44 张原理动态图：双语图注 / 滑块 / 渲染接线自检
node tools/test_highlights.js         # 37 张 SVG + 44 张动态图标准配对 + 36 篇考点高光自检

# 本地开发服务器（走 Python 核心，不走 Pyodide）
python web/app.py

# 构建静态预览（浏览器内 SymPy）
python tools/build_preview.py
# 产物默认在 ../bc-preview/

# 想要同源 Pyodide 运行时（约 20 MB，可缓存）
python tools/fetch_pyodide.py ../bc-preview
```

GitHub Pages 由 `.github/workflows/pages.yml` 在每次 push 到 `main` 时自动构建并部署。

## 项目结构

```
core/    共享 SymPy 引擎：解析、求导步骤、积分步骤、极限/级数敛散性判定、分发入口（i18n.py 含中英文案）
web/     单页工作台：分步计算 + 考场模式（991 键盘 / Desmos）+ 分篇讲义
         engine-worker.js 把 Pyodide/SymPy 放进后台线程
         i18n.js 界面文案与语言状态，notes.js（中文）/ notes.en.js（英文）存讲义数据
tools/   静态预览构建、Pyodide 自托管下载、数值引擎与讲义自检
tests/   核心引擎单元测试
```

## 关于 Desmos 的 API key

考场模式与小讲义里的原理动态图共用同一个 Desmos API key（`web/desmos.js` 的 `DESMOS_API_KEY` 与 `web/why-desmos.js` 的 `API_KEY`）。目前仍有 "Desmos Trial Key · Choose a plan for production use" 横幅——这是 Desmos 对当前 key 类型的提示，功能不受影响。要彻底去掉，需换成 [Desmos API Keys](https://www.desmos.com/api/v1.10/docs/index.html#document-api-keys) 的 production key 并替换该常量。Desmos 是第三方 CDN、跨域，无法被离线缓存；断网时会自动切到内置 canvas 绘图。

MIT License.
