"""Build a static BC Helper preview with the SymPy engine bundled for Pyodide."""
import hashlib
import json
import os
import pathlib
import re
import shutil

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
OUT = pathlib.Path(os.environ.get("BC_PREVIEW_OUT", ROOT.parent / "bc-preview"))


def bundle_core():
    files = {}
    for path in sorted((ROOT / "core").glob("*.py")):
        if path.name == "__init__.py":
            continue
        src = path.read_text(encoding="utf-8")
        src = re.sub(r"^(\s*)from \.(\w+) import", r"\1from \2 import", src, flags=re.M)
        src = re.sub(r"^(\s*)from \. import", r"\1import", src, flags=re.M)
        files[path.name] = src
    return files


def digest_paths(paths):
    """按路径顺序汇总文件内容哈希；二进制 vendor 也要参与缓存失效判断。"""
    digest = hashlib.sha1()
    for path in sorted(paths):
        if not path.is_file():
            continue
        digest.update(str(path.relative_to(ROOT)).encode("utf-8"))
        digest.update(path.read_bytes())
    return digest.hexdigest()[:8]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    core = bundle_core()
    web = ROOT / "web"
    pages = {name: (web / name).read_text(encoding="utf-8")
             for name in ("index.html", "app.js", "bridge.js", "engine-worker.js",
                          "calc-engine.js", "desmos.js", "i18n.js", "notes.en.js",
                          "why.js", "why-figures.js", "why-desmos.js", "highlights.js", "notes.js",
                          "exams.js", "sw.js")}
    tools = ROOT / "tools"
    # 静态资源：页面源码 + core + vendor + KaTeX 下载脚本（KaTeX 版本在脚本里）。
    static_blob = (json.dumps(core, ensure_ascii=False) + "".join(pages.values()) +
                   (tools / "fetch_katex.py").read_text(encoding="utf-8") +
                   (web / "manifest.json").read_text(encoding="utf-8") +
                   digest_paths((web / "vendor").rglob("*") if (web / "vendor").exists() else []) +
                   digest_paths((web / "icons").rglob("*") if (web / "icons").exists() else []))
    version = hashlib.sha1(static_blob.encode("utf-8")).hexdigest()[:8]
    # 引擎资源单独一个缓存名：改讲义不该让用户重新下载 19 MB 的 Pyodide。
    # Pyodide 版本与 wheel 哈希都写在 fetch_pyodide.py 里，内容变了才换缓存。
    engine_version = (tools / "fetch_pyodide.py").read_text(encoding="utf-8")
    engine_version = hashlib.sha1(engine_version.encode("utf-8")).hexdigest()[:8]
    query = "?v=" + version

    (OUT / "core_bundle.js").write_text(
        "window.BC_CORE_FILES = " + json.dumps(core, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )
    html = pages["index.html"]
    for name in ("i18n.js", "core_bundle.js", "bridge.js", "app.js", "calc-engine.js",
                 "desmos.js", "notes.en.js", "why.js", "why-figures.js",
                 "why-desmos.js", "highlights.js", "notes.js", "exams.js"):
        html = html.replace(
            '<script src="' + name + '"></script>',
            '<script src="' + name + query + '"></script>',
        )
    (OUT / "index.html").write_text(html, encoding="utf-8")
    # 把带 ?v=hash 的真实资源 URL 注入 SW：页面缓存的是 build 后的 index.html，
    # 其中脚本全部带版本号；离线时这些带版本号的请求必须命中缓存，否则白屏。
    versioned = ["./" + name + query for name in
                 ("i18n.js", "core_bundle.js", "bridge.js", "engine-worker.js", "app.js",
                  "calc-engine.js", "desmos.js", "notes.en.js", "why.js", "why-figures.js",
                  "why-desmos.js", "highlights.js", "notes.js", "exams.js")]
    sw = pages["sw.js"].replace(
        "/*__BC_VERSIONED__*/[]/*__BC_VERSIONED_END__*/",
        "/*__BC_VERSIONED__*/" + json.dumps(versioned) + "/*__BC_VERSIONED_END__*/",
    )
    # 缓存名随内容走：改页面/KaTeX 换静态缓存名，改 Pyodide 换引擎缓存名；
    # activate 会删掉其他 bc- 缓存，旧版本条目不再无限累积。
    sw = sw.replace('const CACHE = "bc-static-v5";',
                    'const CACHE = "bc-static-%s";' % version)
    sw = sw.replace('const ENGINE_CACHE = "bc-engine-v1";',
                    'const ENGINE_CACHE = "bc-engine-%s";' % engine_version)
    assert version in sw and engine_version in sw, "缓存名未注入 SW"
    for name in ("app.js", "bridge.js", "engine-worker.js", "calc-engine.js",
                 "desmos.js", "i18n.js", "notes.en.js", "why.js", "why-figures.js",
                 "why-desmos.js", "highlights.js", "notes.js", "exams.js"):
        (OUT / name).write_text(pages[name], encoding="utf-8")
    (OUT / "sw.js").write_text(sw, encoding="utf-8")
    (OUT / "manifest.json").write_text((web / "manifest.json").read_text(encoding="utf-8"), encoding="utf-8")
    vendor = web / "vendor"
    if vendor.exists():
        shutil.copytree(vendor, OUT / "vendor", dirs_exist_ok=True)
    icons = web / "icons"
    if icons.exists():
        shutil.copytree(icons, OUT / "icons", dirs_exist_ok=True)
    (OUT / ".nojekyll").write_text("", encoding="utf-8")
    print("built ->", OUT)
    print("core modules:", ", ".join(core))


if __name__ == "__main__":
    main()
