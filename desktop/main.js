const path = require("path");
const { app, BrowserWindow, ipcMain, shell } = require("electron");
const { createLanController } = require("./lan");

const appId = "com.filip.tidesofruin";
let mainWindow = null;
let lanController = null;

app.setAppUserModelId(appId);

function createWindow() {
  mainWindow = new BrowserWindow({
    title: "Tides of Ruin",
    width: 1600,
    height: 1000,
    minWidth: 1280,
    minHeight: 760,
    backgroundColor: "#17343a",
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true
    }
  });

  mainWindow.removeMenu();
  mainWindow.loadFile(path.join(__dirname, "..", "index.html"));

  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://") || url.startsWith("http://")) {
      shell.openExternal(url);
    }
    return { action: "deny" };
  });

  mainWindow.webContents.on("will-navigate", event => {
    event.preventDefault();
  });

  mainWindow.webContents.on("before-input-event", (event, input) => {
    if (input.type === "keyDown" && input.key === "F11") {
      mainWindow.setFullScreen(!mainWindow.isFullScreen());
      event.preventDefault();
    }
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });

  if (!lanController) {
    lanController = createLanController((channel, payload) => {
      if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send(channel, payload);
    });
  }
}

function trustedRenderer(event) {
  return Boolean(event.senderFrame?.url?.startsWith("file://"));
}

ipcMain.on("app:quit", event => {
  if (trustedRenderer(event)) app.quit();
});

ipcMain.handle("lan:start-host", async (event, options) => {
  if (!trustedRenderer(event)) throw new Error("Untrusted LAN host request.");
  return lanController.startHost(options);
});

ipcMain.handle("lan:join", async (event, options) => {
  if (!trustedRenderer(event)) throw new Error("Untrusted LAN join request.");
  return lanController.join(options);
});

ipcMain.handle("lan:disconnect", async event => {
  if (!trustedRenderer(event)) throw new Error("Untrusted LAN disconnect request.");
  await lanController.stop();
  return { mode: "local" };
});

ipcMain.on("lan:publish", (event, game) => {
  if (trustedRenderer(event)) lanController.publish(game);
});

const hasLock = app.requestSingleInstanceLock();
if (!hasLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (!mainWindow) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  });

  app.whenReady().then(createWindow);

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });

  app.on("before-quit", () => {
    lanController?.stop();
  });
}
