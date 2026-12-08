/* BC Helper desktop shell.
 *
 * The web app relies on Service Worker, Cache Storage and Web Workers, so it
 * cannot be loaded from file://. Electron starts a tiny loopback HTTP server
 * that serves the bundled static site (built by tools/build_preview.py into
 * desktop/app/) and opens that origin in a BrowserWindow.
 */
const { app, BrowserWindow, shell, Menu } = require("electron");
const fs = require("node:fs");
const path = require("node:path");
const { createServer } = require("./server");

const APP_DIR = path.join(__dirname, "app");

async function start() {
  if (!fs.existsSync(path.join(APP_DIR, "index.html"))) {
    app.quit();
    return;
  }
  const server = await createServer(APP_DIR);
  const port = server.address().port;

  function createWindow() {
    const win = new BrowserWindow({
      width: 1280,
      height: 860,
      minWidth: 860,
      minHeight: 600,
      title: "BC Helper",
      icon: path.join(__dirname, "build", process.platform === "win32" ? "icon.ico" : "icon.png"),
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        sandbox: false
      }
    });
    win.loadURL("http://127.0.0.1:" + port + "/");
    win.webContents.setWindowOpenHandler(({ url }) => {
      shell.openExternal(url);
      return { action: "deny" };
    });
  }

  const template = [
    {
      label: "BC Helper",
      submenu: [
        { role: "about" },
        { type: "separator" },
        { role: "quit" }
      ]
    },
    {
      label: "View",
      submenu: [
        { role: "reload" },
        { role: "forceReload" },
        { type: "separator" },
        { role: "toggleDevTools" },
        { type: "separator" },
        { role: "resetZoom" },
        { role: "zoomIn" },
        { role: "zoomOut" },
        { type: "separator" },
        { role: "togglefullscreen" }
      ]
    }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));

  app.on("ready", createWindow);
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });
  app.on("before-quit", () => server.close());
}

start().catch((err) => {
  console.error("BC Helper failed to start:", err);
  app.quit();
});
