"use strict";
/* 讲义原理层的 Desmos 动态图挂载器（模式参考 LA-Helper 的 web/desmos.js）。
 *
 * 图数据由 why-figures.js 提供，DOM 由 notes.js 的 why 块生成：
 *   <figure class="why-fig"><div class="why-desmos-host" data-why-fig="ftc"></div>
 *     <figcaption>...</figcaption></figure>
 * 本文件只负责：拿到 API → 建计算器 → 灌表达式 → 给「重置示例」按钮。
 * 加载失败（国内网络 / 离线）时保留文字原理，给一句提示和重试入口。
 */
(function () {
  var API_KEY = "85dc7bee976f4d9dae05016023ae80f2";
  var TIMEOUT = 20000;
  var apiPromise = null;

  function lang() {
    return (window.BC_I18N && typeof window.BC_I18N.getLang === "function"
      ? window.BC_I18N.getLang() : "zh");
  }
  function label(zh, en) { return lang() === "en" ? en : zh; }

  function apiUrl() {
    return "https://www.desmos.com/api/v1.10.2/calculator.js?apiKey=" +
      API_KEY + "&lang=" + (lang() === "en" ? "en" : "zh-CN");
  }

  function ensureApi() {
    if (window.Desmos && window.Desmos.GraphingCalculator) {
      return Promise.resolve(window.Desmos);
    }
    if (apiPromise) return apiPromise;
    apiPromise = new Promise(function (resolve, reject) {
      var settled = false;
      var timer = setTimeout(function () { finish(false); }, TIMEOUT);
      function finish(ok) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (ok && window.Desmos && window.Desmos.GraphingCalculator) resolve(window.Desmos);
        else reject(new Error("desmos-unavailable"));
      }
      var s = document.createElement("script");
      s.src = apiUrl();
      s.async = true;
      s.onload = function () { finish(true); };
      s.onerror = function () { finish(false); };
      document.head.appendChild(s);
    });
    // 失败后允许重试：把缓存的 Promise 清掉，下次 mount 重新发请求。
    apiPromise.catch(function () { apiPromise = null; });
    return apiPromise;
  }

  // Desmos 把 setMathBounds 的范围拉伸铺满容器。squareUnits 的图要按容器宽高比
  // 重算 x 范围，否则讲垂直 / 极坐标 / 等比例的图会把直角画扁（LA-Helper 的坑）。
  function mathBounds(def, host) {
    var vp = def && def.viewport;
    if (!vp) return null;
    var b = { left: vp.xmin, right: vp.xmax, bottom: vp.ymin, top: vp.ymax };
    if (!def.squareUnits) return b;
    var rect = host.getBoundingClientRect ? host.getBoundingClientRect() : null;
    var w = rect && rect.width, h = rect && rect.height;
    if (!w || !h) return b;
    var ySpan = b.top - b.bottom;
    var xSpan = ySpan * w / h;
    var cx = (vp.xmin + vp.xmax) / 2, cy = (vp.ymin + vp.ymax) / 2;
    return { left: cx - xSpan / 2, right: cx + xSpan / 2,
             bottom: cy - ySpan / 2, top: cy + ySpan / 2 };
  }

  function showNotice(host, msg, retry) {
    host.classList.add("why-desmos-offline");
    host.textContent = msg;
    if (!retry) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "why-desmos-retry";
    btn.textContent = label("↻ 重新连接", "↻ Retry");
    btn.onclick = function () {
      btn.remove();
      host.classList.remove("why-desmos-offline");
      host.textContent = "";
      host._whyCalc = null;
      apiPromise = null;
      mount(host);
    };
    host.appendChild(btn);
  }

  function addReset(host, calc, def) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "why-desmos-reset";
    btn.textContent = label("↺ 重置示例", "↺ Reset figure");
    btn.title = label("把所有滑块恢复成初始状态", "Restore all sliders to their starting values");
    btn.onclick = function () {
      (def.expressions || []).forEach(function (e) {
        if (!e.slider) return;
        var init = Object.assign({}, e);
        init.sliderBounds = init.slider;
        delete init.slider;
        calc.setExpression(init); // latex 里写的就是初始值，如 "h=2"
      });
      var b = mathBounds(def, host);
      if (b) calc.setMathBounds(b);
      btn.blur();
    };
    host.appendChild(btn);
  }

  function mount(host) {
    if (!host || host._whyCalc) return;
    var key = host.getAttribute("data-why-fig");
    var def = window.BC_WHY_FIGURES && window.BC_WHY_FIGURES[key];
    if (!def) {
      showNotice(host, label("这张图的数据缺失。", "Figure data is missing."), false);
      return;
    }
    ensureApi().then(function (Desmos) {
      if (!host.isConnected) return; // 切语言 / 切讲义时旧节点已被移除
      var opts = Object.assign({
        keypad: false,
        expressions: true,
        settingsMenu: false,
        zoomButtons: true,
        lockViewport: false,
        border: true,
        expressionsTopbar: false,
        pointsOfInterest: false,
        expressionsCollapsed: true,
        qwertyKeyboard: false,
        fontSize: 12
      }, def.options || {});
      var calc = Desmos.GraphingCalculator(host, opts);
      (def.expressions || []).forEach(function (e, i) {
        var expr = Object.assign({ id: "w" + i }, e);
        if (expr.slider) { expr.sliderBounds = expr.slider; delete expr.slider; }
        calc.setExpression(expr);
      });
      var b = mathBounds(def, host);
      if (b) calc.setMathBounds(b);
      host._whyCalc = calc;
      addReset(host, calc, def);
    }).catch(function () {
      showNotice(host, label(
        navigator.onLine === false
          ? "离线时动态图暂不可用，文字原理仍可阅读。"
          : "Desmos 连接失败，动态图暂不可用（文字原理仍可阅读）。",
        "The interactive figure is unavailable right now; the written explanation still works."
      ), true);
    });
  }

  function mountAll(root) {
    var nodes = (root || document).querySelectorAll(".why-desmos-host[data-why-fig]");
    Array.prototype.forEach.call(nodes, function (host) {
      if (!host._whyCalc) mount(host);
    });
  }

  window.BC_WHY_DESMOS = { mountAll: mountAll, mount: mount, ensureApi: ensureApi };
})();
