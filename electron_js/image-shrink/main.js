const { app, BrowserWindow, Menu, globalShortcut } = require("electron");

process.env.NODE_ENV = "development";

const isDev = process.env.NODE_ENV !== "production";
const isMac = process.platform === "darwin";

let win;

function createWindow() {
  win = new BrowserWindow({
    title: "ImageShrink",
    width: 500,
    height: 600,
    icon: `${__dirname}/assets/icons/Icon_256x256.png`,
    resizeable: isDev,
    show: false,
    backgroundColor: "f0f0f0",
  });
  win.loadFile("index.html");

  win.once("ready-to-show", () => {
    win.show();
  });
}

const menu = [
  ...(isMac ? [{ role: "appMenu" }] : []),
  {
    role: "fileMenu",
  },
  ...(isDev
    ? [
        {
          label: "Developer",
          submenu: [
            { role: "reload" },
            { role: "forcereload" },
            { type: "separator" },
            { role: "toggledevtools" },
          ],
        },
      ]
    : []),
];

app.whenReady().then(() => {
  createWindow();

  const mainMenu = Menu.buildFromTemplate(menu);
  Menu.setApplicationMenu(mainMenu);

  // if (isDev) {
  //   globalShortcut.register("CmdOrCtrl+R", () => {
  //     win.reload();
  //   });
  //   globalShortcut.register(isMac ? "Command+Alt+I" : "Ctrl+Shift+I", () => {
  //     win.toggleDevTools();
  //   });
  // }

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });

  win.on("closed", () => {
    win = null;
  });
});

app.on("window-all-closed", () => {
  if (!isMac) {
    app.quit();
  }
});
