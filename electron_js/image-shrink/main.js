const {
  app,
  BrowserWindow,
  Menu,
  globalShortcut,
  ipcMain,
  shell,
} = require("electron");
const imagemin = require("imagemin").default;
const imageminMozjpeg = require("imagemin-mozjpeg").default;
const imageminPngquant = require("imagemin-pngquant").default;
const slash = require("slash").default;
const logger = require("electron-log");

process.env.NODE_ENV = "production";

const isDev = process.env.NODE_ENV !== "production";
const isMac = process.platform === "darwin";

let win;
let aboutWin;

function createWindow() {
  win = new BrowserWindow({
    title: "ImageShrink",
    width: isDev ? 800 : 500,
    height: 600,
    icon: `${__dirname}/assets/icons/Icon_256x256.png`,
    resizeable: isDev,
    show: false,
    backgroundColor: "f0f0f0",
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });
  win.loadFile("./app/index.html");

  if (isDev) {
    win.webContents.openDevTools();
  }

  win.once("ready-to-show", () => {
    win.show();
  });
}

function createAboutWindow() {
  aboutWin = new BrowserWindow({
    title: "About ImageShrink",
    width: 300,
    height: 300,
    icon: `${__dirname}/assets/icons/Icon_256x256.png`,
    resizable: false,
    backgroundColor: "f0f0f0",
    parent: win,
    autoHideMenuBar: true,
  });
  aboutWin.loadFile("./app/about.html");
}

const menu = [
  ...(isMac
    ? [
        {
          label: app.name,
          submenu: [{ label: "About", click: createAboutWindow }],
        },
      ]
    : []),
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
  ...(!isMac ? [{ label: "About", click: createAboutWindow }] : []),
];

async function shrinkImage({ imgPath, quality, dest }) {
  try {
    const pngQuality = quality / 100;

    const files = await imagemin([slash(imgPath)], {
      destination: dest,
      plugins: [
        imageminMozjpeg({ quality: Number(quality) }),
        imageminPngquant({
          quality: [0, pngQuality],
        }),
      ],
    });
    logger.info(files);
    shell.openPath(dest);

    win.webContents.send("image:done");
  } catch (err) {
    logger.error(err);
  }
}

ipcMain.on("image:minimize", (e, options) => {
  shrinkImage(options);
});

app.whenReady().then(() => {
  createWindow();

  const mainMenu = Menu.buildFromTemplate(menu);
  Menu.setApplicationMenu(mainMenu);

  if (isDev) {
    globalShortcut.register("CmdOrCtrl+R", () => {
      win.reload();
    });
    // globalShortcut.register(isMac ? "Command+Alt+I" : "Ctrl+Shift+I", () => {
    //   win.toggleDevTools();
    // });
  }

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
