const { ipcRenderer, contextBridge } = require("electron");

contextBridge.exposeInMainWorld("api", {
  sendMessage: (channel, data) => {
    ipcRenderer.send(channel, data);
  },
  receiveMessage: (channel, cb) => {
    ipcRenderer.on(channel, (e, ...arg) => {
      cb(...arg);
    });
  },
});
