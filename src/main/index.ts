import { app, BrowserWindow, Tray, Menu, nativeImage, ipcMain } from "electron";
import { join } from "node:path";

let mainWindow: BrowserWindow | null = null;
let tray: Tray | null = null;
let quitting = false;

function trayIcon() {
  const icon = nativeImage.createFromPath(join(__dirname, "../../resources/icon.png"));
  return icon.isEmpty() ? nativeImage.createEmpty() : icon;
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 960,
    height: 680,
    show: false,
    webPreferences: {
      preload: join(__dirname, "../preload/index.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  // 点关闭按钮不退出，隐藏到托盘
  mainWindow.on("close", (e) => {
    if (!quitting) {
      e.preventDefault();
      mainWindow?.hide();
    }
  });

  if (process.env.ELECTRON_RENDERER_URL) {
    mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL);
  } else {
    mainWindow.loadFile(join(__dirname, "../renderer/index.html"));
  }
}

function createTray() {
  tray = new Tray(trayIcon());
  tray.setToolTip("llmRouKey");
  tray.setContextMenu(
    Menu.buildFromTemplate([
      {
        label: "显示窗口",
        click: () => {
          mainWindow?.show();
          mainWindow?.focus();
        },
      },
      { type: "separator" },
      {
        label: "退出",
        click: () => {
          quitting = true;
          app.quit();
        },
      },
    ]),
  );
  tray.on("click", () => {
    mainWindow?.show();
    mainWindow?.focus();
  });
}

// IPC 示例：渲染进程调用 window.api.health() 验证前后端连通
ipcMain.handle("health", () => "桌面壳已就绪（IPC 连通）");

app.whenReady().then(() => {
  createWindow();
  createTray();
});

app.on("before-quit", () => {
  quitting = true;
});

// 有托盘常驻，窗口全部隐藏后不自动退出
app.on("window-all-closed", () => {});
