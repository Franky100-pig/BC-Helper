/* bc-static：首次访问把页面 + KaTeX + 浏览器里的 Python 引擎全部写进 Cache Storage。
 * 策略：
 *  - install 预缓存应用外壳（小文件），skipWaiting + claim 立刻接管
 *  - 导航请求 network-first（更新能生效），断网回退到缓存的 index.html
 *  - 其余同源 GET cache-first：第一次下载即缓存，之后秒开、可离线
 *  - 跨域（Desmos CDN）完全不碰，避免 opaque 响应污染缓存
 */
// 两个缓存名由 build_preview.py 按内容哈希注入：改页面/讲义只换静态缓存，
// 改 Pyodide 才换引擎缓存，避免每次部署都让用户重下 19 MB。
const CACHE = "bc-static-v5";
const ENGINE_CACHE = "bc-engine-v1";

// build_preview.py 会把带 ?v=hash 的真实资源 URL 注入这里。
// 关键点：页面缓存的是 build 后的 index.html，它引用的是带版本号脚本；
// 若只缓存无版本号副本，离线时这些请求会 miss 导致白屏。
const VERSIONED = /*__BC_VERSIONED__*/[]/*__BC_VERSIONED_END__*/;

const SHELL = [
  "./",
  "./index.html",
  "./app.js",
  "./bridge.js",
  "./engine-worker.js",
  "./calc-engine.js",
  "./desmos.js",
  "./i18n.js",
  "./notes.en.js",
  "./why.js",
  "./why-figures.js",
  "./highlights.js",
  "./why-desmos.js",
  "./notes.js",
  "./exams.js",
  "./sw.js",
  "./core_bundle.js",
  "./manifest.json",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./vendor/katex/katex.min.css",
  "./vendor/katex/katex.min.js",
];

async function prime(cache, urls) {
  // cache.add() 即使命中也会重新发请求：19 MB 引擎每次启动都白下载一遍。
  // 先比对 cache.keys()，只补真正缺失的文件；已缓存的全部跳过。
  const keys = await cache.keys();
  const have = new Set(keys.map((req) => req.url));
  const base = self.location.href;
  const missing = urls.filter((url) => !have.has(new URL(url, base).href));
  if (!missing.length) return 0;
  // 并行预缓存：串行下载大文件会阻塞页面后续请求（含引擎脚本）。
  const results = await Promise.all(missing.map((url) => cache.add(url).then(() => 1).catch(() => 0)));
  return results.reduce((a, b) => a + b, 0);
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await prime(cache, SHELL.concat(VERSIONED));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    const keep = [CACHE, ENGINE_CACHE];
    await Promise.all(names.filter((n) => n.indexOf("bc-") === 0 && keep.indexOf(n) === -1)
      .map((n) => caches.delete(n)));
    await self.clients.claim();
    // 延迟预热引擎大文件：等首屏脚本加载完成，不与引擎启动抢带宽。
    // 这样第一次打开后，引擎就完整躺在 Cache Storage 里，之后断网也能算。
    setTimeout(() => {
      caches.open(ENGINE_CACHE).then((cache) => prime(cache, ENGINE)).catch(() => {});
    }, 6000);
  })());
});

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res && res.ok) cache.put(req, res.clone());
    return res;
  } catch (e) {
    return (await cache.match(req)) || (await cache.match("./index.html")) || Response.error();
  }
}

function isEngineUrl(url) {
  return url.pathname.indexOf("/pyodide/") !== -1;
}

async function cacheFirst(req) {
  const url = new URL(req.url);
  const target = isEngineUrl(url) ? ENGINE_CACHE : CACHE;
  const cache = await caches.open(target);
  const hit = await cache.match(req);
  if (hit) return hit;
  // 双缓存名首次上线时，老用户的引擎还在旧缓存里；跨缓存找一次即可平滑过渡。
  const other = await caches.open(target === CACHE ? ENGINE_CACHE : CACHE);
  const legacy = await other.match(req);
  if (legacy) return legacy;
  const res = await fetch(req);
  if (res && res.ok) cache.put(req, res.clone());
  return res;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return; // Desmos 等第三方交给浏览器默认处理
  if (req.mode === "navigate") {
    event.respondWith(networkFirst(req));
    return;
  }
  event.respondWith(cacheFirst(req));
});

// 页面可主动查询缓存进度
const ENGINE = [
  "./pyodide/pyodide.js", "./pyodide/pyodide.asm.js", "./pyodide/pyodide.asm.wasm",
  "./pyodide/python_stdlib.zip", "./pyodide/pyodide-lock.json", "./pyodide/manifest.json",
  "./pyodide/sympy-1.12-py3-none-any.whl", "./pyodide/mpmath-1.3.0-py3-none-any.whl",
];

self.addEventListener("message", (event) => {
  if (!event.data) return;
  if (event.data.type === "BC_CACHE_PRIME") {
    // 引擎已在页面跑起来，此刻再补缓存，不与首次下载抢带宽。
    (async () => {
      const cache = await caches.open(ENGINE_CACHE);
      await prime(cache, ENGINE);
    })().catch(() => {});
    return;
  }
  if (event.data.type !== "BC_CACHE_STATUS") return;
  (async () => {
    const [shellCache, engineCache] = await Promise.all([
      caches.open(CACHE), caches.open(ENGINE_CACHE),
    ]);
    const [shellKeys, engineKeys] = await Promise.all([shellCache.keys(), engineCache.keys()]);
    const urls = shellKeys.concat(engineKeys).map((k) => k.url);
    const has = (needle) => urls.some((u) => u.indexOf(needle) !== -1);
    const result = {
      shell: has("index.html") && has("app.js"),
      engine: has("pyodide.asm.wasm") && has("sympy-") && has("python_stdlib.zip"),
      files: urls.length,
    };
    if (event.source && event.source.postMessage) {
      event.source.postMessage({ type: "BC_CACHE_STATUS_RESULT", payload: result });
    }
  })().catch(() => {});
});
