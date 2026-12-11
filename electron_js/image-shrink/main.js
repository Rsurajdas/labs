const { app, BrowserWindow } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    title: "ImageShrink",
    width: 500,
    height: 600,
  });
  win.loadFile("index.html");
}

app.whenReady().then(() => {
  createWindow();
});
