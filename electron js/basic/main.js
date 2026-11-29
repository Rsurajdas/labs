const { app, BrowserWindow } = require("electron");
const path = require("node:path");

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    backgroundColor: "#f0f0f0",
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
    // minWidth: 800,
    // minHeight: 600,
    // maxWidth: 1200,
    // maxHeight: 1000,
    // resizable: false,
    // movable: false,
  });

  win.loadFile("index.html");

  win.once("ready-to-show", () => {
    win.show();
  });
};

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (!BrowserWindow.getAllWindows().length) createWindow();
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });
});
