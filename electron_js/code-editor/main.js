const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const path = require("node:path");
const fs = require("node:fs");

process.env.NODE_EVN = "development";

const isDev = process.env.NODE_EVN !== "production";
const isMac = process.platform === "darwin";

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: isDev ? 1200 : 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.loadFile("index.html");
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", function () {
  if (!isMac) app.quit();
});

ipcMain.on("file-open", (e) => {
  const paths = dialog.showOpenDialogSync({
    properties: ["openFile"],
    filters: [{ name: "Code files", extensions: ["js", "html", "css"] }],
  });
  if (paths && paths.length) {
    const path = paths[0];
    const fileContent = fs.readFileSync(path, { encoding: "utf-8" });
    e.returnValue = { content: fileContent, filePath: path };
  } else {
    e.returnValue = null;
  }
});

ipcMain.on("file-save", (e, content) => {
  const filePath = dialog.showSaveDialogSync({
    filters: [{ name: "Code files", extensions: ["js", "html", "css"] }],
  });

  if (filePath) {
    try {
      fs.writeFileSync(filePath, content, { encoding: "utf-8" });
      e.returnValue = { filePath };
    } catch {
      e.returnValue = null;
    }
  } else {
    e.returnValue = null;
  }
});
