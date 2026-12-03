const { app, BrowserWindow, dialog } = require("electron");
const path = require("node:path");

const createWindow = () => {
  const win = new BrowserWindow({
    width: 1024,
    height: 786,
    x: 100,
    y: 100,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
    title: "Learning Electron",
  });

  win.loadFile("index.html");

  // win.setPosition(250, 100);

  win.once("ready-to-show", () => {
    win.show();
  });

  win.on("blur", () => {
    console.log("Window is out of focus");
  });
  win.on("focus", () => {
    console.log("Window is in focus");
  });
  win.on("maximize", () => {
    console.log("Window is maximized by the user");
  });
  win.on("unmaximize", () => {
    console.log("Window is unmaximized by the user");
  });
  win.on("minimize", () => {
    console.log("Window is minimized by the user");
  });
  win.on("restore", () => {
    console.log("Window is restored from minimized state by the user");
  });
  win.on("close", (e) => {
    const choice = dialog.showMessageBoxSync(win, {
      type: "question",
      buttons: ["Cancel", "Close"],
      title: "Confirm",
      message: "Are you sure you want to close this window?",
    });
    if (choice === 0) {
      e.preventDefault();
    }
  });
};

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (!BrowserWindow.getAllWindows().length) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("before-quit", () => {
  console.log("Application is about to quit");
});

app.on("will-quit", () => {
  console.log("Application will quit");
});

app.on("quit", (e, eventCode) => {
  console.log("Application has quit with event code:", eventCode);
});
